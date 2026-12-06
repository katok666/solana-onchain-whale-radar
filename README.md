<div align="center">

# ⚡ DarkTape — White-Label Solana On-Chain Whale Radar

### Launch Your Own Branded Solana Signal & VIP Subscription Business in 5 Minutes — on `$0/mo` Cloudflare Workers Free Tier

[![Cloudflare Workers](https://img.shields.io/badge/Hosting-Cloudflare%20Free%20Tier%20%240%2Fmo-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://darktape.one)
[![Solana Mainnet](https://img.shields.io/badge/Network-Solana%20Mainnet-00FFA3?style=for-the-badge&logo=solana&logoColor=black)](https://darktape.one)
[![Security](https://img.shields.io/badge/Security-100%25%20Read--Only-00C8FF?style=for-the-badge)](https://darktape.one)
[![Checkout](https://img.shields.io/badge/Checkout-SOL%20%7C%20USDC%20%7C%20TG%20Stars%20(0%25%20Fees)-F59E0B?style=for-the-badge)](https://darktape.one/checkout?plan=whitelabel)

[**🌐 Live Web Terminal & Licensing**](https://darktape.one) &nbsp;•&nbsp; [**📡 Free 15m Live Signal Demo**](https://t.me/DarkTapeLive) &nbsp;•&nbsp; [**🤖 Bot & Live Pre-Sale Support**](https://t.me/DarkTapeBot) &nbsp;•&nbsp; [**𝕏 @DarkTapeSol**](https://x.com/DarkTapeSol) &nbsp;•&nbsp; [**👾 Discord**](https://discord.gg/Ex6vNjegtQ)

</div>

---

<!-- DRAG & DROP SCREENSHOTS HERE (e.g. darktape.one hero, /admin dashboard, 24h recap card) -->

## 💼 Why Alpha Group Owners & Devs Choose DarkTape

Stop paying **$4,000–$8,000** to dev agencies, paying **$199/mo** for SaaS wallet trackers that leak your private watchlists, or losing **20–30%** to subscription middlemen.

**DarkTape** is a complete, unminified **single-file Cloudflare Workers engine** that runs on **$0/month infrastructure** (Cloudflare Free Tier + Workers KV + Helius Free RPC) and settles payments **directly to your Phantom wallet with 0% fees**.

| Comparison | Custom Dev Agency | SaaS Trackers (Cielo, etc.) | **DarkTape White-Label** |
| :--- | :---: | :---: | :---: |
| **Upfront / Yearly Cost** | `$4,000 – $8,000` | `$2,388 / year` (`$199/mo`) | **`$490` one-time (forever)** |
| **Monthly Server / VPS Cost** | `$150+ / mo` | Locked behind paid plans | **`$0 / mo`** (Cloudflare Free Tier) |
| **Payment Fees / Royalties** | Custom integration | N/A (no checkout) | **`0%` fees** (direct to Phantom + TG Stars) |
| **Watchlist Privacy** | Private | Shared on 3rd-party servers | **100% Private** (your Cloudflare KV) |
| **Deployment Time** | 3–6 weeks | Instant (rented) | **5 minutes in browser** (zero CLI) |

> **Payback Math:** Just **10 VIP members at `$49`** (or **25 members at `$20`**) pays back your entire commercial license forever. Everything after that is **100% profit**.

---

## ⚙️ System Architecture (100% Serverless, `$0/mo`)

```text
┌──────────────────────────────┐     ┌────────────────────────────────────────┐
│   Solana Mainnet Telemetry   │     │   Your Single-File Cloudflare Worker   │
├──────────────────────────────┤     ├────────────────────────────────────────┤
│ • Helius Enhanced Webhooks   │────▶│ • WSOL + PumpSwap / Axiom / Jup Parser │
│   (230 Curated Kolscan KOLs) │     │ • Fresh CEX Tracer (Binance/OKX/CB)    │
│ • DexScreener Momentum Feed  │────▶│ • RugCheck + Anti-Bump + Anti-Glitch   │
│ • RugCheck Contract Audits   │────▶│ • 24h Peak Tracker & Proof Engine      │
└──────────────────────────────┘     └───────────────────┬────────────────────┘
                                                         │
       ┌─────────────────────────┬───────────────────────┼────────────────────────┐
       ▼                         ▼                       ▼                        ▼
┌──────────────┐       ┌──────────────────┐    ┌──────────────────┐     ┌──────────────────┐
│ Private VIP  │       │ Free Growth Tape │    │ Built-In Billing │     │ Growth & APIs    │
│ (<1s Latency)│       │ (15m TG / 30m DC)│    │ (0% Fees, No KYC)│     │                  │
├──────────────┤       ├──────────────────┤    ├──────────────────┤     ├──────────────────┤
│ • 40 VIP-Only│       │ • Verifiable     │    │ • Solana Pay QR  │     │ • /api/v1/agent  │
│   KOL Whales │       │   DexScreener    │    │   (SOL/USDC/USDT)│     │   JSON Feed      │
│ • Instant    │       │   timestamps     │    │ • Telegram Stars │     │ • 24h Recap PNG  │
│   Fresh CEX  │       │ • Auto 24h Recap │    │ • Auto 1-Use VIP │     │   with Call #ID  │
│   & Clusters │       │   with Call #ID  │    │   Invite Links   │     │ • YouTube Shorts │
│              │       │ • Anonymous Bot  │    │ • Instant Owner  │     │   Engine v1.5    │
│              │       │   Support Relay  │    │   DM Sale Alerts │     │   (GitHub Free)  │
└──────────────┘       └──────────────────┘    └──────────────────┘     └──────────────────┘
```

---

## 🔥 Core Features Out of the Box

- **🐋 230 Curated Kolscan Whales + Fresh CEX Detection (`<1s`):** Splits flow cleanly between **40 VIP-Only whales** (never leaked to free channels) and **190 Live/VIP whales**, plus detects brand-new wallets funded directly from Binance, OKX, Coinbase, Bybit & Kraken.
- **⚡ Accurate WSOL & Modern DEX Parsing:** Handles native SOL, wrapped SOL (WSOL), Jito tips, and both `SWAP` + `UNKNOWN` Helius transaction types across Pump.fun, PumpSwap, Raydium, Axiom & Jupiter.
- **🛡 RugCheck + Anti-Bump + Anti-Glitch Shield:** Automatically verifies `Mint & Freeze Revoked`, rejects high-risk `RugCheck Score >= 1500`, filters out micro bump-bot volume spam, and blocks DexScreener FDV spike glitches.
- **💳 Direct Zero-KYC Solana Pay + Telegram Stars Checkout:** Native QR checkout for **SOL, USDC, USDT** with on-chain TX auto-verification (2–8s) plus native **Telegram Stars** — automatically generates single-use VIP channel invite links (`member_limit: 1`).
- **💬 Anonymous Live Support Relay:** Buyers message your Telegram bot directly; you answer via standard Telegram **Reply** from your DM — clients receive replies from your brand bot without ever seeing your personal account.
- **🏆 Automated Proof & Marketing Engine:**
  - Daily **24h Recap PNG cards** with clickable DexScreener links and direct **`Call #ID ↗`** links back to the original unedited channel posts.
  - **1-Tap `/proof` Assistant:** Generates 1200×675 PNG cards + ready-to-post X tweets (strictly `≤ 280` chars) and 1-click Telegram channel proof posts.
  - **🎁 Free Bonus (`$49` value with White-Label):** **Autonomous YouTube Shorts Engine v1.5 Pro** — renders 4-scene 1080×1920 vertical HD MP4s (24 FPS + 48kHz stereo soundtrack) and uploads daily via `$0/mo` GitHub Actions.
- **🤖 Open AI-Agent JSON API:** Built-in `GET /api/v1/agent-feed` endpoint ready for trading bots, Python scripts, Claude MCP, and n8n workflows.
- **🎛 Dark-Mode `/admin` Command Center:** Password-protected web dashboard to adjust SOL thresholds, liquidity filters, whale watchlists, Discord webhooks, checkout prices, and 1-click Helius/Telegram sync.

---

## 🔍 Verify Live Performance Before Buying (Zero Trust Required)

Every alert in our public demo channel is timestamped and unedited — scroll back and check real entries directly against DexScreener candles yourself:

- **📡 Free 15m Live Signal Feed:** [https://t.me/DarkTapeLive](https://t.me/DarkTapeLive)
- **🌐 Live Web Terminal & Demo Tape:** [https://darktape.one](https://darktape.one)
- **🤖 Live Bot & Instant Pre-Sale Support:** [https://t.me/DarkTapeBot](https://t.me/DarkTapeBot)

---

## 📦 Licensing & Instant Zero-KYC Delivery

> *This public repository is the official documentation & showcase hub. Commercial and Self-Hosted source packages (`worker.js` + interactive 5-minute browser launch guide + YouTube Shorts Engine) are delivered automatically after on-chain verification.*

| Edition | Best For | Hosting Cost | Price (One-Time) | Get Access |
| :--- | :--- | :---: | :---: | :---: |
| **💼 Community White-Label** *(Flagship)* | Alpha groups, call channels & agencies — full rebranding, 0%-fee checkout + YouTube Shorts Engine v1.5 FREE | **`$0 / mo`** | **`$490`** | [**Launch White-Label →**](https://darktape.one/checkout?plan=whitelabel) |
| **📦 Self-Hosted Personal** | Solo traders & devs — 100% private radar, private watchlists, Discord mirror & AI JSON API | **`$0 / mo`** | **`$199`** | [**Get Self-Hosted →**](https://darktape.one/checkout?plan=selfhost) |
| **⚡ VIP Real-Time Radar** | Try `<1s` VIP alerts & 40 VIP-only whales live with zero setup | None | **`$19` lifetime** | [**Unlock Lifetime VIP →**](https://darktape.one/checkout?plan=vip) |
| **🎬 YouTube Traffic Engine v1.5** | Standalone daily 1080×1920 Shorts auto-renderer *(free with `$490`)* | **`$0 / mo`** | **`$49`** | [**Get Add-On →**](https://darktape.one/checkout?plan=traffic) |

---

## 🔒 Security & Disclaimer

- **100% Read-Only Telemetry:** DarkTape never requests private keys, seed phrases, or wallet signatures. It reads only public Solana RPC, Helius webhook, DexScreener, and RugCheck data.
- **Support & Pre-Sale Questions:** Message [**@DarkTapeBot**](https://t.me/DarkTapeBot) (live support inside Telegram) or email `darktape69@gmail.com`.
- **Disclaimer:** On-chain analytics & software infrastructure for informational purposes only. Not financial advice (NFA).
<img width="270" height="1212" alt="photo_5238117921110829034_y" src="https://github.com/user-attachments/assets/c954a9f6-b7ca-4e0b-a20b-ddfdaabaf302" />
<img width="458" height="1240" alt="photo_5238117921110829033_y" src="https://github.com/user-attachments/assets/a74f4956-406b-4c45-aeba-753185f20e75" />
<img width="1200" height="675" alt="photo_5238117921110829032_y" src="https://github.com/user-attachments/assets/51ec0b5a-355d-405e-97c2-55018433e9fa" />
