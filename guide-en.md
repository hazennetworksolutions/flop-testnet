<div align="center">

# ⚡ FLOP Network Testnet — Validator Guide: Devnet Rehearsal & Testnet Join

**From team registration and a keyless Devnet rehearsal to an active FLOP Testnet validator**
*Registration, keyless RPC replica, signed bundle verification, `flop validator join`, sponsored funding, DA route check, promotion and backups — step by step.*

[![Ubuntu](https://img.shields.io/badge/Ubuntu-22.04+-E95420?style=flat-square&logo=ubuntu&logoColor=white)](https://ubuntu.com)
[![Docker](https://img.shields.io/badge/Docker%20Engine-28+-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docs.docker.com/engine/install/ubuntu/)
[![FLOP Testnet](https://img.shields.io/badge/FLOP-Testnet-111111?style=flat-square)](https://flop.finance/testnet/)
[![Chain ID](https://img.shields.io/badge/Chain%20ID-flop__testnet-blue?style=flat-square)](https://docs.flop.network/docs/network-testnet)
[![Devnet](https://img.shields.io/badge/Devnet-keyless%20RPC%20replica-6B7CFF?style=flat-square)](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[hazennetworksolutions.com](https://hazennetworksolutions.com)

</div>

---

> **Author:** HazenNetworkSolutions
> **Network:** FLOP Testnet (chain ID: `flop_testnet`) — rehearsal on FLOP Devnet (`flop_devnet_ts`)
> **Devnet guide:** official gist `sv/7c8b93f3868bc15e3b6eabe0578057e3`, gist version `159431e6f06bb0f33d9a5a747cac906ba5861cef`, setup files pinned to revision `21adaa99c601003278d1682bf937696f21d31432`
> **Testnet signing bundle:** `validator-public-testnet-0.5.0-testnet.4` (release `testnet/v0.1.0-early.1`), node image `node-testnet:v0.1.577`
> **Node image (Devnet):** `ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d`
> **Last Updated:** 19 December 2026

---

## Table of Contents

- [Overview](#overview)
- [Before You Start](#before-you-start)
- [Hardware Requirements](#hardware-requirements)
- [Ports](#ports)
- [Network Endpoints](#network-endpoints)
- [Step 1 — Register Your Team](#step-1--register-your-team)
- [Step 2 — Install Docker and Tools](#step-2--install-docker-and-tools)
- [Step 3 — Download and Verify the Pinned Files](#step-3--download-and-verify-the-pinned-files)
- [Step 4 — Configure rpc-pool.env](#step-4--configure-rpc-poolenv)
- [Step 5 — Start the Node](#step-5--start-the-node)
- [Step 6 — Start From the FLOP Snapshot (Optional)](#step-6--start-from-the-flop-snapshot-optional)
- [Step 7 — Prove Sync and Restart Recovery](#step-7--prove-sync-and-restart-recovery)
- [Step 8 — Collect the Evidence](#step-8--collect-the-evidence)
- [Step 9 — Submit the Receipt](#step-9--submit-the-receipt)
- [Step 10 — Prepare the Signing Host](#step-10--prepare-the-signing-host)
- [Step 11 — Download and Verify the Bundle](#step-11--download-and-verify-the-bundle)
- [Step 12 — Run the Join](#step-12--run-the-join)
- [Step 13 — Request Sponsored Funding](#step-13--request-sponsored-funding)
- [Step 14 — Check the DA Route](#step-14--check-the-da-route)
- [Step 15 — Promotion and Verification](#step-15--promotion-and-verification)
- [Switch an Archive Validator to Pruned](#switch-an-archive-validator-to-pruned)
- [Back Up the Validator](#back-up-the-validator)
- [Rewards and Stake](#rewards-and-stake)
- [Claim Inference Fees and Set an On-Chain Name](#claim-inference-fees-and-set-an-on-chain-name)
- [Running on a Shared Host (Optional)](#running-on-a-shared-host-optional)
- [Do NOT](#do-not)
- [Useful Commands (Devnet Replica)](#useful-commands-devnet-replica)
- [Rollback (Devnet Replica)](#rollback-devnet-replica)
- [Staying Updated](#staying-updated)
- [Legal Note](#legal-note)
- [About the Author](#about-the-author)

---

## Overview

FLOP Network is a network with three roles: **miners** serve inference and prove the work, **validators** produce blocks, verify work and store network data, and **agents** purchase compute. The native token is FLOP (18 decimals).

**FLOP Testnet went live on 24 November 2026** with six founding validators. The opening phase is unscored, test FLOP has no monetary value, and the network may restart or reset. Seats are admitted one at a time through the operator application. The **signed Testnet bundle is published**: a team with a confirmed seat joins with `flop validator join`, requests sponsored stake, and FLOP promotes the account into the active set.

This guide has two parts. **Steps 1–9** cover registration and a **keyless Devnet rehearsal**. **Steps 10–15** cover the Testnet join, from host preparation to an active, block-producing validator.

The rehearsal is a keyless Devnet RPC replica: a full node that syncs the live Devnet over public P2P without a validator key, stake, Tailscale or an enrollment token. It proves network access, sync and restart recovery before a node takes responsibility for signing blocks.

Rewards, airdrop rules and the scored phase are defined only by FLOP's official pages. Read them there; this guide makes no promises about seats or rewards:

- Testnet: [flop.finance/testnet](https://flop.finance/testnet/)
- Airdrop: [flop.finance/airdrop](https://flop.finance/airdrop/)
- Validator prep kit: [docs.flop.network/testnet-validator-prep](https://docs.flop.network/testnet-validator-prep/)
- Testnet overview: [docs.flop.network/docs/network-testnet](https://docs.flop.network/docs/network-testnet)
- Validator FAQ: [docs.flop.network/docs/validator-faq](https://docs.flop.network/docs/validator-faq)
- Operator Hub: [docs.flop.network/operators](https://docs.flop.network/operators?network=testnet)
- Devnet RPC replica guide (official gist): [gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3#run-a-flop-devnet-rpc-replica)
- Operator intake: [github.com/flop-labs/network](https://github.com/flop-labs/network) · [OPERATOR-INTAKE.md](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md)
- Setup questions: [ask.flop.finance](https://ask.flop.finance)

---

## Before You Start

> ⚠️ **Read this first.**
>
> - Registration records interest. Seat assignment, sponsorship and activation are separate steps.
> - Per [OPERATOR-INTAKE.md](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md), a Testnet application only records interest until the Testnet release and intake are announced, and **Devnet evidence does not qualify a Testnet node**.
> - Do not create keys by hand. On Testnet the join creates the account and session keys on the signing host, after your seat is confirmed.
> - Keep the Devnet node **keyless**. It is a rehearsal and never signs.
> - The official sources are binding. Every command in Steps 3, 5, 6 and 7 is copied from the official Devnet gist (version above); Steps 10–15 follow `JOIN.md` in the signing bundle. If either changes, the official source wins.

**Shell tip.** Several official blocks begin with `set -euo pipefail`. In an interactive shell this stays active: any later failing command (for example `curl --fail` on readiness while it still returns 503) closes your shell or SSH session. Run each such block in a sub-shell: type `bash`, paste the block, then `exit` when it finishes. For Step 7, which must run in one shell, use `tmux` so a dropped SSH connection does not lose the session.

---

## Hardware Requirements

### Devnet rehearsal (keyless RPC replica)

Official pilot reference from the Devnet gist. The gist calls it an observed starting point, not a guaranteed archive capacity and not a validator hardware requirement. No GPU or TEE is needed.

| Component | Pilot reference |
|---|---|
| Operating System | Linux x86-64 (dedicated host or isolated VM) |
| CPU | 4 vCPU |
| RAM | 16 GiB |
| Disk | 300 GB SSD (the archive grows continuously; monitor and expand before it fills) |
| Network | Stable public IPv4, inbound TCP 30333 |
| Software | Docker Engine + Compose v2, Bash, curl, jq, sha256sum (zstd for the snapshot) |

### Testnet validator (production sizing reference)

| Component | docs.flop.network (prep kit) | flop.finance/testnet (provisional) |
|---|---|---|
| CPU | 8 physical cores at 3.4 GHz or faster | 8+ cores |
| RAM | 32 GB ECC (64 GB recommended) | 64 GB |
| Disk | 4 TB enterprise NVMe | 4 TB NVMe (2 TB minimum) |
| Network | 1 Gbps symmetric | 1 Gbps redundant |
| Software | Linux amd64, Node.js 24+, Docker Engine 28+, Docker Compose, flock | — |

> 💡 FLOP asks you to "record the capacity you actually have". Start with one dedicated Linux host. Keep Testnet data separate from Devnet.

---

## Ports

| Port | Devnet keyless replica | Testnet validator (per prep kit) | Exposure |
|---|---|---|---|
| 30333/TCP | P2P | P2P | **Public** (only public port for the rehearsal) |
| 9944/TCP | RPC | Node RPC | `127.0.0.1` only |
| 9619/TCP | Readiness sidecar | — | `127.0.0.1` only |
| 9615/TCP | Prometheus metrics | Metrics | `127.0.0.1` only |
| 7001/TCP | Not needed | Filtered DA (shard and blob routes only) | **Public** (Testnet) |
| 7000/TCP | Not needed | Raw DA | Private |

You need a **stable public IPv4**. Open and forward inbound TCP 30333 to the host interface and allow outbound P2P to the bootnode and discovered peers.

---

## Network Endpoints

### Devnet (rehearsal)

| Type | Value |
|---|---|
| Chain spec | `https://explorer.devnet.flop.network/validator-downloads/flop_devnet_ts-99c172c095340ace.raw.json` |
| Chain spec SHA-256 | `3b213c38e7678285bc38fbdfded5dbe3d6acbd16e836b14aaaeef2f6ae1cd16e` |
| Genesis | `0x99c172c095340ace980631f9123544c6bebd4839f3437e463533422d8be2d631` |
| Reference RPC | `https://rpc.devnet.flop.network/` |
| Snapshots | `https://snapshots.flop.network/devnet-ts/archive/` |
| Bootnode | `/ip4/139.180.223.117/tcp/30333/p2p/12D3KooWACzHKN2YkLtSwjTYXYtMHcVNWnJhG3hRdUkqa5DzBu9X` |
| Explorer | [explorer.devnet.flop.network](https://explorer.devnet.flop.network) |

### Testnet

| Type | Value |
|---|---|
| Chain ID | `flop_testnet` |
| WebSocket RPC | `wss://testnet.flop.network/` |
| Genesis | `0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800` |
| Sealed raw spec SHA-256 | `485ecb44635609ab261ea3002c3c9fdc7a5dab38caf28a86f654cadf443893be` (`flop_testnet-918abd58fb16306b.raw.json`) |
| Bootnodes | `/dns4/boot-eu-1.testnet.flop.network/tcp/30333/p2p/12D3KooWDAiKaoMzEWHJBaRuGcgfdZCv4YH8MeH893p5rvXbPCmy`<br>`/dns4/boot-sg-1.testnet.flop.network/tcp/30333/p2p/12D3KooWDjyav9hUeEmcYwr1XZ3AG8XtohQQDegW2cBYWsz6HSSR` |
| Signing bundle | [`validator-public-testnet-0.5.0-testnet.4.tar.gz`](https://github.com/flop-labs/network/releases/tag/testnet/v0.1.0-early.1) |
| Explorer | [testnet.flopscan.io](https://testnet.flopscan.io) |
| Releases | [github.com/flop-labs/network/releases](https://github.com/flop-labs/network/releases) |

---

## Step 1 — Register Your Team

Form: **[Validator / RPC operator application](https://github.com/flop-labs/network/issues/new?template=operator-application.yml)**

- One application per team per network. If your team already registered, **update that issue** instead of opening a new one. The issue number is your public application ID.
- For the first 50 Testnet seats the prep kit says: select **testnet** and **validator candidate**. You can register before the host is ready and add evidence later.
- The Devnet gist's own form link pre-selects `devnet`. If you also keep a Devnet application, link the two through **Existing application or introduction**. Keep Devnet and Testnet receipts clearly separated.
- The issue is **public**. Never post seeds, private keys, `account.json`, `.env`, keystores, enrollment tokens, credentials or TLS private keys. No SSH access is requested.

### Field-by-field example

**Issue title** (the form pre-fills `operator: `)
```
operator: <your-team-name> — testnet validator candidate
```

**Team ID** — stable public team or operator name, reused across your nodes and receipts.
```
<your-team-id>
```

**Network** — `testnet`

**Requested role** — `validator candidate`, `RPC contributor`, or `validator candidate and RPC contributor`

**Existing application or introduction** — link a previous issue, a `network#10` comment or your application on the other network. Leave empty for a first application.

**Planned capacity and host** — "Start with one keyless node per team."
```
Requested validator seats / existing FLOP seats: 1 / 0
RPC nodes offered (active / standby): 0 / 0
Provider / region: <provider>, <ASN>, <country / city>
CPU / RAM / SSD capacity / OS: <CPU model> (<cores> cores / <threads> threads), <RAM> GB <ECC|non-ECC>, <disk model and layout>, <usable TB>, <OS and version>, amd64, <bandwidth>
Public host label or P2P address (if prepared): /ip4/<YOUR_PUBLIC_IPV4>/tcp/30333/p2p/<your-peer-id>
```

**Preparation stage** — choose the stage you are really at:

| Option | When |
|---|---|
| `planning a host` | No host yet |
| `syncing a keyless node` | Step 5–6 running |
| `synced; restart evidence pending` | Readiness 200, Step 7 not done |
| `sync and restart evidence ready` | Step 8 receipt complete |
| `already invited to the administrator-assisted validator flow` | Only if FLOP already invited you |

**Sync and restart evidence** — fill after Step 8 (receipt template there). Full hashes and public values only.

**Optional RPC pool contribution** — leave empty unless you plan a dedicated RPC origin. Pool admission is separate and uses mTLS supplied by FLOP.

**Questions or blockers** — use this thread for follow-up. Request a private coordination channel here for contacts, the per-host worksheet and detailed evidence. Do not publish personal incident contacts.

**Before submitting** — tick all three boxes only after you actually checked them: no existing application for your team and network; only public information; you understand that applying, syncing and RPC participation do not grant activation, funding, rewards or a Testnet seat.

> 💡 The prep kit also offers a private [per-host worksheet (CSV)](https://docs.flop.network/testnet-validator-prep/host-worksheet.csv), one row per proposed Testnet node. Keep the completed copy **private**; never attach it to the public issue.

---

## Step 2 — Install Docker and Tools

Install Docker Engine from Docker's **official apt repository**: [docs.docker.com/engine/install/ubuntu](https://docs.docker.com/engine/install/ubuntu/). Do not pipe a remote script into your shell, and do not use `snap` or `docker.io`.

The commands below follow that page at the time of writing. If they differ, follow Docker's page.

```bash
# Add Docker's official GPG key:
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
# Add the repository to Apt sources:
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Tools used by the official steps (`sha256sum` comes with coreutils):

```bash
sudo apt install -y jq zstd tmux
```

Verify:

```bash
docker --version
docker compose version
systemctl is-active docker
```

---

## Step 3 — Download and Verify the Pinned Files

Official block (gist §1). Use a **new directory and a fresh volume**. If you already prepared a validator, keep its package, accounts, data and ports separate. Do not copy account files into this keyless project.

```bash
set -euo pipefail
mkdir -p "$HOME/flop-devnet-rpc"
cd "$HOME/flop-devnet-rpc"
files=https://gist.githubusercontent.com/sv/7c8b93f3868bc15e3b6eabe0578057e3/raw/21adaa99c601003278d1682bf937696f21d31432
for file in docker-compose.rpc.yml node-entrypoint.sh rpc_ready.py rpc-pool.env.example rpc-origin.Caddyfile; do
  curl --fail --location --output "$file" "$files/$file"
done
sha256sum --check <<'SUMS'
6487cd84d5a257659297ad7b8fdd55978e6d8327bfe029d9460645da2591345d  docker-compose.rpc.yml
7279e81c0d6de4b6c59733b64132f929b8b7dd5825b8f37433d09940a93f983d  node-entrypoint.sh
6a066b7540628c7db4f455d7bfd2540db54355a4c0a2959d97032b76bcf641cd  rpc_ready.py
4f7295735f75b5a7b4c0babe3be4b0eef687decab99ba1612f91ee6f3b04d1bb  rpc-pool.env.example
e184d4f38f054dbe7947efde4d85e6a8964f02e594666ad42b9216dd98a4b2d5  rpc-origin.Caddyfile
SUMS
curl --fail --location --output chain.raw.json \
  https://explorer.devnet.flop.network/validator-downloads/flop_devnet_ts-99c172c095340ace.raw.json
printf '%s  %s\n' \
  3b213c38e7678285bc38fbdfded5dbe3d6acbd16e836b14aaaeef2f6ae1cd16e \
  chain.raw.json | sha256sum --check
cp -n rpc-pool.env.example rpc-pool.env
```

Every line must print `OK`. If any check fails, stop: do not edit the files and do not continue.

The template pins the node image to `ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d` and the public bootnode to `/ip4/139.180.223.117/tcp/30333/p2p/12D3KooWACzHKN2YkLtSwjTYXYtMHcVNWnJhG3hRdUkqa5DzBu9X`. These pins qualify the keyless sync exercise, not a signing release.

> ⚠️ Never edit `docker-compose.rpc.yml`: its SHA-256 is part of your evidence. Put host-specific changes in a separate override file (see [Running on a Shared Host](#running-on-a-shared-host-optional)).

---

## Step 4 — Configure rpc-pool.env

Edit `rpc-pool.env` and set two values:

- `HOST_IP` — the host's **local** IPv4 interface address.
- `PUBLIC_ADDR` — `/ip4/YOUR_PUBLIC_IPV4/tcp/30333`.

On AWS or another NAT host these two addresses differ.

```bash
cd "$HOME/flop-devnet-rpc"
ip -4 -brief addr show     # find the interface address for HOST_IP
nano rpc-pool.env
```

```ini
HOST_IP=<HOST_INTERFACE_IPV4>
PUBLIC_ADDR=/ip4/<YOUR_PUBLIC_IPV4>/tcp/30333
```

Keep these exactly as shipped:

```ini
RPC_BIND_IP=127.0.0.1
PROMETHEUS_BIND_IP=127.0.0.1
```

Check what you changed. Only `HOST_IP` and `PUBLIC_ADDR` should appear:

```bash
diff rpc-pool.env.example rpc-pool.env
```

Do not publish ports 9944, 9619 or 9615. No DA port is needed for this keyless role. The template sets `COMPOSE_PROJECT_NAME=flop-devnet-rpc-pool`, so the named volume is `flop-devnet-rpc-pool_rpc-data`.

---

## Step 5 — Start the Node

Official commands (gist §1):

```bash
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml config --quiet
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml up -d
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml logs --tail=80 rpc
curl --fail http://127.0.0.1:9619/ready
```

Readiness returns **HTTP 503** during initial sync. Wait for catch-up and advancing finality. A running container or a peer count alone is not success.

> ⚠️ Keep the same Compose project and named volume on every restart. Never run `down -v` on data you intend to retain.

A sync from genesis takes about 3 hours. To start faster, continue with Step 6.

---

## Step 6 — Start From the FLOP Snapshot (Optional)

FLOP publishes a daily **archive** database snapshot and keeps 7 days of them. `latest.json` lists the genesis hash, finalized block, node image, and each part's size and SHA-256. The parts are one `tar | zstd` stream split into 4 GiB files. Keep free space for **both** the download and the unpacked database.

Check the current size first:

```bash
curl -fsS https://snapshots.flop.network/devnet-ts/archive/latest.json | jq '{name, genesis_hash, finalized_at_least, total_bytes, parts: (.parts | length)}'
```

> 💡 The checksums only prove your download matches what FLOP published. Your node verifies blocks only from the snapshot height on; Step 7 still compares your finalized hashes with FLOP's reference. Use this only for an archive node (`STATE_PRUNING=archive`).

Start the node once (Step 5) so Compose creates its volume and node key, then run the official block. It checks the snapshot's `genesis_hash` with `test`, the byte size of every part, every part's SHA-256, and finally `test -d unpack/full`:

```bash
set -euo pipefail
cd "$HOME/flop-devnet-rpc"
BASE=https://snapshots.flop.network/devnet-ts/archive
GENESIS=0x99c172c095340ace980631f9123544c6bebd4839f3437e463533422d8be2d631
mkdir -p seed && cd seed
# A rerun keeps the snapshot it started with, so cached parts never mix with a newer one.
test -s latest.json || {
  curl --fail --silent --show-error --output latest.json.tmp "$BASE/latest.json"
  mv latest.json.tmp latest.json
}
test "$(jq -er .genesis_hash latest.json)" = "$GENESIS"
name=$(jq -er .name latest.json)
jq -er '.parts[] | "\(.sha256)  \(.file)"' latest.json > SHA256SUMS
# Rerun this block after an interruption; it resumes partial parts and skips finished ones.
# If a part returns 404, that snapshot has expired: delete seed/ and start again.
jq -er '.parts[] | "\(.file) \(.bytes)"' latest.json | while read -r file bytes; do
  test "$(stat -c %s "$file" 2>/dev/null || echo 0)" = "$bytes" ||
    curl --fail --location --continue-at - --output "$file" "$BASE/$name/$file"
done
sha256sum --check SHA256SUMS
mkdir unpack
jq -er '.parts[].file' latest.json | xargs cat | zstd -d | tar -x -C unpack
test -d unpack/full
```

Then swap the database in with the node stopped. The node key in `/data/node_key.dat` and the `network/` directory stay, so the **peer ID does not change**:

```bash
cd "$HOME/flop-devnet-rpc"
dc() { docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml "$@"; }
dc stop
data=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/data"}}{{.Source}}{{end}}{{end}}' "$(dc ps -aq rpc)")
db="$data/chains/flop_devnet_ts/db"
sudo test -d "$db"
sudo mv "$db/full" "$db/full.from-genesis"
sudo mv seed/unpack/full "$db/full"
sudo chown -R --reference="$db" "$db/full"
dc up -d
dc logs --tail=40 rpc
```

The node imports the blocks since the snapshot and reaches the head within minutes. **Once readiness returns 200**, delete `seed/` and `$db/full.from-genesis` (same shell, so `$db` is still set):

```bash
curl --fail http://127.0.0.1:9619/ready && rm -rf "$HOME/flop-devnet-rpc/seed" && sudo rm -rf "${db:?}/full.from-genesis"
```

If the node does not start on the snapshot, stop it, move `full.from-genesis` back and sync from genesis.

> 💡 `latest.json` may name a different `node_image` tag than the pinned image in the template. The official guide does not require them to match; run the pinned image.

---

## Step 7 — Prove Sync and Restart Recovery

Run these **read-only** checks after readiness succeeds. Both the local node and FLOP's reference must return the expected genesis. The hash is compared at the lower of the two finalized heights. Any RPC error or hash mismatch fails the check.

Open a `tmux` session and a sub-shell first: this whole step must run in **one** shell.

```bash
tmux new -s flop-evidence
cd "$HOME/flop-devnet-rpc"
bash
```

Official block (gist §2): observation 1, wait 60 seconds, observation 2, then a restart with the same project and volume:

```bash
set -euo pipefail
rpc() {
  curl --fail --silent --show-error --max-time 15 "$1" \
    -H 'Content-Type: application/json' \
    --data "$(jq -cn --arg method "$2" --argjson params "$3" \
      '{jsonrpc:"2.0",id:1,method:$method,params:$params}')" | jq -er '.result'
}
LOCAL=http://127.0.0.1:9944/
FLOP=https://rpc.devnet.flop.network/
GENESIS=0x99c172c095340ace980631f9123544c6bebd4839f3437e463533422d8be2d631
finalized_height() {
  local head params hex
  head=$(rpc "$1" chain_getFinalizedHead '[]')
  params=$(jq -cn --arg head "$head" '[$head]')
  hex=$(rpc "$1" chain_getHeader "$params" | jq -er .number)
  printf '%d\n' "$hex"
}
observe() {
  local local_height reference_height common_height local_hash reference_hash
  test "$(rpc "$LOCAL" chain_getBlockHash '[0]')" = "$GENESIS"
  test "$(rpc "$FLOP" chain_getBlockHash '[0]')" = "$GENESIS"
  curl --fail --silent --show-error --max-time 5 http://127.0.0.1:9619/ready
  local_height=$(finalized_height "$LOCAL")
  reference_height=$(finalized_height "$FLOP")
  common_height=$local_height
  if (( reference_height < common_height )); then common_height=$reference_height; fi
  local_hash=$(rpc "$LOCAL" chain_getBlockHash "[$common_height]")
  reference_hash=$(rpc "$FLOP" chain_getBlockHash "[$common_height]")
  test "$local_hash" = "$reference_hash"
  printf '\nUTC=%s local_finalized=%s reference_finalized=%s common_height=%s hash=%s peer=%s\n' \
    "$(date -u +%FT%TZ)" "$local_height" "$reference_height" "$common_height" \
    "$local_hash" "$(rpc "$LOCAL" system_localPeerId '[]')"
}
peer_before=$(rpc "$LOCAL" system_localPeerId '[]')
observe
sleep 60
observe
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml restart rpc ready
```

Wait for readiness and catch-up after the restart. A simple wait loop (helper, not part of the gist):

```bash
until curl -fsS --max-time 5 http://127.0.0.1:9619/ready >/dev/null 2>&1; do sleep 10; done; date -u +%FT%TZ
```

Then, in the **same shell**, the official closing block:

```bash
observe
test "$(rpc "$LOCAL" system_localPeerId '[]')" = "$peer_before"
```

Keep all three `UTC=... peer=...` lines. Requirements: increasing local and common finalized heights, matching hashes, and an **unchanged Peer ID** after restart. If finality is stalled, a hash differs, or readiness stays false, stop qualification and attach the non-secret error to your application. Do not delete the database or repeatedly register an account to fix sync.

> 💡 If you use the shared-host override, replace the restart line's file list with your `dc` wrapper (see [Running on a Shared Host](#running-on-a-shared-host-optional)) so both Compose files are used.

---

## Step 8 — Collect the Evidence

Still in the same shell (the `rpc`, `LOCAL` and `FLOP` definitions from Step 7 are needed).

**Five full block hashes**, local and reference identical. Use the three common heights from your observations plus two more finalized heights:

```bash
for h in <H1> <H2> <H3> <H4> <H5>; do
  l=$(rpc "$LOCAL" chain_getBlockHash "[$h]"); r=$(rpc "$FLOP" chain_getBlockHash "[$h]")
  [ "$l" = "$r" ] && echo "#$h $l" || echo "#$h MISMATCH local=$l reference=$r"
done; date -u +%FT%TZ
```

**Running image digest** (from the running container, not just the configured reference):

```bash
cid=$(docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml ps -q rpc)
docker inspect -f '{{.Config.Image}}' "$cid"
docker image inspect -f '{{join .RepoDigests "\n"}}' "$(docker inspect -f '{{.Image}}' "$cid")"
```

Both outputs must contain `sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d`.

**Chain spec SHA-256 and peer ID:**

```bash
sha256sum chain.raw.json
rpc "$LOCAL" system_localPeerId '[]'
```

**Same Compose project and volume, restart count:**

```bash
docker inspect -f '{{.Name}} created={{.Created}} restarts={{.RestartCount}}' "$cid"
docker volume inspect -f '{{.Name}} created={{.CreatedAt}} project={{index .Labels "com.docker.compose.project"}}' flop-devnet-rpc-pool_rpc-data
```

**No Tailscale on this host:**

```bash
command -v tailscale || echo "no tailscale binary"
systemctl is-active tailscaled 2>/dev/null || true
ip link show tailscale0 2>/dev/null || echo "no tailscale0 interface"
```

**Exposure** — on the host, only 30333 should listen on a public address:

```bash
sudo ss -ltnp | grep -E ':(30333|9944|9615|9619)\b'
```

From **another machine** (not the node itself):

```bash
nc -vz -w5 <YOUR_PUBLIC_IPV4> 30333   # must succeed
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9944    # must fail
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9619    # must fail
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9615    # must fail
```

### Receipt template

Fill every `<...>` and paste it into **Sync and restart evidence**. Only public values: peer ID, multiaddress, hashes and digests are public identity, not secrets.

```text
DEVNET receipt (keyless Devnet RPC replica; Devnet and Testnet receipts are kept distinct)

Guide revision: gist sv/7c8b93f3868bc15e3b6eabe0578057e3 (gist version 159431e6f06bb0f33d9a5a747cac906ba5861cef); setup files pinned to revision 21adaa99c601003278d1682bf937696f21d31432, all five sha256 checks OK
Running node image digest: ghcr.io/flop-labs/flop-core/node-devnet@sha256:<running digest from docker inspect>
Chain spec SHA-256: <sha256sum chain.raw.json> (flop_devnet_ts-99c172c095340ace.raw.json)
Expected genesis: 0x99c172c095340ace980631f9123544c6bebd4839f3437e463533422d8be2d631 (returned by the local node and https://rpc.devnet.flop.network/ in every observation)
Advertised public P2P multiaddress: /ip4/<YOUR_PUBLIC_IPV4>/tcp/30333/p2p/<your-peer-id>
Peer ID: <your-peer-id>
No Tailscale on this keyless host: <confirmed: no tailscale binary, tailscaled inactive, no tailscale0 interface>
Exposure: RPC 9944, readiness 9619 and metrics 9615 bound to 127.0.0.1 only; only TCP 30333 is public (external check: <30333 accepts connections; 9944/9619/9615 not reachable>)
Same Compose project and volume retained: project flop-devnet-rpc-pool, volume flop-devnet-rpc-pool_rpc-data (created <UTC>), same container across "docker compose restart rpc ready"; no down, no volume change
Start: <official FLOP snapshot devnet-ts/archive <snapshot name> (genesis_hash matched, part sizes and sha256 matched) | sync from genesis>

Observation 1: UTC=<>, readiness=200, local_finalized=<>, reference_finalized=<>, common_height=<>, hash=<full hash> (local = reference)
Observation 2 (+60 s): UTC=<>, readiness=200, local_finalized=<>, reference_finalized=<>, common_height=<>, hash=<full hash> (local = reference)
Restart: docker compose restart rpc ready at <UTC>; readiness 200 again at <UTC>
After restart: UTC=<>, readiness=200, local_finalized=<>, reference_finalized=<>, common_height=<>, hash=<full hash> (local = reference), Peer ID unchanged (<your-peer-id>)

Five full block hashes (local node and https://rpc.devnet.flop.network/ identical; checked <UTC>):
#<H1> <full hash>
#<H2> <full hash>
#<H3> <full hash>
#<H4> <full hash>
#<H5> <full hash>

Host: <provider>, <ASN>; <CPU model> (<cores> cores / <threads> threads); <RAM> GB <ECC|non-ECC>; <disk model and layout>, <usable TB> (<used> used, <free> free); FLOP Devnet archive DB <size>; <OS and version>, amd64; <bandwidth>
Public SS58 address: none (keyless RPC replica; no account or session keys created; prepared only after the signed kit / signing handoff)
```

---

## Step 9 — Submit the Receipt

1. **Edit the issue body:** set **Preparation stage** to `sync and restart evidence ready` and paste the receipt into **Sync and restart evidence**.
2. **Post the same receipt as a comment.** GitHub does not notify anyone when an issue body is edited, so the evidence must also arrive as a comment. Start it with a short header, for example:
   ```
   **Devnet receipt — keyless sync and restart evidence (<your-team-id>, host 1 of 1)**
   ```
3. **Follow up after ~24 hours** with a short comment (good practice, not a form requirement):
   ```text
   24h follow-up (<your-team-id>): node running keyless, restarts=<RestartCount>, peers=<n>, Peer ID unchanged (<your-peer-id>)
   Fresh observation: UTC=<>, readiness=200, local_finalized=<>, reference_finalized=<>, common_height=<>, hash=<full hash> (local = reference)
   Archive growth over 24h: <GiB>; free disk: <GiB>
   ```
4. **Keep the node running and keyless.** Same Compose project, same volume, same peer ID, as few restarts as possible. FLOP rechecks qualification after a host, peer, network or release change; post a fresh receipt if any of those change.

### What the labels mean

The form applies `type:application`, `intake:operator`, `status:intake` and `area:node` automatically. Maintainers then add the network (`net:devnet` / `net:testnet`) and role (`role:validator` / `role:rpc`) labels. Evidence labels are added **only by FLOP operations after independent verification**:

| Label | Meaning (per OPERATOR-INTAKE.md) |
|---|---|
| `status:intake` | Recorded, awaiting review or a cohort. Operator applications are not closed as stale while waiting. |
| `status:needs-info` | A maintainer asked for specific missing information. Reply in the thread. |
| `intake:sync-qualified` | Approved network/artifact identity, reachable P2P, matching finalized hashes with advancement, retained-volume restart with unchanged peer identity. |
| `intake:rpc-active` | Separate keyless RPC origin qualified for the pool (mTLS, archive, WebSocket, capacity). |
| `intake:validator-active` | Explicit signing invitation, approved release and DA routes, finalized registration and active authority membership. |

> ⚠️ **`intake:sync-qualified` is not a seat.** Per OPERATOR-INTAKE.md, no label promotes an account, bypasses sponsorship capacity, proves DA repair or guarantees a seat or reward. Applicants cannot set labels themselves.

---

## Step 10 — Prepare the Signing Host

Steps 10–15 apply once FLOP has confirmed a Testnet seat for your team in your application issue. They follow `JOIN.md` from the signing bundle; if `JOIN.md` changes, it wins.

**Requirements** (per `JOIN.md`): a dedicated Linux amd64 host, **Node.js 24+**, **Docker Engine 28+** with Compose, `flock` (util-linux), and `jq`. Use the same OS user for Docker, the account files and the join service.

**Stop the keyless node first.** The join starts its own node on the same host ports with a fresh volume. Two processes on 30333 must never run together:

```bash
# Testnet observer from the prep kit
docker rm -f flop-testnet-observer
# Devnet replica from Steps 4–7, if it runs on this host
cd "$HOME/flop-devnet-rpc" && docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml down
```

Keep the old volumes for now. Remove the observer volume (`docker volume rm flop-testnet-data`) only after the join has synced.

**Node.js 24.** If your distribution ships an older Node, install the official build into its own directory and verify it:

```bash
base=https://nodejs.org/dist/latest-v24.x
cd /tmp
curl -fsSLO "$base/SHASUMS256.txt"
file=$(grep -o 'node-v24[^ ]*-linux-x64\.tar\.xz' SHASUMS256.txt)
curl -fsSLO "$base/$file"
grep " $file\$" SHASUMS256.txt | sha256sum -c -
sudo mkdir -p /opt/node && sudo tar -xJf "$file" -C /opt/node
export PATH="/opt/node/${file%.tar.xz}/bin:$PATH"
node --version
```

**FLOP CLI.** Install it into a versioned directory, exactly as `JOIN.md` shows. `JOIN.md` pins `0.10.4`; npm already has newer releases. Use the version `JOIN.md` or the FLOP team names for your join:

```bash
validator_cli_prefix="$HOME/.local/share/flop-cli/0.10.4"
npm install --prefix "$validator_cli_prefix" @flop-labs/cli@0.10.4
export PATH="$validator_cli_prefix/node_modules/.bin:$PATH"
flop --version
```

> ⚠️ The join service is written with the absolute Node, CLI and bundle paths. Do not move or delete them while the validator runs.

**User services.** `--background` installs a systemd user service, which needs lingering:

```bash
loginctl enable-linger "$(id -un)"
```

If `systemctl --user` cannot reach the bus (common for `root` over SSH), set `export XDG_RUNTIME_DIR=/run/user/$(id -u)` in that shell.

**Ports.** Public: TCP 30333 (P2P) and TCP 7001 (filtered DA). Private: 9944 (RPC), 9615 (metrics), 7000 (raw DA). The signing Compose file binds RPC and metrics to `127.0.0.1` and does not publish raw DA.

---

## Step 11 — Download and Verify the Bundle

Current signing bundle: **`validator-public-testnet-0.5.0-testnet.4`**, release [`testnet/v0.1.0-early.1`](https://github.com/flop-labs/network/releases/tag/testnet/v0.1.0-early.1).

```bash
REL=https://github.com/flop-labs/network/releases/download/testnet/v0.1.0-early.1
B=validator-public-testnet-0.5.0-testnet.4.tar.gz
mkdir -p "$HOME/flop-dl" && cd "$HOME/flop-dl"
curl -fsSLO "$REL/$B"
curl -fsSLO "$REL/$B.sha256"
sha256sum -c "$B.sha256"
```

Expected: `validator-public-testnet-0.5.0-testnet.4.tar.gz: OK` (SHA-256 `6e93400aee3e2f4dde5a72033b813f56e0a11bb56b7792b69b480ffda4931cf3`).

Extract into a directory that only you can write, then check the files inside:

```bash
install -d -m 700 "$HOME/flop"
tar -xzf "$HOME/flop-dl/$B" -C "$HOME/flop"
cd "$HOME/flop/validator-public-testnet"
sha256sum -c SHA256SUMS
```

All nine files must report `OK`. `chain.raw.json` must match the sealed spec in [Network Endpoints](#network-endpoints) (`485ecb44…893be`).

Keep one bundle directory per validator. Never extract a newer bundle over it, edit its `.env` or run the join again from another directory.

---

## Step 12 — Run the Join

```bash
cd "$HOME/flop/validator-public-testnet"
umask 077
flop validator join \
  --network testnet \
  --bundle "$HOME/flop/validator-public-testnet" \
  --public-ip YOUR_PUBLIC_IPV4 \
  --application flop-labs/network#YOUR_ISSUE_NUMBER \
  --background 2>&1 | tee "$HOME/flop/join-$(date -u +%Y%m%dT%H%M%SZ).log"
```

The command creates the account (`account.json`) locally, starts the node and prints the **service name** and a **public receipt**. Add that receipt to your application issue once. It contains no secrets.

The service then syncs from genesis, waits for funding, creates session keys, registers them and stops at `ready_for_promotion`. Follow it through `.join-status.json`; the user journal may not be persistent:

```bash
cd "$HOME/flop/validator-public-testnet"
jq '{phase, failedStep, errorClass, updatedAt}' .join-status.json
systemctl --user status SERVICE_NAME --no-pager
```

| Phase | Meaning |
|---|---|
| `prepared` | Node started, syncing and checking genesis and finality |
| `awaiting_funding` | Synced. Waiting for stake and fee funding (Step 13) |
| `registering` / `awaiting_finalization` | Session keys created, owner-signed calls submitted and waiting to finalize |
| `ready_for_promotion` | Registration finalized. The service exits successfully; node and DA keep running |
| `retry_pending` | A temporary failure. `failedStep` and `errorClass` say where; the service retries by itself |
| `blocked` | Needs FLOP operations. There is no force-reset flag; contact the team in your issue |

A fresh database syncs from genesis, so `prepared` can last a while. Do not restart the service or delete the journal to "speed it up".

**Values the team may ask for.** Set up a small RPC helper (the RPC port is assigned by Docker and changes when the container is recreated):

```bash
cd "$HOME/flop/validator-public-testnet"
export COMPOSE_FILE=docker-compose.validator-join.yml
export COMPOSE_PROJECT_NAME="$(sed -n 's/^COMPOSE_PROJECT_NAME="\(.*\)"$/\1/p' .env)"
rpc="http://$(docker compose --env-file .env port validator 9944)"
call() { curl -s -H 'content-type: application/json' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\",\"params\":${2:-[]}}" "$rpc" | jq -c .result; }

jq -r .address .join-status.json   # validator SS58 address
call system_localPeerId            # P2P peer ID
call system_version                # node version, e.g. "1.1.0-4dd8afa11b2"
```

---

## Step 13 — Request Sponsored Funding

Testnet seats are funded by the network. Send the request **only after FLOP confirms the approval** in your issue and **while the phase is `awaiting_funding`**.

> ⛔ **Do not fund or register the account yourself.** Per `JOIN.md`, a self-funded registration permanently closes the sponsored path for that account.

The request is signed on the host by `sponsor-request.mjs` from the bundle and sent from the public CLI image. The seed stays on the host; only the address, a timestamp and a signature are sent.

**1. Pull the CLI image and pin its digest**, so the dry run and the real request use the same image:

```bash
cd "$HOME/flop/validator-public-testnet"
sha256sum -c SHA256SUMS
docker pull ghcr.io/flop-labs/flop-core/cli:stable
CLI_IMAGE=$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/flop-labs/flop-core/cli:stable)
echo "$CLI_IMAGE"
```

**2. Dry run.** It prints the signed request and sends nothing. `--network none` is an extra safeguard; the dry run needs no network:

```bash
docker run --rm --network none \
  -e FLOP_NETWORK=testnet -e SPONSOR_ROLE=validator -e DRY_RUN=1 \
  -v "$PWD/account.json:/work/account.json:ro" \
  -v "$PWD/sponsor-request.mjs:/app/sponsor-request.mjs:ro" \
  --entrypoint node "$CLI_IMAGE" \
  /app/sponsor-request.mjs https://faucet.flop.network /work/account.json
```

Check that the line starts with `DRY_RUN: would POST https://faucet.flop.network/sponsor/validator` and that the `address` is your validator address.

**3. Send it once**, with the same command minus `--network none` and `-e DRY_RUN=1`:

```bash
docker run --rm \
  -e FLOP_NETWORK=testnet -e SPONSOR_ROLE=validator \
  -v "$PWD/account.json:/work/account.json:ro" \
  -v "$PWD/sponsor-request.mjs:/app/sponsor-request.mjs:ro" \
  --entrypoint node "$CLI_IMAGE" \
  /app/sponsor-request.mjs https://faucet.flop.network /work/account.json
```

A successful answer is `<address> 200 {...}` with `"success": true` and two legs, `stake` and `ops`, both `"state": "settled"`. The stake leg covers the effective minimum stake (1,200,000 FLOP at the time of writing) plus a margin; the ops leg is a small balance for transaction fees.

If the request is refused (403, 409, 422, 429 or 503), nothing was registered. **Do not retry.** Post the output to FLOP in your issue.

After the grant finalizes, the join continues by itself. Typically within minutes the phase moves through `registering` and `awaiting_finalization` to `ready_for_promotion`, the service shows `inactive (dead)` with `Result=success`, and the `da-validator` and `da-ingress` containers start. That inactive service is expected.

---

## Step 14 — Check the DA Route

Before promotion, FLOP checks that the DA announcement on chain matches your enrolled IP and port, and that 7001 answers from outside. Check it yourself from **another machine**:

```bash
H=YOUR_PUBLIC_IPV4
nc -zv -w5 "$H" 7001                                              # must connect
curl -s -o /dev/null -w '%{http_code}\n' "http://$H:7001/health"  # 404 expected
for p in 7000 9944 9615; do nc -zv -w5 "$H" "$p"; done            # all must fail
```

Public 7001 is an nginx ingress that exposes only `/shard/0x…` and `/blob/0x…/(manifest|chunks)`. Everything else, `/health` included, returns 404, so a 404 proves the route is reachable while the internal API stays closed. The full probe is in the official [DA route runbook](https://github.com/flop-labs/flop-core/blob/main/docs/runbooks/devnet-da-ingress.md#direct-public-da-routes).

> ⚠️ Ports published by Docker bypass host firewalls such as `ufw`. Always test from outside.

---

## Step 15 — Promotion and Verification

Promotion is done by FLOP at a session change. No transaction or key upload is needed from you. `ready_for_promotion` is not proof of active signing, so verify it once the account is promoted. Run the RPC helper from Step 12 first.

**Active on the explorer.** Open `https://testnet.flopscan.io/validators/<your SS58 address>`. It should show **Active Validator** with a rank.

**Producing blocks.** Your node logs each block it proposes:

```bash
docker compose --env-file .env logs --since 2h validator | grep 'Pre-sealed block for proposal at' | tail -3
```

Each line carries a height `N` and a hash. The block is on the canonical chain when `chain_getBlockHash` returns the same hash:

```bash
call chain_getBlockHash '[N]'
```

With N validators in the active set, expect roughly one proposal every N blocks.

**Healthy and finalizing:**

```bash
call chain_getBlockHash '[0]'   # "0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800"
call system_health              # peers above 0, isSyncing false
call chain_getFinalizedHead; sleep 30; call chain_getFinalizedHead   # the hash changes
docker compose --env-file .env ps   # validator, da-validator, da-ingress all Up
```

**Known warning.** `da-validator` may log `list_blob_commitments failed … Response is too big` (the node RPC's 15 MiB response cap). At the time of writing this is network-wide, tracked in [flop-labs/network#2399](https://github.com/flop-labs/network/issues/2399), and does not affect block production or finality. Leave the bundle as it is and follow the issue.

**Node image upgrades.** A fresh join with `.4` already runs the current node image. For later images, follow the "Upgrade the node image" section of `JOIN.md` in the same bundle directory; never run a new join for it.

---

## Switch an Archive Validator to Pruned

The validator bundle starts the node as an **archive** node. On Testnet the archive database grows fast: on our validator it grew ~65–71 GiB per day (11–12 Dec 2026). FLOP's own guidance is that block-producing validators run **pruned** (`--state-pruning 1000 --blocks-pruning 1000`), `--pool-type single-state`, a trie cache and `--db-cache 2048`. See [Migrating an existing archive validator to pruned](https://docs.flop.network/docs/upgrade).

Substrate refuses to open an existing archive database with `--state-pruning 1000`, so you need a pruned database. Use the **official daily pruned snapshot**. A pruned sync from genesis is very slow on Testnet (warp sync is disabled).

> ⚠️ This is how Hazen Network Solutions migrated its own validator on 14–15 Dec 2026, following the official upgrade page. The bundle's `docker-compose.validator-join.yml` sets `STATE_PRUNING: archive` and `BLOCKS_PRUNING: archive` as fixed values, so `.env` cannot change them. We add a separate override file **outside** the bundle, so the bundle files and their `SHA256SUMS` stay untouched. Migrate one validator at a time and **never run two processes with the same keys.**

### 1. Prepare the override

Check whether your bundle's entrypoint passes `--pool-type`:

```bash
cd "$HOME/flop/validator-public-testnet"
grep -n POOL_TYPE node-entrypoint.sh || echo "no POOL_TYPE support"
```

If it prints `no POOL_TYPE support` (our bundle `0.5.0-testnet.4` did not have it), make a copy outside the bundle that adds three lines before the final `exec`. `TRIE_CACHE_SIZE` and `DB_CACHE` are already handled by the original:

```bash
mkdir -p "$HOME/flop-pruned" && chmod 700 "$HOME/flop-pruned"
awk '/^exec gosu /{print "if [ -n \"${POOL_TYPE:-}\" ]; then"; print "  set -- \"$@\" --pool-type \"$POOL_TYPE\""; print "fi"} {print}' \
  node-entrypoint.sh > "$HOME/flop-pruned/node-entrypoint.sh"
sh -n "$HOME/flop-pruned/node-entrypoint.sh"
diff node-entrypoint.sh "$HOME/flop-pruned/node-entrypoint.sh"   # only the 3 new lines
```

Create the override file. The entrypoint bind target is the path the bundle's Compose file uses (`/usr/local/bin/devnet-node-entrypoint.sh`). If your entrypoint already supports `POOL_TYPE`, delete the whole `volumes:` block:

```bash
cat > "$HOME/flop-pruned/pruned.override.yml" <<EOF
services:
  validator:
    environment:
      NODE_ROLE: validator
      RPC_METHODS: safe
      STATE_PRUNING: "1000"
      BLOCKS_PRUNING: "1000"
      POOL_TYPE: single-state
      TRIE_CACHE_SIZE: "1073741824"
      DB_CACHE: "2048"
    volumes:
      - type: bind
        source: $HOME/flop-pruned/node-entrypoint.sh
        target: /usr/local/bin/devnet-node-entrypoint.sh
        read_only: true
        bind: {create_host_path: false}
EOF
chmod 600 "$HOME/flop-pruned/pruned.override.yml"
```

Use the bundle file **and** the override for every validator Compose command from now on:

```bash
cd "$HOME/flop/validator-public-testnet"
export COMPOSE_PROJECT_NAME="$(sed -n 's/^COMPOSE_PROJECT_NAME="\(.*\)"$/\1/p' .env)"
export COMPOSE_FILE="docker-compose.validator-join.yml:$HOME/flop-pruned/pruned.override.yml"
docker compose --env-file .env config validator | grep -E 'PRUNING|POOL_TYPE|DB_CACHE|TRIE_CACHE|devnet-node-entrypoint'
```

> ⚠️ Only use the filtered `grep` above. The full `config` output can contain secrets; never paste it anywhere.

### 2. Download and verify the snapshot (validator keeps running)

The compressed parts were ~22 GB and the unpacked database ~28 GiB for the 15 Dec 2026 snapshot. Keep room for both, plus your old database until you delete it. Unpack on the **same filesystem** as the Docker volume, so the swap in step 3 is a quick `mv` and not a copy (`df "$HOME" /var/lib/docker` should show the same device).

```bash
set -euo pipefail
BASE=https://snapshots.flop.network/testnet/pruned
mkdir -p "$HOME/flop/pruned-seed" && cd "$HOME/flop/pruned-seed"
test -s latest.json || {
  curl --fail --silent --show-error --output latest.json.tmp "$BASE/latest.json"
  mv latest.json.tmp latest.json
}
jq '{name, pruning, genesis_hash, finalized_at_least, total_bytes, parts: (.parts | length)}' latest.json
test "$(jq -er .pruning latest.json)" = "pruned-1000"
name=$(jq -er .name latest.json)
jq -er '.parts[] | "\(.sha256)  \(.file)"' latest.json > SHA256SUMS
jq -er '.parts[] | "\(.file) \(.bytes)"' latest.json | while read -r file bytes; do
  test "$(stat -c %s "$file" 2>/dev/null || echo 0)" = "$bytes" ||
    curl --fail --location --continue-at - --output "$file" "$BASE/$name/$file"
done
sha256sum --check SHA256SUMS
mkdir unpack
jq -er '.parts[].file' latest.json | xargs cat | zstd -d | tar -x -C unpack
test -d unpack/full
```

Check that the snapshot belongs to your chain (RPC helper from Step 12):

```bash
cd "$HOME/flop/validator-public-testnet"
rpc="http://$(docker compose --env-file .env port validator 9944)"
call() { curl -s -H 'content-type: application/json' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\",\"params\":${2:-[]}}" "$rpc" | jq -c .result; }
test "$(call chain_getBlockHash '[0]' | tr -d '"')" = "$(jq -er .genesis_hash "$HOME/flop/pruned-seed/latest.json")" && echo "genesis OK"
```

### 3. Swap the database (downtime starts)

Stop **only** the validator. Leave `da-validator`, `da-ingress`, `.env`, `account.json`, `node_key.dat`, the keystore and the DA volume as they are. Our downtime was about one minute.

```bash
cd "$HOME/flop/validator-public-testnet"
V=$(docker volume inspect -f '{{.Mountpoint}}' "${COMPOSE_PROJECT_NAME}_validator-data")
db="$V/chains/flop_testnet/db"
docker compose --env-file .env stop validator
sudo mv "$db/full" "$db/full.archive-backup"
sudo mv "$HOME/flop/pruned-seed/unpack/full" "$db/full"
sudo chown -R --reference="$db" "$db/full"
COMPOSE_PROFILES=signing docker compose --env-file .env up -d --no-deps validator
```

> 💡 If you upgraded the node image by exporting `FLOP_NODE_IMAGE` instead of editing `.env`, export the same value again before `up`. Otherwise `up` brings back the older image named in `.env`.

### 4. Verify

The RPC port changes when the container is recreated, so set `rpc` again first:

```bash
rpc="http://$(docker compose --env-file .env port validator 9944)"
docker compose --env-file .env logs --tail=60 validator | grep -E 'Database|Role|Imported|Syncing|Idle'
docker exec "$(docker compose --env-file .env ps -q validator)" sh -c 'tr "\0" " " < /proc/1/cmdline; echo' |
  grep -o -E -- '--(state|blocks)-pruning [^ ]+|--pool-type [^ ]+'
call system_health
call chain_getFinalizedHead
```

You should see `Database: RocksDb at /data/chains/flop_testnet/db/full`, `Role: AUTHORITY`, the pruning flags set to `1000`, `--pool-type single-state`, and a finalized head that keeps moving. Finally, check that your validator produces blocks across a full session (`Pre-sealed block`, `completed rmc` in the logs).

### 5. If catching up slows down (what helped us)

These are our own observations, not official instructions:

- After the snapshot, the node imported thousands of blocks quickly. Then it could drop to ~0.2 blocks/s, with one `tokio-rt-worker` thread at 100% CPU.
- `docker compose --env-file .env restart validator` gave another fast phase of 5–10 minutes each time. With a series of short restarts we closed a ~23,000-block gap to under 5,000, and the node did the rest by itself. `restart` does not recreate the container, so the override stays in effect.
- The DA worker's `list_blob_commitments` calls fail with "Response is too big" ([flop-labs/network#2399](https://github.com/flop-labs/network/issues/2399)). They leave unfinished `state_getKeys` calls that keep using node CPU. Stopping `da-validator` and then restarting the validator cleared them. We started `da-validator` again once the node was at the head.
- FLOP asked operators **not** to raise `--rpc-max-response-size` for this (#2399).

### 6. Clean up or roll back

After the validator has produced blocks across a full session on the pruned database, delete the old database and the download (same shell as step 3, so `$db` is still set):

```bash
sudo rm -rf "${db:?}/full.archive-backup" && rm -rf "$HOME/flop/pruned-seed"
```

Roll back **only if the pruned node never signed**: stop the validator, move `full.archive-backup` back to `full`, `unset COMPOSE_FILE` and recreate the validator with the bundle file only. Once it has signed on the pruned database, do not restore the old one (an older signing database must not be restored, see Do NOT).

---

## Back Up the Validator

`JOIN.md`: *"Back up `account.json`, `.env`, `.join-request.json`, `.validator-join.json`, the node keystore and both persistent volumes privately."*

| What | Where | Why |
|---|---|---|
| `account.json` | bundle directory | Account seed. Losing it loses the account and its stake |
| `.env`, `.validator-join.json`, `.join-request.json` | bundle directory | Join configuration and transaction journal |
| Keystore (BABE, `audi`, `alp0` session keys) | `<project>_validator-data` volume, `chains/flop_testnet/keystore/` | Signing keys |
| `node_key.dat` | `<project>_validator-data` volume, root | P2P identity (peer ID) |
| DA data | `<project>_da-data` volume | DA state, small |

Do not back up `chains/flop_testnet/db/`: it is large and resyncs from the network, and `JOIN.md` warns against restoring an older signing database once the validator is active.

```bash
cd "$HOME/flop/validator-public-testnet"
P="$(sed -n 's/^COMPOSE_PROJECT_NAME="\(.*\)"$/\1/p' .env)"
V=$(docker volume inspect -f '{{.Mountpoint}}' "${P}_validator-data")
D=$(docker volume inspect -f '{{.Mountpoint}}' "${P}_da-data")
umask 077
sudo tar -czf "$HOME/flop-backup-$(date -u +%Y%m%d).tgz" \
  account.json .env .validator-join.json .join-request.json \
  -C "$V" chains/flop_testnet/keystore node_key.dat \
  -C "$D" .
```

Move the archive to encrypted offline storage, then delete it from the host. **Never start a second node with these keys while the validator runs:** the same session key on two hosts is a double sign.

---

## Rewards and Stake

- **No delegation.** Per the [validator FAQ](https://docs.flop.network/docs/validator-faq), there is no delegated staking into validators or miners; the 1,200,000 FLOP bond per seat is self-stake only.
- **Validator share.** The active set shares 10% of the block reward equally across seats, plus 15% of inference fees. A larger stake does not increase the share. The ratified rule locks half of the block-reward share; at the time of writing the runtime pays it all liquid.
- **Where it lands.** The block-reward share arrives in the validator account in batches. The explorer's *24h Rewards* field can show 0 for a new validator before its first payout. The inference-fee share does not arrive by itself: it has to be claimed (next section).
- **Leave the account alone.** Adding funds or moving rewards from a sponsored validator account is not documented as safe. Apart from claiming inference fees and setting a name (next section), ask FLOP before any transaction from it.
- Test FLOP has no monetary value. Airdrop rules are on [flop.finance/airdrop](https://flop.finance/airdrop/).

---

## Claim Inference Fees and Set an On-Chain Name

Two transactions signed by the validator account itself. They do not touch the node, `.env` or the volumes and need no restart.

- **Inference fees are not paid automatically.** The validator share of inference fees accrues per active seat in a pool and reaches the validator account only when it sends `validators.claim_inference_fees(validator, None)`. Unclaimed fees do not expire, and claiming does not reduce later accrual. `@flop-labs/cli` has no command for it (checked 0.10.8 to 0.12.3), so the script below uses the `@polkadot/api` that ships in the official CLI image. Over 400 claim transactions had been signed by validator accounts on Testnet by 18 December 2026.
- **On-chain name.** `identity.set_identity` writes a display name for the account. It reserves a deposit of 2.017 FLOP plus 0.001 FLOP per byte, returned by `identity.clear_identity`. As of 19 December 2026 the Hotspot explorer does not show it.
- **Fees** on 19 December 2026: about 0.56 FLOP for a claim and 0.26 FLOP for a name.

The script [`flop-validator-tx.mjs`](flop-validator-tx.mjs) runs inside the CLI image pinned by digest, with `account.json` mounted read-only. Before signing it checks the genesis hash and that the address derived from the seed equals `ss58Address` in `account.json`. The seed stays in memory and is never printed or sent.

```bash
cd "$HOME/flop/validator-public-testnet"
curl -fsSLO https://raw.githubusercontent.com/hazennetworksolutions/flop-testnet/main/flop-validator-tx.mjs
echo "59fba01980851529d7c3b4da8f0c0f6b0e6026920ab0a086c1a47f0c348234d1  flop-validator-tx.mjs" | sha256sum -c
IMG=ghcr.io/flop-labs/flop-core/cli@sha256:0fc95ddf448743c3c83230b80ecc1fc110984e1d32e3f57ed73a17d6e2bdc8e5
docker pull "$IMG"
```

**Claim inference fees.** Dry run first: it signs but does not send, and prints the address, the pending amount and the fee.

```bash
docker run --rm -i -e ACTION=claim -e MODE=dry \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

If the address and amount are right, send it once with `MODE=send`. It waits for finality and prints the transaction hash and events. If it fails, check the explorer before running it again.

```bash
docker run --rm -i -e ACTION=claim -e MODE=send \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

**Set an on-chain name.** Same commands with `ACTION=identity` and your name. Run `MODE=dry` first, then `MODE=send`:

```bash
docker run --rm -i -e ACTION=identity -e NAME=YourName -e MODE=dry \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

To only look, without `account.json`: `-e MODE=read -e VAL=<your SS58 address>` and drop the `-v` line.

**Verify.** After a claim the free balance grows by the claimed amount minus the fee. After a name, `identity.identityOf(<address>)` shows it in polkadot.js Apps (Developer → Chain state).

---

## Running on a Shared Host (Optional)

The official recommendation is a dedicated host or isolated VM. If the replica must share a machine with other services:

- Never edit `docker-compose.rpc.yml`. Add limits in a **separate override file** in the same directory.
- Use your own directory, your own Compose project and volume. Do not reuse another project's data.
- Only TCP 30333 is published on the public interface (`HOST_IP`); RPC 9944, readiness 9619 and metrics 9615 stay on `127.0.0.1`.
- Leave disk headroom: the archive grows every day, and a snapshot start needs room for the download and the unpacked database at the same time.

`flop-limits.override.yml` (values follow the official 4 vCPU / 16 GiB pilot reference; adjust to your host):

```yaml
services:
  rpc:
    cpus: 4
    mem_limit: 16g
    memswap_limit: 16g
```

Use **both** files for every Compose command. On a shared host, replace every `docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml` in Steps 5–8 with the wrapper below, including the `dc()` line inside the official snapshot swap block (Step 6) and the restart in Step 7:

```bash
cd "$HOME/flop-devnet-rpc"
dc() { docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml -f flop-limits.override.yml "$@"; }
dc config --quiet
dc up -d
docker inspect -f 'cpus={{.HostConfig.NanoCpus}} mem={{.HostConfig.Memory}}' "$(dc ps -q rpc)"
```

> ⚠️ Running `up -d` with only the base file recreates the container **without** the limits.
>
> ⚠️ Ports published by Docker bypass host firewalls such as `ufw`. Check exposure from outside the host (Step 8) instead of trusting firewall rules. See Docker's [packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/).

---

## Do NOT

- ❌ **Do not fund or register the Testnet validator account yourself.** A self-funded registration permanently closes the sponsored path (Step 13).
- ❌ **Do not copy a live validator's signing keys to another running host**, and do not restore an older signing database after the validator is active.
- ❌ Do not generate session keys or accounts by hand. The keyless replica needs none, and the Testnet join creates them on the signing host.
- ❌ **Do not copy, share or loosen the permissions of `node_key.dat`.** It lives in the volume at `/data/node_key.dat` and defines your peer ID. Do not back it up to other machines or make it world-readable.
- ❌ **Do not put secrets in the issue:** no seeds, private keys, `account.json`, `.env`, `.validator-join.json`, keystores, enrollment tokens, credentials, TLS private keys, raw configuration or unredacted logs.
- ❌ **Do not use Tailscale** on the keyless host. The public path is plain P2P on TCP 30333.
- ❌ **Do not run two processes on the same 30333** (for example the keyless replica and a later validator package on one host). Stop the old service completely before starting a new one.
- ❌ Do not run `join` or set `NODE_ROLE=validator` on the RPC Compose project as a shortcut.
- ❌ Do not run `down -v`, delete the database, delete the join journal or re-run the join to "fix" sync. A stopped join resumes with the same command and the same inputs.
- ❌ **After switching to pruned, do not recreate the validator without the pruned override** (`up` with the bundle file only). The node starts with archive flags on a pruned database and crash-loops. `restart` and `stop` are safe.
- ❌ Do not reuse the Devnet genesis, volume or enrollment material on Testnet.

---

## Useful Commands (Devnet Replica)

Run from `$HOME/flop-devnet-rpc`. Define the helpers once per shell:

```bash
cd "$HOME/flop-devnet-rpc"
dc() { docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml "$@"; }   # add -f flop-limits.override.yml on a shared host
rpc() {
  curl --fail --silent --show-error --max-time 15 "$1" \
    -H 'Content-Type: application/json' \
    --data "$(jq -cn --arg method "$2" --argjson params "$3" \
      '{jsonrpc:"2.0",id:1,method:$method,params:$params}')" | jq -er '.result'
}
```

### Status and logs

```bash
dc ps
dc logs -f --tail=100 rpc
docker stats --no-stream $(dc ps -q)
```

### Readiness (200 = ready, 503 = syncing or lagging)

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:9619/ready
```

### Finalized height (local and reference)

```bash
for u in http://127.0.0.1:9944/ https://rpc.devnet.flop.network/; do
  head=$(rpc "$u" chain_getFinalizedHead '[]')
  printf '%s %d\n' "$u" "$(rpc "$u" chain_getHeader "[\"$head\"]" | jq -er .number)"
done
```

### Peer ID and peer count

```bash
rpc http://127.0.0.1:9944/ system_localPeerId '[]'
rpc http://127.0.0.1:9944/ system_health '[]'
```

### Running image digest and restart count

```bash
docker inspect -f '{{.Config.Image}} restarts={{.RestartCount}}' "$(dc ps -q rpc)"
```

### Disk growth

```bash
sudo du -sh "$(docker volume inspect -f '{{.Mountpoint}}' flop-devnet-rpc-pool_rpc-data)"
df -h /
```

Run the `du` line once a day and note the value; the difference is your archive growth.

### Restart (keeps project, volume and peer ID)

```bash
dc restart rpc ready
```

---

## Rollback (Devnet Replica)

To remove the rehearsal completely:

```bash
cd "$HOME/flop-devnet-rpc"
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml down -v
```

> ⚠️ `down -v` **deletes the volume**: the database and `node_key.dat` are gone, and the peer ID in your receipt can never be reproduced. Your published evidence then no longer applies; tell FLOP in your issue. Use `dc stop` if you only want to pause.

Optional cleanup afterwards:

```bash
rm -rf "$HOME/flop-devnet-rpc"
docker rmi ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d
```

---

## Staying Updated

- Releases: [github.com/flop-labs/network/releases](https://github.com/flop-labs/network/releases) — Watch → Custom → Releases, or [releases.atom](https://github.com/flop-labs/network/releases.atom)
- Your application issue: click **Subscribe**
- Operator Hub: [docs.flop.network/operators](https://docs.flop.network/operators?network=testnet)
- Testnet status: [docs.flop.network/docs/network-testnet](https://docs.flop.network/docs/network-testnet)
- Explorer: [testnet.flopscan.io](https://testnet.flopscan.io)
- Project home: [flop.finance](https://flop.finance) · X: [@flop_labs](https://x.com/flop_labs)

---

## Legal Note

Running a FLOP node is operating network infrastructure — a technical service, not an investment. Test FLOP has no monetary value. Applying, syncing and labels do not guarantee a seat, funding or rewards. This guide is technical documentation only, not financial or legal advice.

---

## About the Author

This guide was prepared by **HazenNetworkSolutions**.
🌐 [hazennetworksolutions.com](https://hazennetworksolutions.com)
