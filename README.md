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
> **Testnet signing bundle:** `validator-public-testnet-0.5.0-testnet.4` (release `testnet/v0.1.0-early.1`)
> **Devnet guide:** official gist version `159431e6f06bb0f33d9a5a747cac906ba5861cef`, files pinned to `21adaa99c601003278d1682bf937696f21d31432`
> **Last Updated:** 19 December 2026

---

## 📚 Guides

| Type | Language | Link |
|------|----------|------|
| Devnet Rehearsal & Testnet Validator Join | 🇬🇧 English | [guide-en.md](guide-en.md) |
| Devnet Rehearsal & Testnet Validator Join | 🇹🇷 Türkçe | [guide-tr.md](guide-tr.md) |

---

## 📋 Overview

FLOP Network has three roles: miners serve inference and prove the work, validators produce blocks, verify work and store network data, and agents purchase compute. **FLOP Testnet went live on 24 November 2026** with six founding validators, and seats are admitted one at a time through the operator application.

The guide has two parts:

- **Steps 1–9: registration and Devnet rehearsal.** Register your team once and run a **keyless RPC replica** that proves sync, finalized-hash agreement and restart recovery with an unchanged peer ID, then submit the evidence receipt.
- **Steps 10–15: Testnet join.** Once your seat is confirmed: prepare the signing host, verify the signed bundle, run `flop validator join`, request sponsored stake (dry run first), check the public DA route, and verify promotion, block production and finality. Backups, reward basics, claiming inference fees and setting an on-chain name are covered at the end ([`flop-validator-tx.mjs`](flop-validator-tx.mjs)).

Registration, sync evidence and labels do not guarantee a seat, funding or rewards. Reward and airdrop rules are defined only on FLOP's official pages.

- Testnet: [flop.finance/testnet](https://flop.finance/testnet/)
- Airdrop: [flop.finance/airdrop](https://flop.finance/airdrop/)
- Validator prep kit: [docs.flop.network/testnet-validator-prep](https://docs.flop.network/testnet-validator-prep/)
- Testnet overview: [docs.flop.network/docs/network-testnet](https://docs.flop.network/docs/network-testnet)
- Signing bundle: [testnet/v0.1.0-early.1](https://github.com/flop-labs/network/releases/tag/testnet/v0.1.0-early.1)
- Explorer: [testnet.flopscan.io](https://testnet.flopscan.io)
- Devnet RPC replica guide (official): [gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3#run-a-flop-devnet-rpc-replica)
- Operator application: [flop-labs/network](https://github.com/flop-labs/network/issues/new?template=operator-application.yml) · [Intake process](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md)

---

## About the Author

This guide was prepared by **HazenNetworkSolutions**.
🌐 [hazennetworksolutions.com](https://hazennetworksolutions.com)
