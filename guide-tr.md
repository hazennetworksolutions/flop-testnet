<div align="center">

# ⚡ FLOP Network Testnet — Validator Rehberi: Devnet Provası & Testnet Katılımı

**Takım kaydı ve anahtarsız (keyless) Devnet provasından aktif bir FLOP Testnet validator'ına**
*Kayıt, anahtarsız RPC replica, imzalı paket doğrulaması, `flop validator join`, sponsorlu fonlama, DA yolu kontrolü, promotion ve yedekleme — adım adım.*

[![Ubuntu](https://img.shields.io/badge/Ubuntu-22.04+-E95420?style=flat-square&logo=ubuntu&logoColor=white)](https://ubuntu.com)
[![Docker](https://img.shields.io/badge/Docker%20Engine-28+-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docs.docker.com/engine/install/ubuntu/)
[![FLOP Testnet](https://img.shields.io/badge/FLOP-Testnet-111111?style=flat-square)](https://flop.finance/testnet/)
[![Chain ID](https://img.shields.io/badge/Chain%20ID-flop__testnet-blue?style=flat-square)](https://docs.flop.network/docs/network-testnet)
[![Devnet](https://img.shields.io/badge/Devnet-keyless%20RPC%20replica-6B7CFF?style=flat-square)](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[hazennetworksolutions.com](https://hazennetworksolutions.com)

</div>

---

> **Hazırlayan:** HazenNetworkSolutions
> **Ağ:** FLOP Testnet (chain ID: `flop_testnet`) — prova FLOP Devnet (`flop_devnet_ts`) üzerinde
> **Devnet rehberi:** resmi gist `sv/7c8b93f3868bc15e3b6eabe0578057e3`, gist sürümü `159431e6f06bb0f33d9a5a747cac906ba5861cef`, kurulum dosyaları `21adaa99c601003278d1682bf937696f21d31432` revizyonuna pinli
> **Testnet imzalama paketi:** `validator-public-testnet-0.5.0-testnet.4` (sürüm `testnet/v0.1.0-early.1`), node imajı `node-testnet:v0.1.577`
> **Node imajı (Devnet):** `ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d`
> **Son Güncelleme:** 19 Aralık 2026

---

## İçindekiler

- [Genel Bakış](#genel-bakış)
- [Başlamadan Önce](#başlamadan-önce)
- [Donanım Gereksinimleri](#donanım-gereksinimleri)
- [Portlar](#portlar)
- [Ağ Bilgileri](#ağ-bilgileri)
- [Adım 1 — Takım Kaydı](#adım-1--takım-kaydı)
- [Adım 2 — Docker ve Araçların Kurulumu](#adım-2--docker-ve-araçların-kurulumu)
- [Adım 3 — Pinli Dosyaları İndirme ve Doğrulama](#adım-3--pinli-dosyaları-i̇ndirme-ve-doğrulama)
- [Adım 4 — rpc-pool.env Ayarı](#adım-4--rpc-poolenv-ayarı)
- [Adım 5 — Node'u Başlatma](#adım-5--nodeu-başlatma)
- [Adım 6 — FLOP Snapshot'ı ile Başlatma (İsteğe Bağlı)](#adım-6--flop-snapshotı-ile-başlatma-i̇steğe-bağlı)
- [Adım 7 — Senkron ve Restart Kanıtı](#adım-7--senkron-ve-restart-kanıtı)
- [Adım 8 — Kanıtları Toplama](#adım-8--kanıtları-toplama)
- [Adım 9 — Receipt'i Gönderme](#adım-9--receipti-gönderme)
- [Adım 10 — İmzalama Sunucusunu Hazırlama](#adım-10--i̇mzalama-sunucusunu-hazırlama)
- [Adım 11 — Paketi İndirme ve Doğrulama](#adım-11--paketi-i̇ndirme-ve-doğrulama)
- [Adım 12 — Join'i Çalıştırma](#adım-12--joini-çalıştırma)
- [Adım 13 — Sponsorlu Fonlama İsteği](#adım-13--sponsorlu-fonlama-i̇steği)
- [Adım 14 — DA Yolunu Kontrol Etme](#adım-14--da-yolunu-kontrol-etme)
- [Adım 15 — Promotion ve Doğrulama](#adım-15--promotion-ve-doğrulama)
- [Archive Validator'ı Pruned'a Çevirme](#archive-validatorı-pruneda-çevirme)
- [Validator'ı Yedekleme](#validatorı-yedekleme)
- [Ödüller ve Stake](#ödüller-ve-stake)
- [Inference Ücretini Çekme ve Zincire Ad Yazma](#inference-ücretini-çekme-ve-zincire-ad-yazma)
- [Paylaşımlı Sunucuda Çalıştırma (İsteğe Bağlı)](#paylaşımlı-sunucuda-çalıştırma-i̇steğe-bağlı)
- [Yapılmaması Gerekenler](#yapılmaması-gerekenler)
- [Kullanışlı Komutlar (Devnet Replica)](#kullanışlı-komutlar-devnet-replica)
- [Geri Alma (Devnet Replica)](#geri-alma-devnet-replica)
- [Güncel Kalmak](#güncel-kalmak)
- [Yasal Not](#yasal-not)
- [Hazırlayan](#hazırlayan)

---

## Genel Bakış

FLOP Network üç rollü bir ağdır: **miner**'lar çıkarım (inference) işi yapar ve bunu kanıtlar, **validator**'lar blok üretir, işi doğrular ve ağ verisini saklar, **agent**'lar hesaplama satın alır. Yerel token FLOP'tur (18 ondalık).

**FLOP Testnet 24 Kasım 2026'da** altı kurucu validator ile açıldı. Açılış fazı puansızdır, test FLOP'un parasal değeri yoktur ve ağ yeniden başlatılabilir ya da sıfırlanabilir. Koltuklar operatör başvurusu üzerinden tek tek kabul edilir. **İmzalı Testnet paketi yayında**: koltuğu onaylanan takım `flop validator join` ile katılır, sponsorlu stake ister ve FLOP hesabı aktif sete terfi ettirir.

Bu rehber iki bölümdür. **Adım 1–9** kaydı ve **anahtarsız Devnet provasını** anlatır. **Adım 10–15** ise sunucu hazırlığından blok üreten aktif bir validator'a kadar Testnet katılımını anlatır.

Prova, anahtarsız bir Devnet RPC replica'dır: canlı Devnet'i public P2P üzerinden senkronlayan, validator anahtarı, stake, Tailscale veya enrollment token'ı olmayan bir full node. Node blok imzalama sorumluluğu almadan önce ağ erişimini, senkronu ve restart sonrası toparlanmayı kanıtlar.

Ödüller, airdrop kuralları ve puanlı faz yalnızca FLOP'un resmi sayfalarında tanımlıdır. Oradan okuyun; bu rehber koltuk veya ödül vaat etmez:

- Testnet: [flop.finance/testnet](https://flop.finance/testnet/)
- Airdrop: [flop.finance/airdrop](https://flop.finance/airdrop/)
- Validator hazırlık kiti: [docs.flop.network/testnet-validator-prep](https://docs.flop.network/testnet-validator-prep/)
- Testnet genel bakış: [docs.flop.network/docs/network-testnet](https://docs.flop.network/docs/network-testnet)
- Validator SSS: [docs.flop.network/docs/validator-faq](https://docs.flop.network/docs/validator-faq)
- Operator Hub: [docs.flop.network/operators](https://docs.flop.network/operators?network=testnet)
- Devnet RPC replica rehberi (resmi gist): [gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3](https://gist.github.com/sv/7c8b93f3868bc15e3b6eabe0578057e3#run-a-flop-devnet-rpc-replica)
- Operatör başvuru süreci: [github.com/flop-labs/network](https://github.com/flop-labs/network) · [OPERATOR-INTAKE.md](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md)
- Kurulum soruları: [ask.flop.finance](https://ask.flop.finance)

---

## Başlamadan Önce

> ⚠️ **Önce bunu okuyun.**
>
> - Kayıt yalnızca ilgi beyanıdır. Koltuk ataması, sponsorluk ve aktivasyon ayrı adımlardır.
> - [OPERATOR-INTAKE.md](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md)'ye göre Testnet başvurusu, Testnet sürümü ve kabul süreci duyurulana kadar yalnızca ilgi kaydıdır ve **Devnet kanıtı bir Testnet node'unu kalifiye etmez**.
> - Elle anahtar üretmeyin. Testnet'te hesabı ve session key'leri, koltuğunuz onaylandıktan sonra join imzalama sunucusunda kendisi üretir.
> - Devnet node'unu **anahtarsız** tutun. O bir provadır, hiçbir zaman imza atmaz.
> - Resmi kaynaklar bağlayıcıdır. Adım 3, 5, 6 ve 7'deki tüm komutlar resmi Devnet gist'inden (yukarıdaki sürüm) birebir alınmıştır; Adım 10–15 imzalama paketindeki `JOIN.md`'yi takip eder. Biri değişirse resmi kaynak geçerlidir.

**Kabuk ipucu.** Bazı resmi bloklar `set -euo pipefail` ile başlar. Etkileşimli kabukta bu ayar açık kalır: sonradan hata veren herhangi bir komut (örneğin readiness henüz 503 dönerken `curl --fail`) kabuğunuzu veya SSH oturumunuzu kapatır. Bu blokları bir alt kabukta çalıştırın: `bash` yazın, bloğu yapıştırın, bitince `exit` yazın. Tek kabukta çalışması gereken Adım 7 için `tmux` kullanın; SSH bağlantısı koparsa oturum kaybolmaz.

---

## Donanım Gereksinimleri

### Devnet provası (anahtarsız RPC replica)

Resmi Devnet gist'indeki pilot referansı. Gist bunu gözlenen bir başlangıç noktası olarak tanımlar; garantili arşiv kapasitesi veya validator donanım şartı değildir. GPU veya TEE gerekmez.

| Bileşen | Pilot referansı |
|---|---|
| İşletim Sistemi | Linux x86-64 (ayrılmış sunucu veya izole VM) |
| CPU | 4 vCPU |
| RAM | 16 GiB |
| Disk | 300 GB SSD (arşiv sürekli büyür; boş alanı izleyin, dolmadan büyütün) |
| Ağ | Sabit public IPv4, gelen TCP 30333 |
| Yazılım | Docker Engine + Compose v2, Bash, curl, jq, sha256sum (snapshot için zstd) |

### Testnet validator (üretim boyutlandırma referansı)

| Bileşen | docs.flop.network (hazırlık kiti) | flop.finance/testnet (geçici) |
|---|---|---|
| CPU | 3.4 GHz veya üzeri 8 fiziksel çekirdek | 8+ çekirdek |
| RAM | 32 GB ECC (64 GB önerilir) | 64 GB |
| Disk | 4 TB kurumsal NVMe | 4 TB NVMe (en az 2 TB) |
| Ağ | 1 Gbps simetrik | 1 Gbps yedekli |
| Yazılım | Linux amd64, Node.js 24+, Docker Engine 28+, Docker Compose, flock | — |

> 💡 FLOP, gerçekte sahip olduğunuz kapasiteyi yazmanızı istiyor. Tek bir ayrılmış Linux sunucuyla başlayın. Testnet verisini Devnet'ten ayrı tutun.

---

## Portlar

| Port | Devnet anahtarsız replica | Testnet validator (hazırlık kitine göre) | Erişim |
|---|---|---|---|
| 30333/TCP | P2P | P2P | **Public** (prova için tek public port) |
| 9944/TCP | RPC | Node RPC | Yalnızca `127.0.0.1` |
| 9619/TCP | Readiness sidecar | — | Yalnızca `127.0.0.1` |
| 9615/TCP | Prometheus metrikleri | Metrikler | Yalnızca `127.0.0.1` |
| 7001/TCP | Gerekmez | Filtreli DA (yalnızca shard ve blob yolları) | **Public** (Testnet) |
| 7000/TCP | Gerekmez | Ham DA | Özel |

**Sabit bir public IPv4** gerekir. Gelen TCP 30333'ü açıp sunucu arabirimine yönlendirin; bootnode'a ve keşfedilen peer'lara giden P2P trafiğine izin verin.

---

## Ağ Bilgileri

### Devnet (prova)

| Tür | Değer |
|---|---|
| Chain spec | `https://explorer.devnet.flop.network/validator-downloads/flop_devnet_ts-99c172c095340ace.raw.json` |
| Chain spec SHA-256 | `3b213c38e7678285bc38fbdfded5dbe3d6acbd16e836b14aaaeef2f6ae1cd16e` |
| Genesis | `0x99c172c095340ace980631f9123544c6bebd4839f3437e463533422d8be2d631` |
| Referans RPC | `https://rpc.devnet.flop.network/` |
| Snapshot'lar | `https://snapshots.flop.network/devnet-ts/archive/` |
| Bootnode | `/ip4/139.180.223.117/tcp/30333/p2p/12D3KooWACzHKN2YkLtSwjTYXYtMHcVNWnJhG3hRdUkqa5DzBu9X` |
| Explorer | [explorer.devnet.flop.network](https://explorer.devnet.flop.network) |

### Testnet

| Tür | Değer |
|---|---|
| Chain ID | `flop_testnet` |
| WebSocket RPC | `wss://testnet.flop.network/` |
| Genesis | `0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800` |
| Mühürlü raw spec SHA-256 | `485ecb44635609ab261ea3002c3c9fdc7a5dab38caf28a86f654cadf443893be` (`flop_testnet-918abd58fb16306b.raw.json`) |
| Bootnode'lar | `/dns4/boot-eu-1.testnet.flop.network/tcp/30333/p2p/12D3KooWDAiKaoMzEWHJBaRuGcgfdZCv4YH8MeH893p5rvXbPCmy`<br>`/dns4/boot-sg-1.testnet.flop.network/tcp/30333/p2p/12D3KooWDjyav9hUeEmcYwr1XZ3AG8XtohQQDegW2cBYWsz6HSSR` |
| İmzalama paketi | [`validator-public-testnet-0.5.0-testnet.4.tar.gz`](https://github.com/flop-labs/network/releases/tag/testnet/v0.1.0-early.1) |
| Explorer | [testnet.flopscan.io](https://testnet.flopscan.io) |
| Sürümler | [github.com/flop-labs/network/releases](https://github.com/flop-labs/network/releases) |

---

## Adım 1 — Takım Kaydı

Form: **[Validator / RPC operator application](https://github.com/flop-labs/network/issues/new?template=operator-application.yml)**

- Takım başına, ağ başına tek başvuru. Takımınız zaten kayıtlıysa yenisini açmak yerine **o issue'yu güncelleyin**. Issue numarası public başvuru kimliğinizdir.
- İlk 50 Testnet koltuğu için hazırlık kiti şunu söyler: **testnet** ve **validator candidate** seçin. Sunucu hazır olmadan kayıt olabilir, kanıtı sonra ekleyebilirsiniz.
- Devnet gist'indeki form bağlantısı `devnet`'i önceden seçer. Bir Devnet başvurunuz da varsa ikisini **Existing application or introduction** alanında birbirine bağlayın. Devnet ve Testnet receipt'lerini açıkça ayrı tutun.
- Issue **herkese açıktır**. Seed, private key, `account.json`, `.env`, keystore, enrollment token, kimlik bilgisi veya TLS private key asla koymayın. SSH erişimi istenmez.

### Alan alan örnek

Form İngilizcedir; değerleri İngilizce yazın.

**Issue title** (form `operator: ` ön ekini kendisi koyar)
```
operator: <your-team-name> — testnet validator candidate
```

**Team ID** — tüm node'larınızda ve receipt'lerinizde kullanacağınız sabit, herkese açık takım veya operatör adı.
```
<your-team-id>
```

**Network** — `testnet`

**Requested role** — `validator candidate`, `RPC contributor` ya da `validator candidate and RPC contributor`

**Existing application or introduction** — önceki issue'nuz, `network#10` yorumunuz ya da diğer ağdaki başvurunuzun bağlantısı. İlk başvuruysa boş bırakın.

**Planned capacity and host** — form, takım başına tek anahtarsız node ile başlamayı ister.
```
Requested validator seats / existing FLOP seats: 1 / 0
RPC nodes offered (active / standby): 0 / 0
Provider / region: <provider>, <ASN>, <country / city>
CPU / RAM / SSD capacity / OS: <CPU model> (<cores> cores / <threads> threads), <RAM> GB <ECC|non-ECC>, <disk model and layout>, <usable TB>, <OS and version>, amd64, <bandwidth>
Public host label or P2P address (if prepared): /ip4/<YOUR_PUBLIC_IPV4>/tcp/30333/p2p/<your-peer-id>
```

**Preparation stage** — gerçekte bulunduğunuz aşamayı seçin:

| Seçenek | Ne zaman |
|---|---|
| `planning a host` | Henüz sunucu yok |
| `syncing a keyless node` | Adım 5–6 sürüyor |
| `synced; restart evidence pending` | Readiness 200, Adım 7 yapılmadı |
| `sync and restart evidence ready` | Adım 8 receipt'i tamam |
| `already invited to the administrator-assisted validator flow` | Yalnızca FLOP sizi zaten davet ettiyse |

**Sync and restart evidence** — Adım 8'den sonra doldurun (receipt şablonu orada). Yalnızca tam hash'ler ve herkese açık değerler.

**Optional RPC pool contribution** — ayrı bir RPC origin planlamıyorsanız boş bırakın. Pool kabulü ayrıdır ve FLOP'un verdiği mTLS ile çalışır.

**Questions or blockers** — takip için bu thread'i kullanın. İletişim bilgileri, sunucu çalışma sayfası ve ayrıntılı kanıt için burada özel koordinasyon kanalı isteyin. Kişisel olay iletişim bilgilerini yazmayın.

**Before submitting** — üç kutuyu da yalnızca gerçekten kontrol ettikten sonra işaretleyin: takımınız ve ağınız için mevcut başvuru yok; yalnızca herkese açık bilgi var; başvurunun, senkronun ve RPC katılımının aktivasyon, fon, ödül veya Testnet koltuğu vermediğini anlıyorsunuz.

> 💡 Hazırlık kiti ayrıca özel bir [sunucu başına çalışma sayfası (CSV)](https://docs.flop.network/testnet-validator-prep/host-worksheet.csv) sunar; planlanan her Testnet node'u bir satır. Doldurduğunuz kopyayı **gizli** tutun, herkese açık issue'ya asla eklemeyin.

---

## Adım 2 — Docker ve Araçların Kurulumu

Docker Engine'i Docker'ın **resmi apt deposundan** kurun: [docs.docker.com/engine/install/ubuntu](https://docs.docker.com/engine/install/ubuntu/). Uzaktaki bir betiği doğrudan kabuğa aktarmayın (`curl | sh`); `snap` veya `docker.io` kullanmayın.

Aşağıdaki komutlar yazım tarihinde o sayfayla aynıdır. Fark varsa Docker'ın sayfasını izleyin.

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

Resmi adımların kullandığı araçlar (`sha256sum` coreutils ile gelir):

```bash
sudo apt install -y jq zstd tmux
```

Doğrulama:

```bash
docker --version
docker compose version
systemctl is-active docker
```

---

## Adım 3 — Pinli Dosyaları İndirme ve Doğrulama

Resmi blok (gist §1). **Yeni bir dizin ve yeni bir volume** kullanın. Daha önce bir validator hazırladıysanız onun paketini, hesaplarını, verisini ve portlarını ayrı tutun. Hesap dosyalarını bu anahtarsız projeye kopyalamayın.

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

Her satır `OK` yazmalı. Herhangi bir kontrol başarısız olursa durun: dosyaları düzenlemeyin, devam etmeyin.

Şablon node imajını `ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d`, public bootnode'u `/ip4/139.180.223.117/tcp/30333/p2p/12D3KooWACzHKN2YkLtSwjTYXYtMHcVNWnJhG3hRdUkqa5DzBu9X` olarak pinler. Bu pinler anahtarsız senkron alıştırması içindir, imzalama sürümü değildir.

> ⚠️ `docker-compose.rpc.yml` dosyasını asla düzenlemeyin: SHA-256 değeri kanıtınızın parçasıdır. Sunucuya özel değişiklikleri ayrı bir override dosyasına koyun (bkz. [Paylaşımlı Sunucuda Çalıştırma](#paylaşımlı-sunucuda-çalıştırma-i̇steğe-bağlı)).

---

## Adım 4 — rpc-pool.env Ayarı

`rpc-pool.env` dosyasını açın ve iki değeri girin:

- `HOST_IP` — sunucunun **yerel** IPv4 arabirim adresi.
- `PUBLIC_ADDR` — `/ip4/YOUR_PUBLIC_IPV4/tcp/30333`.

AWS'de veya NAT arkasındaki sunucularda bu iki adres farklıdır.

```bash
cd "$HOME/flop-devnet-rpc"
ip -4 -brief addr show     # find the interface address for HOST_IP
nano rpc-pool.env
```

```ini
HOST_IP=<HOST_INTERFACE_IPV4>
PUBLIC_ADDR=/ip4/<YOUR_PUBLIC_IPV4>/tcp/30333
```

Bunları geldiği gibi bırakın:

```ini
RPC_BIND_IP=127.0.0.1
PROMETHEUS_BIND_IP=127.0.0.1
```

Değiştirdiklerinizi kontrol edin. Yalnızca `HOST_IP` ve `PUBLIC_ADDR` görünmeli:

```bash
diff rpc-pool.env.example rpc-pool.env
```

9944, 9619 ve 9615 portlarını dışarı açmayın. Bu anahtarsız rol için DA portu gerekmez. Şablon `COMPOSE_PROJECT_NAME=flop-devnet-rpc-pool` ayarlar; bu yüzden volume adı `flop-devnet-rpc-pool_rpc-data` olur.

---

## Adım 5 — Node'u Başlatma

Resmi komutlar (gist §1):

```bash
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml config --quiet
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml up -d
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml logs --tail=80 rpc
curl --fail http://127.0.0.1:9619/ready
```

İlk senkron sırasında readiness **HTTP 503** döner. Yetişmesini ve finality'nin ilerlemesini bekleyin. Konteynerin çalışıyor olması veya peer sayısı tek başına başarı değildir.

> ⚠️ Her restart'ta aynı Compose projesini ve aynı volume'ü kullanın. Saklamak istediğiniz veride asla `down -v` çalıştırmayın.

Genesis'ten senkron yaklaşık 3 saat sürer. Daha hızlı başlamak için Adım 6 ile devam edin.

---

## Adım 6 — FLOP Snapshot'ı ile Başlatma (İsteğe Bağlı)

FLOP her gün bir **archive** veritabanı snapshot'ı yayınlar ve 7 gün saklar. `latest.json` genesis hash'ini, finalize bloğu, node imajını ve her parçanın boyutunu ve SHA-256'sını listeler. Parçalar 4 GiB'lık dosyalara bölünmüş tek bir `tar | zstd` akışıdır. İndirme **ve** açılmış veritabanı için **ikisine birden** yer ayırın.

Önce güncel boyuta bakın:

```bash
curl -fsS https://snapshots.flop.network/devnet-ts/archive/latest.json | jq '{name, genesis_hash, finalized_at_least, total_bytes, parts: (.parts | length)}'
```

> 💡 Checksum'lar yalnızca indirdiğinizin FLOP'un yayınladığıyla aynı olduğunu kanıtlar. Node'unuz blokları ancak snapshot yüksekliğinden itibaren doğrular; Adım 7 yine de finalize hash'lerinizi FLOP'un referansıyla karşılaştırır. Bunu yalnızca archive node için kullanın (`STATE_PRUNING=archive`).

Volume ve node key oluşsun diye node'u bir kez başlatın (Adım 5), sonra resmi bloğu çalıştırın. Blok, snapshot'ın `genesis_hash` değerini `test` ile karşılaştırır, her parçanın bayt boyutunu ve SHA-256'sını kontrol eder, en sonda `test -d unpack/full` çalıştırır:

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

Ardından node durdurulmuşken veritabanını değiştirin. `/data/node_key.dat` içindeki node key ve `network/` dizini yerinde kalır, bu yüzden **peer ID değişmez**:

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

Node snapshot'tan sonraki blokları içe alır ve dakikalar içinde zincirin ucuna yetişir. **Readiness 200 döndükten sonra** `seed/` ve `$db/full.from-genesis` silinir (aynı kabukta, `$db` hâlâ tanımlıyken):

```bash
curl --fail http://127.0.0.1:9619/ready && rm -rf "$HOME/flop-devnet-rpc/seed" && sudo rm -rf "${db:?}/full.from-genesis"
```

Node snapshot ile açılmazsa durdurun, `full.from-genesis`'i geri taşıyın ve genesis'ten senkronlayın.

> 💡 `latest.json` şablondaki pinli imajdan farklı bir `node_image` etiketi gösterebilir. Resmi rehber bunların eşleşmesini şart koşmaz; pinli imajı çalıştırın.

---

## Adım 7 — Senkron ve Restart Kanıtı

Readiness başarılı olduktan sonra bu **salt okunur** kontrolleri çalıştırın. Hem yerel node hem FLOP referansı beklenen genesis'i döndürmelidir. Hash, iki finalize yüksekliğinden düşük olanda karşılaştırılır. Herhangi bir RPC hatası veya hash uyuşmazlığı kontrolü başarısız kılar.

Önce bir `tmux` oturumu ve alt kabuk açın: bu adımın tamamı **tek** kabukta çalışmalıdır.

```bash
tmux new -s flop-evidence
cd "$HOME/flop-devnet-rpc"
bash
```

Resmi blok (gist §2): gözlem 1, 60 saniye bekleme, gözlem 2, ardından aynı proje ve volume ile restart:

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

Restart'tan sonra readiness'in dönmesini ve node'un yetişmesini bekleyin. Basit bir bekleme döngüsü (yardımcı komut, gist'in parçası değil):

```bash
until curl -fsS --max-time 5 http://127.0.0.1:9619/ready >/dev/null 2>&1; do sleep 10; done; date -u +%FT%TZ
```

Sonra **aynı kabukta** resmi kapanış bloğu:

```bash
observe
test "$(rpc "$LOCAL" system_localPeerId '[]')" = "$peer_before"
```

Üç `UTC=... peer=...` satırını da saklayın. Şartlar: artan yerel ve ortak finalize yükseklikleri, eşleşen hash'ler ve restart sonrası **değişmemiş Peer ID**. Finality durmuşsa, bir hash farklıysa veya readiness false kalıyorsa kalifikasyonu durdurun ve gizli olmayan hatayı başvurunuza ekleyin. Senkronu düzeltmek için veritabanını silmeyin veya tekrar tekrar hesap kaydetmeyin.

> 💡 Paylaşımlı sunucu override'ını kullanıyorsanız restart satırındaki dosya listesi yerine `dc` sarmalayıcınızı kullanın (bkz. [Paylaşımlı Sunucuda Çalıştırma](#paylaşımlı-sunucuda-çalıştırma-i̇steğe-bağlı)); böylece iki Compose dosyası da kullanılır.

---

## Adım 8 — Kanıtları Toplama

Hâlâ aynı kabukta (Adım 7'deki `rpc`, `LOCAL` ve `FLOP` tanımları gerekiyor).

**Beş tam blok hash'i**, yerel ve referans aynı. Gözlemlerinizdeki üç ortak yüksekliği ve iki finalize yüksekliği daha kullanın:

```bash
for h in <H1> <H2> <H3> <H4> <H5>; do
  l=$(rpc "$LOCAL" chain_getBlockHash "[$h]"); r=$(rpc "$FLOP" chain_getBlockHash "[$h]")
  [ "$l" = "$r" ] && echo "#$h $l" || echo "#$h MISMATCH local=$l reference=$r"
done; date -u +%FT%TZ
```

**Çalışan imaj digest'i** (yalnızca yapılandırılan referans değil, çalışan konteynerden):

```bash
cid=$(docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml ps -q rpc)
docker inspect -f '{{.Config.Image}}' "$cid"
docker image inspect -f '{{join .RepoDigests "\n"}}' "$(docker inspect -f '{{.Image}}' "$cid")"
```

İki çıktıda da `sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d` geçmeli.

**Chain spec SHA-256 ve peer ID:**

```bash
sha256sum chain.raw.json
rpc "$LOCAL" system_localPeerId '[]'
```

**Aynı Compose projesi ve volume, restart sayısı:**

```bash
docker inspect -f '{{.Name}} created={{.Created}} restarts={{.RestartCount}}' "$cid"
docker volume inspect -f '{{.Name}} created={{.CreatedAt}} project={{index .Labels "com.docker.compose.project"}}' flop-devnet-rpc-pool_rpc-data
```

**Bu sunucuda Tailscale yok:**

```bash
command -v tailscale || echo "no tailscale binary"
systemctl is-active tailscaled 2>/dev/null || true
ip link show tailscale0 2>/dev/null || echo "no tailscale0 interface"
```

**Erişim** — sunucuda yalnızca 30333 public adreste dinlemeli:

```bash
sudo ss -ltnp | grep -E ':(30333|9944|9615|9619)\b'
```

**Başka bir makineden** (node'un kendisinden değil):

```bash
nc -vz -w5 <YOUR_PUBLIC_IPV4> 30333   # must succeed
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9944    # must fail
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9619    # must fail
nc -vz -w5 <YOUR_PUBLIC_IPV4> 9615    # must fail
```

### Receipt şablonu

Başvuru İngilizce olduğu için şablon İngilizcedir. Her `<...>` alanını doldurup **Sync and restart evidence** alanına yapıştırın. Yalnızca herkese açık değerler: peer ID, multiaddress, hash'ler ve digest'ler herkese açık kimliktir, sır değildir.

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

## Adım 9 — Receipt'i Gönderme

1. **Issue gövdesini düzenleyin:** **Preparation stage** alanını `sync and restart evidence ready` yapın ve receipt'i **Sync and restart evidence** alanına yapıştırın.
2. **Aynı receipt'i yorum olarak da yazın.** GitHub, issue gövdesi düzenlendiğinde kimseye bildirim göndermez; bu yüzden kanıt bir yorumla da gelmelidir. Kısa bir başlıkla başlayın, örneğin:
   ```
   **Devnet receipt — keyless sync and restart evidence (<your-team-id>, host 1 of 1)**
   ```
3. **Yaklaşık 24 saat sonra** kısa bir takip yorumu atın (iyi uygulama; form şartı değildir):
   ```text
   24h follow-up (<your-team-id>): node running keyless, restarts=<RestartCount>, peers=<n>, Peer ID unchanged (<your-peer-id>)
   Fresh observation: UTC=<>, readiness=200, local_finalized=<>, reference_finalized=<>, common_height=<>, hash=<full hash> (local = reference)
   Archive growth over 24h: <GiB>; free disk: <GiB>
   ```
4. **Node'u çalışır ve anahtarsız tutun.** Aynı Compose projesi, aynı volume, aynı peer ID, olabildiğince az restart. FLOP; sunucu, peer, ağ veya sürüm değişikliğinden sonra kalifikasyonu yeniden kontrol eder. Bunlardan biri değişirse yeni bir receipt yazın.

### Etiketler ne anlama gelir

Form `type:application`, `intake:operator`, `status:intake` ve `area:node` etiketlerini otomatik ekler. Maintainer'lar sonra ağ (`net:devnet` / `net:testnet`) ve rol (`role:validator` / `role:rpc`) etiketlerini ekler. Kanıt etiketlerini **yalnızca FLOP operasyon ekibi, bağımsız doğrulamadan sonra** ekler:

| Etiket | Anlamı (OPERATOR-INTAKE.md'ye göre) |
|---|---|
| `status:intake` | Kaydedildi, inceleme veya cohort bekliyor. Operatör başvuruları beklerken stale diye kapatılmaz. |
| `status:needs-info` | Maintainer belirli eksik bilgi istedi. Thread'de yanıtlayın. |
| `intake:sync-qualified` | Onaylı ağ/artifact kimliği, erişilebilir P2P, ilerleyen finality ile eşleşen finalize hash'ler, aynı volume ile restart ve değişmeyen peer kimliği. |
| `intake:rpc-active` | Ayrı anahtarsız RPC origin'i pool için kalifiye oldu (mTLS, arşiv, WebSocket, kapasite). |
| `intake:validator-active` | Açık imzalama daveti, onaylı sürüm ve DA rotaları, finalize kayıt ve aktif authority üyeliği. |

> ⚠️ **`intake:sync-qualified` bir koltuk değildir.** OPERATOR-INTAKE.md'ye göre hiçbir etiket bir hesabı terfi ettirmez, sponsorluk kapasitesini aşmaz, DA onarımını kanıtlamaz, koltuk veya ödül garanti etmez. Başvuranlar etiketleri kendileri ekleyemez.

---

## Adım 10 — İmzalama Sunucusunu Hazırlama

Adım 10–15, FLOP takımınız için Testnet koltuğunu başvuru issue'nuzda onayladıktan sonra uygulanır. İmzalama paketindeki `JOIN.md`'yi takip eder; `JOIN.md` değişirse o geçerlidir.

**Gereksinimler** (`JOIN.md`'ye göre): ayrılmış bir Linux amd64 sunucu, **Node.js 24+**, Compose'lu **Docker Engine 28+**, `flock` (util-linux) ve `jq`. Docker, hesap dosyaları ve join servisi için aynı işletim sistemi kullanıcısını kullanın.

**Önce anahtarsız node'u durdurun.** Join, aynı sunucu portlarında yeni bir volume ile kendi node'unu başlatır. 30333'te asla iki süreç birlikte çalışmamalı:

```bash
# Hazırlık kitindeki Testnet observer
docker rm -f flop-testnet-observer
# Adım 4–7'deki Devnet replica, bu sunucuda çalışıyorsa
cd "$HOME/flop-devnet-rpc" && docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml down
```

Eski volume'leri şimdilik silmeyin. Observer volume'ünü (`docker volume rm flop-testnet-data`) ancak join senkron olduktan sonra kaldırın.

**Node.js 24.** Dağıtımınızdaki Node eskiyse resmi sürümü kendi dizinine kurup doğrulayın:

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

**FLOP CLI.** `JOIN.md`'de gösterildiği gibi sürümlü bir dizine kurun. `JOIN.md` `0.10.4`'ü pinliyor; npm'de daha yeni sürümler de var. Join'iniz için `JOIN.md`'nin ya da FLOP ekibinin belirttiği sürümü kullanın:

```bash
validator_cli_prefix="$HOME/.local/share/flop-cli/0.10.4"
npm install --prefix "$validator_cli_prefix" @flop-labs/cli@0.10.4
export PATH="$validator_cli_prefix/node_modules/.bin:$PATH"
flop --version
```

> ⚠️ Join servisi Node, CLI ve paket dizininin mutlak yollarıyla yazılır. Validator çalışırken bunları taşımayın, silmeyin.

**Kullanıcı servisleri.** `--background` bir systemd kullanıcı servisi kurar; bunun için linger gerekir:

```bash
loginctl enable-linger "$(id -un)"
```

`systemctl --user` bus'a bağlanamıyorsa (SSH üzerinden `root` ile sık görülür) o kabukta `export XDG_RUNTIME_DIR=/run/user/$(id -u)` ayarlayın.

**Portlar.** Public: TCP 30333 (P2P) ve TCP 7001 (filtreli DA). Özel: 9944 (RPC), 9615 (metrikler), 7000 (ham DA). İmzalama Compose dosyası RPC ve metrikleri `127.0.0.1`'e bağlar, ham DA'yı yayınlamaz.

---

## Adım 11 — Paketi İndirme ve Doğrulama

Güncel imzalama paketi: **`validator-public-testnet-0.5.0-testnet.4`**, sürüm [`testnet/v0.1.0-early.1`](https://github.com/flop-labs/network/releases/tag/testnet/v0.1.0-early.1).

```bash
REL=https://github.com/flop-labs/network/releases/download/testnet/v0.1.0-early.1
B=validator-public-testnet-0.5.0-testnet.4.tar.gz
mkdir -p "$HOME/flop-dl" && cd "$HOME/flop-dl"
curl -fsSLO "$REL/$B"
curl -fsSLO "$REL/$B.sha256"
sha256sum -c "$B.sha256"
```

Beklenen: `validator-public-testnet-0.5.0-testnet.4.tar.gz: OK` (SHA-256 `6e93400aee3e2f4dde5a72033b813f56e0a11bb56b7792b69b480ffda4931cf3`).

Yalnızca sizin yazabildiğiniz bir dizine açın, sonra içindeki dosyaları doğrulayın:

```bash
install -d -m 700 "$HOME/flop"
tar -xzf "$HOME/flop-dl/$B" -C "$HOME/flop"
cd "$HOME/flop/validator-public-testnet"
sha256sum -c SHA256SUMS
```

Dokuz dosyanın hepsi `OK` vermeli. `chain.raw.json`, [Ağ Bilgileri](#ağ-bilgileri)'ndeki mühürlü spec ile aynı olmalı (`485ecb44…893be`).

Her validator için tek bir paket dizini tutun. Üzerine daha yeni bir paket açmayın, `.env`'sini düzenlemeyin, join'i başka bir dizinden yeniden çalıştırmayın.

---

## Adım 12 — Join'i Çalıştırma

```bash
cd "$HOME/flop/validator-public-testnet"
umask 077
flop validator join \
  --network testnet \
  --bundle "$HOME/flop/validator-public-testnet" \
  --public-ip PUBLIC_IPV4_ADRESINIZ \
  --application flop-labs/network#ISSUE_NUMARANIZ \
  --background 2>&1 | tee "$HOME/flop/join-$(date -u +%Y%m%dT%H%M%SZ).log"
```

Komut hesabı (`account.json`) yerelde oluşturur, node'u başlatır, **servis adını** ve **public bir receipt** basar. Bu receipt'i başvuru issue'nuza bir kez ekleyin; sır içermez.

Servis ardından genesis'ten senkron olur, fonlamayı bekler, session key'leri üretir, kaydeder ve `ready_for_promotion`'da durur. Durumu `.join-status.json`'dan takip edin; kullanıcı journal'ı kalıcı olmayabilir:

```bash
cd "$HOME/flop/validator-public-testnet"
jq '{phase, failedStep, errorClass, updatedAt}' .join-status.json
systemctl --user status SERVIS_ADI --no-pager
```

| Faz | Anlamı |
|---|---|
| `prepared` | Node başladı; senkron oluyor, genesis ve finality kontrol ediliyor |
| `awaiting_funding` | Senkron tamam. Stake ve ücret fonlaması bekleniyor (Adım 13) |
| `registering` / `awaiting_finalization` | Session key'ler üretildi, sahip imzalı çağrılar gönderildi ve finalize olması bekleniyor |
| `ready_for_promotion` | Kayıt finalize oldu. Servis başarıyla çıkar; node ve DA çalışmaya devam eder |
| `retry_pending` | Geçici hata. `failedStep` ve `errorClass` nerede olduğunu söyler; servis kendisi yeniden dener |
| `blocked` | FLOP operasyonu gerekir. Zorla sıfırlama seçeneği yok; issue'nuzdan ekiple iletişime geçin |

Yeni bir veritabanı genesis'ten senkron olduğu için `prepared` bir süre sürebilir. "Hızlandırmak" için servisi yeniden başlatmayın, journal'ı silmeyin.

**Ekibin isteyebileceği değerler.** Küçük bir RPC yardımcısı tanımlayın (RPC portunu Docker atar ve konteyner yeniden oluşturulunca değişir):

```bash
cd "$HOME/flop/validator-public-testnet"
export COMPOSE_FILE=docker-compose.validator-join.yml
export COMPOSE_PROJECT_NAME="$(sed -n 's/^COMPOSE_PROJECT_NAME="\(.*\)"$/\1/p' .env)"
rpc="http://$(docker compose --env-file .env port validator 9944)"
call() { curl -s -H 'content-type: application/json' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\",\"params\":${2:-[]}}" "$rpc" | jq -c .result; }

jq -r .address .join-status.json   # validator SS58 adresi
call system_localPeerId            # P2P peer ID
call system_version                # node sürümü, ör. "1.1.0-4dd8afa11b2"
```

---

## Adım 13 — Sponsorlu Fonlama İsteği

Testnet koltukları ağ tarafından fonlanır. İsteği **yalnızca FLOP onayı issue'nuzda verdikten sonra** ve **faz `awaiting_funding` iken** gönderin.

> ⛔ **Hesabı kendiniz fonlamayın veya kaydetmeyin.** `JOIN.md`'ye göre kendi fonladığınız bir kayıt, o hesabın sponsorlu yolunu kalıcı olarak kapatır.

İstek, paketteki `sponsor-request.mjs` ile sunucuda imzalanır ve public CLI imajından gönderilir. Seed sunucudan çıkmaz; yalnızca adres, zaman damgası ve imza gönderilir.

**1. CLI imajını çekip digest'ini sabitleyin**, böylece deneme ve gerçek istek aynı imajla çalışır:

```bash
cd "$HOME/flop/validator-public-testnet"
sha256sum -c SHA256SUMS
docker pull ghcr.io/flop-labs/flop-core/cli:stable
CLI_IMAGE=$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/flop-labs/flop-core/cli:stable)
echo "$CLI_IMAGE"
```

**2. Deneme (dry run).** İmzalı isteği basar, hiçbir şey göndermez. `--network none` ek bir güvencedir; denemenin ağa ihtiyacı yoktur:

```bash
docker run --rm --network none \
  -e FLOP_NETWORK=testnet -e SPONSOR_ROLE=validator -e DRY_RUN=1 \
  -v "$PWD/account.json:/work/account.json:ro" \
  -v "$PWD/sponsor-request.mjs:/app/sponsor-request.mjs:ro" \
  --entrypoint node "$CLI_IMAGE" \
  /app/sponsor-request.mjs https://faucet.flop.network /work/account.json
```

Satırın `DRY_RUN: would POST https://faucet.flop.network/sponsor/validator` ile başladığını ve `address`'in validator adresiniz olduğunu kontrol edin.

**3. Bir kez gönderin.** Aynı komutu `--network none` ve `-e DRY_RUN=1` olmadan çalıştırın:

```bash
docker run --rm \
  -e FLOP_NETWORK=testnet -e SPONSOR_ROLE=validator \
  -v "$PWD/account.json:/work/account.json:ro" \
  -v "$PWD/sponsor-request.mjs:/app/sponsor-request.mjs:ro" \
  --entrypoint node "$CLI_IMAGE" \
  /app/sponsor-request.mjs https://faucet.flop.network /work/account.json
```

Başarılı yanıt `<adres> 200 {...}` biçimindedir: `"success": true` ve ikisi de `"state": "settled"` olan iki kalem, `stake` ve `ops`. Stake kalemi geçerli asgari stake'i (yazıldığı tarihte 1.200.000 FLOP) ve bir payı karşılar; ops kalemi işlem ücretleri için küçük bir bakiyedir.

İstek reddedilirse (403, 409, 422, 429 veya 503) hiçbir şey kaydedilmemiştir. **Tekrar denemeyin.** Çıktıyı issue'nuzda FLOP'a iletin.

Fon finalize olunca join kendiliğinden devam eder. Genellikle birkaç dakika içinde faz `registering` ve `awaiting_finalization` üzerinden `ready_for_promotion`'a geçer, servis `inactive (dead)` ve `Result=success` gösterir, `da-validator` ve `da-ingress` konteynerleri başlar. Servisin inactive görünmesi beklenen durumdur.

---

## Adım 14 — DA Yolunu Kontrol Etme

Promotion'dan önce FLOP, zincirdeki DA duyurusunun kayıtlı IP ve portunuzla eşleştiğini ve 7001'in dışarıdan yanıt verdiğini kontrol eder. Siz de **başka bir makineden** kontrol edin:

```bash
H=PUBLIC_IPV4_ADRESINIZ
nc -zv -w5 "$H" 7001                                              # bağlanmalı
curl -s -o /dev/null -w '%{http_code}\n' "http://$H:7001/health"  # 404 beklenir
for p in 7000 9944 9615; do nc -zv -w5 "$H" "$p"; done            # hepsi başarısız olmalı
```

Public 7001, yalnızca `/shard/0x…` ve `/blob/0x…/(manifest|chunks)` yollarını açan bir nginx girişidir. `/health` dahil geri kalan her şey 404 döner; yani 404 almak, iç API kapalıyken yolun erişilebilir olduğunu gösterir. Tam test resmi [DA route runbook](https://github.com/flop-labs/flop-core/blob/main/docs/runbooks/devnet-da-ingress.md#direct-public-da-routes)'unda.

> ⚠️ Docker'ın yayınladığı portlar `ufw` gibi sunucu güvenlik duvarlarını atlar. Her zaman dışarıdan test edin.

---

## Adım 15 — Promotion ve Doğrulama

Promotion'ı FLOP bir session değişiminde yapar. Sizden işlem veya anahtar yüklemesi gerekmez. `ready_for_promotion` aktif imzalamanın kanıtı değildir; hesap terfi edince doğrulayın. Önce Adım 12'deki RPC yardımcısını tanımlayın.

**Explorer'da aktif.** `https://testnet.flopscan.io/validators/<SS58 adresiniz>` sayfasını açın. Bir sırayla birlikte **Active Validator** görünmeli.

**Blok üretimi.** Node, önerdiği her bloğu loglar:

```bash
docker compose --env-file .env logs --since 2h validator | grep 'Pre-sealed block for proposal at' | tail -3
```

Her satırda bir yükseklik `N` ve bir hash vardır. `chain_getBlockHash` aynı hash'i döndürüyorsa blok kanonik zincirdedir:

```bash
call chain_getBlockHash '[N]'
```

Aktif sette N validator varsa kabaca her N blokta bir öneri beklenir.

**Sağlıklı ve finalize ediyor:**

```bash
call chain_getBlockHash '[0]'   # "0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800"
call system_health              # peers 0'dan büyük, isSyncing false
call chain_getFinalizedHead; sleep 30; call chain_getFinalizedHead   # hash değişir
docker compose --env-file .env ps   # validator, da-validator, da-ingress hepsi Up
```

**Bilinen uyarı.** `da-validator` `list_blob_commitments failed … Response is too big` loglayabilir (node RPC'nin 15 MiB yanıt sınırı). Yazıldığı tarihte bu ağ genelinde görülüyor, [flop-labs/network#2399](https://github.com/flop-labs/network/issues/2399)'da takip ediliyor ve blok üretimini ya da finality'yi etkilemiyor. Paketi olduğu gibi bırakın ve issue'yu takip edin.

**Node imajı yükseltmeleri.** `.4` ile yapılan yeni bir join zaten güncel node imajını çalıştırır. Sonraki imajlar için aynı paket dizininde `JOIN.md`'nin "Upgrade the node image" bölümünü izleyin; bunun için asla yeni join çalıştırmayın.

---

## Archive Validator'ı Pruned'a Çevirme

Validator paketi node'u **archive** olarak başlatır. Testnet'te archive veritabanı hızlı büyür: bizim validator'da günde ~65–71 GiB büyüdü (11–12 Ara 2026). FLOP'un kendi önerisi, blok üreten validator'ların **pruned** (`--state-pruning 1000 --blocks-pruning 1000`), `--pool-type single-state`, trie cache ve `--db-cache 2048` ile çalışması. Bkz. [Migrating an existing archive validator to pruned](https://docs.flop.network/docs/upgrade).

Substrate, mevcut bir archive veritabanını `--state-pruning 1000` ile açmayı reddeder. Bu yüzden pruned bir veritabanı gerekir. **Resmi günlük pruned snapshot'ı** kullanın. Genesis'ten pruned senkron Testnet'te çok yavaştır (warp sync kapalı).

> ⚠️ Bu bölüm, Hazen Network Solutions'ın kendi validator'ını 14–15 Ara 2026'da resmi yükseltme sayfasını izleyerek nasıl çevirdiğini anlatır. Paketteki `docker-compose.validator-join.yml`, `STATE_PRUNING: archive` ve `BLOCKS_PRUNING: archive` değerlerini sabit yazar, bu yüzden `.env` bunları değiştiremez. Paketin **dışında** ayrı bir override dosyası kullanıyoruz; böylece paket dosyaları ve `SHA256SUMS` olduğu gibi kalır. Validator'ları tek tek çevirin ve **aynı anahtarlarla asla iki süreç çalıştırmayın.**

### 1. Override'ı hazırlama

Paketteki entrypoint `--pool-type` geçiriyor mu, kontrol edin:

```bash
cd "$HOME/flop/validator-public-testnet"
grep -n POOL_TYPE node-entrypoint.sh || echo "no POOL_TYPE support"
```

`no POOL_TYPE support` yazarsa (bizim `0.5.0-testnet.4` paketimizde yoktu), paketin dışında bir kopya oluşturun ve son `exec` satırından önce üç satır ekleyin. `TRIE_CACHE_SIZE` ve `DB_CACHE` orijinal entrypoint'te zaten var:

```bash
mkdir -p "$HOME/flop-pruned" && chmod 700 "$HOME/flop-pruned"
awk '/^exec gosu /{print "if [ -n \"${POOL_TYPE:-}\" ]; then"; print "  set -- \"$@\" --pool-type \"$POOL_TYPE\""; print "fi"} {print}' \
  node-entrypoint.sh > "$HOME/flop-pruned/node-entrypoint.sh"
sh -n "$HOME/flop-pruned/node-entrypoint.sh"
diff node-entrypoint.sh "$HOME/flop-pruned/node-entrypoint.sh"   # yalnız 3 yeni satır
```

Override dosyasını oluşturun. Entrypoint'in bağlandığı hedef, paketteki Compose dosyasının kullandığı yoldur (`/usr/local/bin/devnet-node-entrypoint.sh`). Entrypoint'iniz `POOL_TYPE`'ı zaten destekliyorsa `volumes:` bloğunun tamamını silin:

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

Bundan sonra validator'a ait her Compose komutunda paket dosyasını **ve** override'ı birlikte kullanın:

```bash
cd "$HOME/flop/validator-public-testnet"
export COMPOSE_PROJECT_NAME="$(sed -n 's/^COMPOSE_PROJECT_NAME="\(.*\)"$/\1/p' .env)"
export COMPOSE_FILE="docker-compose.validator-join.yml:$HOME/flop-pruned/pruned.override.yml"
docker compose --env-file .env config validator | grep -E 'PRUNING|POOL_TYPE|DB_CACHE|TRIE_CACHE|devnet-node-entrypoint'
```

> ⚠️ Yalnız yukarıdaki süzülmüş `grep` çıktısını kullanın. `config` çıktısının tamamı sır içerebilir; hiçbir yere yapıştırmayın.

### 2. Snapshot'ı indirme ve doğrulama (validator çalışmaya devam eder)

15 Ara 2026 snapshot'ında sıkıştırılmış parçalar ~22 GB, açılmış veritabanı ~28 GiB'tı. İkisine de yer ayırın; eski veritabanı da siz silene kadar yer kaplar. Snapshot'ı Docker volume'üyle **aynı dosya sisteminde** açın; böylece 3. adımdaki değişim kopyalama değil hızlı bir `mv` olur (`df "$HOME" /var/lib/docker` aynı cihazı göstermeli).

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

Snapshot'ın sizin zincirinize ait olduğunu kontrol edin (Adım 12'deki RPC yardımcısı):

```bash
cd "$HOME/flop/validator-public-testnet"
rpc="http://$(docker compose --env-file .env port validator 9944)"
call() { curl -s -H 'content-type: application/json' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\",\"params\":${2:-[]}}" "$rpc" | jq -c .result; }
test "$(call chain_getBlockHash '[0]' | tr -d '"')" = "$(jq -er .genesis_hash "$HOME/flop/pruned-seed/latest.json")" && echo "genesis OK"
```

### 3. Veritabanını değiştirme (kesinti başlar)

**Yalnız** validator'ı durdurun. `da-validator`, `da-ingress`, `.env`, `account.json`, `node_key.dat`, keystore ve DA volume'ü olduğu gibi kalsın. Bizdeki kesinti yaklaşık bir dakika sürdü.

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

> 💡 Node imajını `.env`'i düzenlemek yerine `FLOP_NODE_IMAGE` dışa aktararak yükselttiyseniz, `up`'tan önce aynı değeri yeniden dışa aktarın. Aksi halde `up`, `.env`'deki eski imaja geri döner.

### 4. Doğrulama

Konteyner yeniden oluşturulunca RPC portu değişir; önce `rpc`'yi yeniden ayarlayın:

```bash
rpc="http://$(docker compose --env-file .env port validator 9944)"
docker compose --env-file .env logs --tail=60 validator | grep -E 'Database|Role|Imported|Syncing|Idle'
docker exec "$(docker compose --env-file .env ps -q validator)" sh -c 'tr "\0" " " < /proc/1/cmdline; echo' |
  grep -o -E -- '--(state|blocks)-pruning [^ ]+|--pool-type [^ ]+'
call system_health
call chain_getFinalizedHead
```

Şunları görmelisiniz: `Database: RocksDb at /data/chains/flop_testnet/db/full`, `Role: AUTHORITY`, pruning bayrakları `1000`, `--pool-type single-state` ve ilerlemeye devam eden bir finalized head. Son olarak validator'ın tam bir oturum boyunca blok ürettiğini kontrol edin (loglarda `Pre-sealed block`, `completed rmc`).

### 5. Yetişme yavaşlarsa (bize ne yardımcı oldu)

Bunlar resmi talimat değil, kendi gözlemlerimiz:

- Snapshot'tan sonra node binlerce bloğu hızla içe aktardı. Sonra tek bir `tokio-rt-worker` thread'i %100 CPU'dayken ~0,2 blok/sn'ye düşebildi.
- `docker compose --env-file .env restart validator` her seferinde 5–10 dakikalık yeni bir hızlı faz verdi. Bir dizi kısa restart'la ~23.000 blokluk farkı 5.000'in altına indirdik, kalanını node kendisi kapattı. `restart` konteyneri yeniden oluşturmaz, override geçerli kalır.
- DA işçisinin `list_blob_commitments` çağrıları "Response is too big" hatasıyla düşüyor ([flop-labs/network#2399](https://github.com/flop-labs/network/issues/2399)). Geride bitmemiş `state_getKeys` çağrıları kalıyor ve bunlar node CPU'sunu yemeye devam ediyor. `da-validator`'ı durdurup validator'ı yeniden başlatmak bunları temizledi. Node tepeye ulaşınca `da-validator`'ı yeniden başlattık.
- FLOP, bunun için `--rpc-max-response-size` değerinin **yükseltilmemesini** istedi (#2399).

### 6. Temizlik veya geri dönüş

Validator pruned veritabanında tam bir oturum boyunca blok ürettikten sonra eski veritabanını ve indirilen dosyaları silin (3. adımdaki kabukta, `$db` hâlâ tanımlıyken):

```bash
sudo rm -rf "${db:?}/full.archive-backup" && rm -rf "$HOME/flop/pruned-seed"
```

Geri dönüşü **yalnız pruned node hiç imza atmadıysa** yapın: validator'ı durdurun, `full.archive-backup`'ı yeniden `full` yapın, `unset COMPOSE_FILE` çalıştırıp validator'ı yalnız paket dosyasıyla yeniden oluşturun. Pruned veritabanında imza attıktan sonra eskisini geri yüklemeyin (eski bir imzalama veritabanı geri yüklenmez, bkz. Yapılmaması Gerekenler).

---

## Validator'ı Yedekleme

`JOIN.md`: *"Back up `account.json`, `.env`, `.join-request.json`, `.validator-join.json`, the node keystore and both persistent volumes privately."*

| Ne | Nerede | Neden |
|---|---|---|
| `account.json` | paket dizini | Hesap seed'i. Kaybolursa hesap ve stake'i gider |
| `.env`, `.validator-join.json`, `.join-request.json` | paket dizini | Join yapılandırması ve işlem journal'ı |
| Keystore (BABE, `audi`, `alp0` session key'leri) | `<proje>_validator-data` volume'ü, `chains/flop_testnet/keystore/` | İmzalama anahtarları |
| `node_key.dat` | `<proje>_validator-data` volume'ü, kök | P2P kimliği (peer ID) |
| DA verisi | `<proje>_da-data` volume'ü | DA durumu, küçük |

`chains/flop_testnet/db/`'yi yedeklemeyin: büyüktür ve ağdan yeniden senkron olur; `JOIN.md` de validator aktif olduktan sonra eski bir imzalama veritabanının geri yüklenmemesi gerektiğini söyler.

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

Arşivi şifreli, çevrimdışı bir depolamaya taşıyın, sonra sunucudan silin. **Validator çalışırken bu anahtarlarla asla ikinci bir node başlatmayın:** aynı session key'in iki sunucuda olması çift imzadır.

---

## Ödüller ve Stake

- **Delegasyon yok.** [Validator SSS](https://docs.flop.network/docs/validator-faq)'ye göre validator'lara veya miner'lara delegasyonlu stake yoktur; koltuk başına 1.200.000 FLOP bond yalnızca self-stake'tir.
- **Validator payı.** Aktif set, blok ödülünün %10'unu koltuklar arasında eşit paylaşır; buna inference ücretlerinin %15'i eklenir. Daha yüksek stake payı artırmaz. Onaylanmış kural blok ödülü payının yarısını kilitler; yazıldığı tarihte runtime tamamını likit ödüyor.
- **Nereye yatar.** Blok ödülü payı validator hesabına toplu olarak gelir. Yeni bir validator'da ilk ödemeden önce explorer'daki *24h Rewards* alanı 0 görünebilir. Inference ücreti payı kendiliğinden gelmez, çekilmesi gerekir (sonraki bölüm).
- **Hesaba dokunmayın.** Sponsorlu bir validator hesabına fon eklemenin veya ödülleri taşımanın güvenli olduğu belgelenmemiştir. Inference ücretini çekme ve ad yazma (sonraki bölüm) dışında bu hesaptan herhangi bir işlem yapmadan önce FLOP'a sorun.
- Test FLOP'un parasal değeri yoktur. Airdrop kuralları [flop.finance/airdrop](https://flop.finance/airdrop/)'ta.

---

## Inference Ücretini Çekme ve Zincire Ad Yazma

İkisi de validator hesabının kendisinin imzaladığı birer işlem. Node'a, `.env`'ye ve volume'lere dokunmaz, restart gerektirmez.

- **Inference ücreti kendiliğinden gelmez.** Inference ücretlerinin validator payı aktif koltuk başına bir havuzda birikir ve validator hesabı `validators.claim_inference_fees(validator, None)` işlemini gönderene kadar hesaba geçmez. Çekilmeyen pay düşmez, çekmek sonraki birikimi azaltmaz. `@flop-labs/cli`'de bunun komutu yok (0.10.8 – 0.12.3 kontrol edildi); aşağıdaki betik resmi CLI imajındaki `@polkadot/api`'yi kullanır. 18 Aralık 2026'ya kadar Testnet'te validator hesaplarının imzaladığı 400'ü aşkın claim işlemi var.
- **Zincire ad.** `identity.set_identity` hesaba görünen bir ad yazar. 2,017 FLOP + bayt başına 0,001 FLOP depozito kilitlenir, `identity.clear_identity` ile geri gelir. 19 Aralık 2026 itibarıyla Hotspot explorer bu adı göstermiyor.
- **Ücretler** (19 Aralık 2026): claim yaklaşık 0,56 FLOP, ad yazma 0,26 FLOP.

[`flop-validator-tx.mjs`](flop-validator-tx.mjs) betiği digest'e sabitlenmiş CLI imajında çalışır, `account.json` salt okunur bağlanır. İmzalamadan önce genesis hash'ini ve seed'den türetilen adresin `account.json`'daki `ss58Address` ile aynı olduğunu kontrol eder. Seed yalnızca bellekte kalır, hiçbir yere yazılmaz ya da gönderilmez.

```bash
cd "$HOME/flop/validator-public-testnet"
curl -fsSLO https://raw.githubusercontent.com/hazennetworksolutions/flop-testnet/main/flop-validator-tx.mjs
echo "59fba01980851529d7c3b4da8f0c0f6b0e6026920ab0a086c1a47f0c348234d1  flop-validator-tx.mjs" | sha256sum -c
IMG=ghcr.io/flop-labs/flop-core/cli@sha256:0fc95ddf448743c3c83230b80ecc1fc110984e1d32e3f57ed73a17d6e2bdc8e5
docker pull "$IMG"
```

**Inference ücretini çekme.** Önce dry run: imzalar ama göndermez; adresi, bekleyen tutarı ve ücreti yazar.

```bash
docker run --rm -i -e ACTION=claim -e MODE=dry \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

Adres ve tutar doğruysa `MODE=send` ile bir kez gönderin. Finalize olana kadar bekler, işlem hash'ini ve event'leri yazar. Hata verirse tekrar çalıştırmadan önce explorer'a bakın.

```bash
docker run --rm -i -e ACTION=claim -e MODE=send \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

**Zincire ad yazma.** Aynı komutlar, `ACTION=identity` ve kendi adınızla. Önce `MODE=dry`, sonra `MODE=send`:

```bash
docker run --rm -i -e ACTION=identity -e NAME=SizinAdiniz -e MODE=dry \
  -v "$PWD/account.json:/work/account.json:ro" \
  --entrypoint node "$IMG" --input-type=module - < flop-validator-tx.mjs
```

`account.json` olmadan yalnızca bakmak için: `-e MODE=read -e VAL=<SS58 adresiniz>` ekleyin, `-v` satırını çıkarın.

**Doğrulama.** Claim sonrası serbest bakiye, çekilen tutar eksi ücret kadar artar. Ad yazdıktan sonra polkadot.js Apps'te (Developer → Chain state) `identity.identityOf(<adres>)` adınızı gösterir.

---

## Paylaşımlı Sunucuda Çalıştırma (İsteğe Bağlı)

Resmi öneri ayrılmış bir sunucu veya izole bir VM'dir. Replica başka servislerle aynı makineyi paylaşmak zorundaysa:

- `docker-compose.rpc.yml` dosyasını asla düzenlemeyin. Sınırları aynı dizinde **ayrı bir override dosyasına** yazın.
- Kendi dizininizi, kendi Compose projenizi ve volume'ünüzü kullanın. Başka bir projenin verisini kullanmayın.
- Public arabirimde (`HOST_IP`) yalnızca TCP 30333 yayınlanır; RPC 9944, readiness 9619 ve metrikler 9615 `127.0.0.1`'de kalır.
- Disk payı bırakın: arşiv her gün büyür ve snapshot ile başlatmak indirme ile açılmış veritabanına aynı anda yer ister.

`flop-limits.override.yml` (değerler resmi 4 vCPU / 16 GiB pilot referansına göredir; sunucunuza göre ayarlayın):

```yaml
services:
  rpc:
    cpus: 4
    mem_limit: 16g
    memswap_limit: 16g
```

Her Compose komutunda **iki dosyayı da** kullanın. Paylaşımlı sunucuda Adım 5–8'deki her `docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml` ifadesini aşağıdaki sarmalayıcıyla değiştirin; resmi snapshot değiştirme bloğundaki (Adım 6) `dc()` satırı ve Adım 7'deki restart da buna dahildir:

```bash
cd "$HOME/flop-devnet-rpc"
dc() { docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml -f flop-limits.override.yml "$@"; }
dc config --quiet
dc up -d
docker inspect -f 'cpus={{.HostConfig.NanoCpus}} mem={{.HostConfig.Memory}}' "$(dc ps -q rpc)"
```

> ⚠️ `up -d` yalnızca temel dosyayla çalıştırılırsa konteyner sınırlar **olmadan** yeniden oluşturulur.
>
> ⚠️ Docker'ın yayınladığı portlar `ufw` gibi sunucu güvenlik duvarlarını atlar. Güvenlik duvarı kurallarına güvenmek yerine erişimi sunucunun dışından kontrol edin (Adım 8). Bkz. Docker'ın [packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/) sayfası.

---

## Yapılmaması Gerekenler

- ❌ **Testnet validator hesabını kendiniz fonlamayın veya kaydetmeyin.** Kendi fonladığınız bir kayıt sponsorlu yolu kalıcı olarak kapatır (Adım 13).
- ❌ **Çalışan bir validator'ın imzalama anahtarlarını çalışan başka bir sunucuya kopyalamayın**; validator aktif olduktan sonra eski bir imzalama veritabanını geri yüklemeyin.
- ❌ Session key veya hesabı elle üretmeyin. Anahtarsız replica'nın hiçbirine ihtiyacı yoktur, Testnet join'i de bunları imzalama sunucusunda kendisi üretir.
- ❌ **`node_key.dat` dosyasını kopyalamayın, paylaşmayın, izinlerini gevşetmeyin.** Volume içinde `/data/node_key.dat` yolundadır ve peer ID'nizi belirler. Başka makinelere yedeklemeyin, herkesin okuyabileceği hale getirmeyin.
- ❌ **Issue'ya sır koymayın:** seed, private key, `account.json`, `.env`, `.validator-join.json`, keystore, enrollment token, kimlik bilgisi, TLS private key, ham yapılandırma veya ayıklanmamış log yok.
- ❌ **Anahtarsız sunucuda Tailscale kullanmayın.** Public yol, TCP 30333 üzerinden düz P2P'dir.
- ❌ **Aynı 30333 portunda iki süreç çalıştırmayın** (örneğin aynı sunucuda anahtarsız replica ve sonraki validator paketi). Yenisini başlatmadan önce eski servisi tamamen durdurun.
- ❌ RPC Compose projesinde kestirme olarak `join` çalıştırmayın veya `NODE_ROLE=validator` ayarlamayın.
- ❌ Senkronu "düzeltmek" için `down -v` çalıştırmayın, veritabanını veya join journal'ını silmeyin, join'i yeniden çalıştırmayın. Duran bir join aynı komut ve aynı girdilerle devam eder.
- ❌ **Pruned'a geçtikten sonra validator'ı pruned override'ı olmadan yeniden oluşturmayın** (yalnız paket dosyasıyla `up`). Node pruned veritabanında archive bayraklarıyla açılır ve crash-loop'a girer. `restart` ve `stop` güvenlidir.
- ❌ Devnet genesis'ini, volume'ünü veya enrollment materyalini Testnet'te yeniden kullanmayın.

---

## Kullanışlı Komutlar (Devnet Replica)

`$HOME/flop-devnet-rpc` içinden çalıştırın. Yardımcıları her kabukta bir kez tanımlayın:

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

### Durum ve loglar

```bash
dc ps
dc logs -f --tail=100 rpc
docker stats --no-stream $(dc ps -q)
```

### Readiness (200 = hazır, 503 = senkronda veya geride)

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:9619/ready
```

### Finalize yükseklik (yerel ve referans)

```bash
for u in http://127.0.0.1:9944/ https://rpc.devnet.flop.network/; do
  head=$(rpc "$u" chain_getFinalizedHead '[]')
  printf '%s %d\n' "$u" "$(rpc "$u" chain_getHeader "[\"$head\"]" | jq -er .number)"
done
```

### Peer ID ve peer sayısı

```bash
rpc http://127.0.0.1:9944/ system_localPeerId '[]'
rpc http://127.0.0.1:9944/ system_health '[]'
```

### Çalışan imaj digest'i ve restart sayısı

```bash
docker inspect -f '{{.Config.Image}} restarts={{.RestartCount}}' "$(dc ps -q rpc)"
```

### Disk büyümesi

```bash
sudo du -sh "$(docker volume inspect -f '{{.Mountpoint}}' flop-devnet-rpc-pool_rpc-data)"
df -h /
```

`du` satırını günde bir kez çalıştırıp değeri not edin; fark arşiv büyümenizdir.

### Restart (proje, volume ve peer ID korunur)

```bash
dc restart rpc ready
```

---

## Geri Alma (Devnet Replica)

Provayı tamamen kaldırmak için:

```bash
cd "$HOME/flop-devnet-rpc"
docker compose --env-file rpc-pool.env -f docker-compose.rpc.yml down -v
```

> ⚠️ `down -v` **volume'ü siler**: veritabanı ve `node_key.dat` gider, receipt'inizdeki peer ID bir daha üretilemez. Yayınladığınız kanıt artık geçerli olmaz; bunu issue'nuzda FLOP'a bildirin. Yalnızca duraklatmak istiyorsanız `dc stop` kullanın.

İsteğe bağlı temizlik:

```bash
rm -rf "$HOME/flop-devnet-rpc"
docker rmi ghcr.io/flop-labs/flop-core/node-devnet@sha256:84498fd73db2464eb13088ab34d369ddf7cddd22a45c810d140c9ff8ec16c91d
```

---

## Güncel Kalmak

- Sürümler: [github.com/flop-labs/network/releases](https://github.com/flop-labs/network/releases) — Watch → Custom → Releases veya [releases.atom](https://github.com/flop-labs/network/releases.atom)
- Başvuru issue'nuz: **Subscribe**'a tıklayın
- Operator Hub: [docs.flop.network/operators](https://docs.flop.network/operators?network=testnet)
- Testnet durumu: [docs.flop.network/docs/network-testnet](https://docs.flop.network/docs/network-testnet)
- Explorer: [testnet.flopscan.io](https://testnet.flopscan.io)
- Proje sitesi: [flop.finance](https://flop.finance) · X: [@flop_labs](https://x.com/flop_labs)

---

## Yasal Not

FLOP node'u çalıştırmak ağ altyapısı işletmektir — bir yatırım değil, teknik bir hizmettir. Test FLOP'un parasal değeri yoktur. Başvuru, senkron ve etiketler koltuk, fon veya ödül garanti etmez. Bu rehber sadece teknik dokümantasyondur, finansal veya yasal tavsiye değildir.

---

## Hazırlayan

Bu rehber **HazenNetworkSolutions** tarafından hazırlanmıştır.
🌐 [hazennetworksolutions.com](https://hazennetworksolutions.com)
