// FLOP testnet validator transactions, signed by the validator account:
//   ACTION=claim     -> validators.claim_inference_fees(validator, None)
//   ACTION=identity  -> identity.set_identity({ display: Raw(NAME) })  (deposit ~2 FLOP, returned by clear_identity)
//
//   MODE=read  -> does not read account.json (pass VAL=<ss58>); prints amount, balance, nonce and fee
//   MODE=dry   -> checks the address derived from account.json, signs, does NOT send (default)
//   MODE=send  -> one submission, waits for finality
//
// Run inside the official FLOP CLI image (it ships @polkadot/api), with account.json mounted read-only
// at /work/account.json. The seed is used in memory only to sign; it is never printed or sent.
// By Hazen Network Solutions - https://github.com/hazennetworksolutions/flop-testnet
import { ApiPromise, WsProvider } from '@polkadot/api';
import { Keyring } from '@polkadot/keyring';
import { cryptoWaitReady } from '@polkadot/util-crypto';
import { readFileSync } from 'node:fs';

const GENESIS = '0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800';
const RPC = process.env.RPC || 'wss://testnet.flop.network';
const ACTION = process.env.ACTION;
const MODE = process.env.MODE || 'dry';
const NAME = process.env.NAME;
const toFlop = (wei) => Number(wei / 10n ** 12n) / 1e6;

await cryptoWaitReady();
let pair = null;
let VAL = process.env.VAL;
if (MODE !== 'read') {
  const acc = JSON.parse(readFileSync('/work/account.json', 'utf8'));
  pair = new Keyring({ type: 'sr25519', ss58Format: 42 }).addFromUri(acc.secretSeed);
  if (pair.address !== acc.ss58Address) throw new Error('account.json address does not match its seed');
  if (VAL && VAL !== pair.address) throw new Error('VAL differs from the account.json address');
  VAL = pair.address;
}
if (!VAL) throw new Error('VAL (validator SS58 address) is required in read mode');

const api = await ApiPromise.create({ provider: new WsProvider(RPC), noInitWarn: true });
try {
  if (api.genesisHash.toHex() !== GENESIS) throw new Error('genesis mismatch: not FLOP testnet');

  let call;
  if (ACTION === 'claim') {
    const g = (await api.query.validators.inferenceFeeGlobal()).toJSON();
    const s0 = await api.query.validators.inferenceFeeSeats(VAL);
    if (s0.isNone) throw new Error('this address has no inference fee seat');
    const s = (s0.isSome ? s0.unwrap() : s0).toJSON();
    const pending = toFlop((BigInt(g.index) - BigInt(s.globalIndex)) >> 64n);
    console.log('pending inference fees (FLOP)', pending);
    if (MODE !== 'read' && pending < 1) throw new Error('nothing to claim');
    call = api.tx.validators.claimInferenceFees(VAL, null);
  } else if (ACTION === 'identity') {
    if (!NAME) throw new Error('NAME is required');
    const cur = await api.query.identity.identityOf(VAL);
    console.log('current identity', cur.isSome ? JSON.stringify(cur.toHuman()) : 'none');
    call = api.tx.identity.setIdentity({ display: { Raw: NAME } });
  } else {
    throw new Error('ACTION must be claim or identity');
  }

  const acct = await api.query.system.account(VAL);
  const nonce = (await api.rpc.system.accountNextIndex(VAL)).toNumber();
  const fee = (await call.paymentInfo(VAL)).partialFee.toBigInt();
  console.log(`${call.method.section}.${call.method.method}`, 'index', Array.from(call.method.callIndex).join('/'),
    '| address', VAL, '| free', toFlop(acct.data.free.toBigInt()), '| nonce', nonce, '| fee', toFlop(fee));

  if (MODE === 'read') process.exit(0);
  if (MODE === 'dry') {
    await call.signAsync(pair, { nonce });
    console.log('dry run: signed, not sent');
    process.exit(0);
  }
  if (MODE !== 'send') throw new Error('MODE must be read, dry or send');

  await new Promise((resolve, reject) => {
    call.signAndSend(pair, { nonce }, ({ status, events, dispatchError, txHash }) => {
      if (dispatchError) return reject(new Error(dispatchError.toString()));
      if (status.isInBlock) console.log('in block', status.asInBlock.toHex(), 'tx', txHash.toHex());
      if (status.isFinalized) {
        for (const { event } of events) {
          if (['validators', 'identity'].includes(event.section) || ['TransactionFeePaid', 'ExtrinsicSuccess'].includes(event.method))
            console.log('event', `${event.section}.${event.method}`, JSON.stringify(event.data.toJSON()));
        }
        console.log('finalized', status.asFinalized.toHex());
        resolve();
      }
    }).catch(reject);
  });
} finally {
  await api.disconnect();
}
