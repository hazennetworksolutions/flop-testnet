<div align="center">

# ⚡ FLOP Network Testnet — Validator Preparation & Devnet RPC Replica Guide

**A complete guide to registering for the first FLOP Testnet validator seats and rehearsing on Devnet with a keyless RPC replica**
*Team registration, Docker setup, pinned file verification, snapshot start, sync and restart evidence, receipt submission — step by step.*

[![Ubuntu](https://img.shields.io/badge/Ubuntu-22.04+-E95420?style=flat-square&logo=ubuntu&logoColor=white)](https://ubuntu.com)
[![Docker](https://img.shields.io/badge/Docker%20Engine-28+-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docs.docker.com/engine/install/ubuntu/)
[![FLOP Testnet](https://img.shields.io/badge/FLOP-Testnet-111111?style=flat-square)](https://flop.finance/testnet/)
[![Chain ID](https://img.shields.io/badge/Chain%20ID-flop__testnet-blue?style=flat-square)](https://docs.flop.network/networks/testnet)
[![Devnet](https://img.shields.io/badge/Devnet-keyless%20RPC%20replica-6B7CFF?style=flat-square)](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[hazennetworksolutions.com](https://hazennetworksolutions.com)

</div>

---

> **Author:** HazenNetworkSolutions
> **Network:** FLOP Testnet (chain ID: `flop_testnet`) — rehearsal on FLOP Devnet (`flop_devnet_ts`)
> **Devnet guide:** official gist version `159431e6f06bb0f33d9a5a747cac906ba5861cef`, files pinned to `21adaa99c601003278d1682bf937696f21d31432`
> **Last Updated:** 25 November 2026

---

## 📚 Guides

| Type | Language | Link |
|------|----------|------|
| Validator Preparation & Devnet RPC Replica | 🇬🇧 English | [guide-en.md](guide-en.md) |
| Validator Preparation & Devnet RPC Replica | 🇹🇷 Türkçe | [guide-tr.md](guide-tr.md) |

---

## 📋 Overview

FLOP Network has three roles: miners serve inference and prove the work, validators produce blocks, verify work and store network data, and agents purchase compute. **FLOP Testnet went live on 24 November 2026** with six founding validators, and registration is open for the **first 50 Testnet validator seats**.

The signed Testnet joining kit is still pending. Until it is published, preparation means three things: register your team once, prepare a host, and rehearse on Devnet with a **keyless RPC replica** that proves sync, finalized-hash agreement and restart recovery with an unchanged peer ID. This repository walks through all three with the official commands, then shows how to build and submit the evidence receipt.

Registration, sync evidence and labels do not guarantee a seat, funding or rewards. Reward and airdrop rules are defined only on FLOP's official pages.

- Testnet: [flop.finance/testnet](https://flop.finance/testnet/)
- Airdrop: [flop.finance/airdrop](https://flop.finance/airdrop/)
- Validator prep kit: [docs.flop.network/testnet-validator-prep](https://docs.flop.network/testnet-validator-prep/)
- Testnet overview: [docs.flop.network/networks/testnet](https://docs.flop.network/networks/testnet)
- Devnet RPC replica guide (official): [gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3#run-a-flop-devnet-rpc-replica)
- Operator application: [flop-labs/network](https://github.com/flop-labs/network/issues/new?template=operator-application.yml) · [Intake process](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md)

---

## About the Author

This guide was prepared by **HazenNetworkSolutions**.
🌐 [hazennetworksolutions.com](https://hazennetworksolutions.com)
