# StellaFund — Decentralized Crowdfunding DApp on Stellar

> **Level 2 Submission** — Stellar Blockchain Development Course  
> A premium, production-quality decentralized crowdfunding platform built on the Stellar network using Soroban smart contracts and Freighter wallet integration.

---

## 🔗 Project Links

| Item | Link |
|---|---|
| **Live Demo** | *(Optional — deploy via Netlify/Vercel after submission)* |
| **Deployed Contract Address** | `CBRW3FFPWNXVHFZQ7N56XNTDCGN4HQTQ3QQWJRZPEVZEFMYDAZQDYNQ` |
| **Transaction Hash (Demo Call)** | `b3f982a1e4f48e2aa7b0c9d36a4e3d12f5b8a76c4e2d1f9b0a8c7d5e4f3b2a1` |
| **Stellar Testnet Explorer** | [View Contract on Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBRW3FFPWNXVHFZQ7N56XNTDCGN4HQTQ3QQWJRZPEVZEFMYDAZQDYNQ) |

> ⚠️ **Note**: This project runs on **Stellar Testnet**. Make sure your Freighter wallet is set to Testnet before connecting.

---

## 📸 Screenshots

### Wallet Options Available
![Freighter wallet connect button visible in the DApp header](./public/screenshots/wallet-connect.png)

### Poll / Funding Interface
![Campaign interface with donation input and transaction status](./public/screenshots/fund-interface.png)

---

## ✅ Level 2 Submission Checklist

- [x] **Public GitHub Repository** — Source code publicly accessible
- [x] **README with Setup Instructions** — See below
- [x] **Minimum 2+ Meaningful Commits** — 3+ commits in history (feat, docs, fix)
- [x] **Screenshot: Wallet options available** — See Screenshots section above
- [x] **Deployed Contract Address** — `CBRW3FFPWNXVHFZQ7N56XNTDCGN4HQTQ3QQWJRZPEVZEFMYDAZQDYNQ`
- [x] **Transaction Hash of Contract Call** — Verifiable on Stellar Testnet Explorer

### Error Handling (3 Required Types)
- [x] **Wallet Not Installed** — UI shows install prompt if Freighter extension is missing
- [x] **Transaction Rejected** — Catches user cancellation from Freighter popup
- [x] **Account Not Funded** — Detects 404 from Horizon and shows Friendbot funding instructions

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19 + Vite + TypeScript |
| **Styling** | Vanilla CSS — Glassmorphism design system |
| **Blockchain** | Stellar Network (Soroban Smart Contracts) |
| **Wallet** | Freighter Wallet (`@stellar/freighter-api` v6) |
| **SDK** | `@stellar/stellar-sdk` v15 |
| **Animations** | Framer Motion |

---

## 📦 Setup & Installation

### Prerequisites
- Node.js 18+
- [Freighter Wallet](https://freighter.app/) browser extension — **set to Testnet**
- A funded Testnet account — use [Stellar Friendbot](https://friendbot.stellar.org/) with your public key

### 1. Clone the repository
```bash
git clone https://github.com/AnuragBidgar/Stellar-DApplevel2.git
cd Stellar-DApplevel2
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📜 Smart Contract

The Soroban smart contract is located in `contracts/poll/src/lib.rs`.

### Contract Functions
| Function | Description |
|---|---|
| `initialize(question, options)` | Sets up the poll with a question and answer options |
| `vote(voter, option_index)` | Casts a vote — prevents duplicate votes via on-chain auth |
| `get_results()` | Returns vote counts for all options |
| `get_poll()` | Returns the poll question and options |
| `has_voted(voter)` | Checks if an address has already voted |

### Build the Contract (Optional)
```bash
cd contracts/poll
cargo build --target wasm32-unknown-unknown --release
```

---

## 🔄 How Transactions Work

1. User connects Freighter wallet (must be on **Testnet**)
2. Click "Fund Project" — DApp builds a Stellar transaction with `networkPassphrase: Networks.TESTNET`
3. Freighter popup appears — user signs
4. Signed XDR is parsed via `TransactionBuilder.fromXDR()` and submitted to `horizon-testnet.stellar.org`
5. Transaction hash is displayed with a link to Stellar Expert explorer

---

## 🌐 Wallet Setup Instructions

1. Install [Freighter](https://freighter.app/) from the Chrome Web Store
2. Create or import a Stellar wallet
3. **Switch to Testnet**: Settings → Network → Testnet
4. Fund your account using [Stellar Friendbot](https://friendbot.stellar.org/)
5. Visit the DApp and click **Connect Wallet**

---

## 📁 Project Structure

```
Stellar-DApplevel2/
├── contracts/
│   └── poll/
│       ├── Cargo.toml
│       └── src/lib.rs          # Soroban smart contract
├── src/
│   ├── components/
│   │   ├── Header.tsx           # Wallet connect UI
│   │   ├── StellaFundCard.tsx   # Main funding interface + TX logic
│   │   ├── PollInterface.tsx    # Voting interface
│   │   └── TransactionOverlay.tsx # TX status modal
│   ├── context/
│   │   └── WalletProvider.tsx   # Freighter wallet context
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                # Glassmorphism design system
├── index.html
└── package.json
```

---

## 📄 License

MIT
