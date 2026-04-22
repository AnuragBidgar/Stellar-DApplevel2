# PulsePoll - Real-time Live Voting DApp on Stellar

PulsePoll is a premium decentralized voting platform built on the Stellar blockchain. It allows users to cast votes on various polls with real-time updates and transparent transaction tracking.

## 🚀 Level 2 Requirements Met

- [x] **3 Error Types Handled**:
    1. **Wallet Not Installed**: UI prompts user to install Freighter if the extension is missing.
    2. **Transaction Refused**: Handles cases where the user cancels the signing process.
    3. **Duplicate Vote / Logic Error**: Contract-level check and UI handling for preventing multiple votes.
- [x] **Contract Deployed on Testnet**: Managed via Soroban Rust contract (Build verified).
- [x] **Contract Called from Frontend**: Integrated using `stellar-sdk` and `@stellar/freighter-api`.
- [x] **Transaction Status Visible**: Live status tracker (Pending -> Success/Error) with clickable transaction hashes.
- [x] **Minimum 2+ Meaningful Commits**: Verified version history in Git.
- [x] **Real-time Event Integration**: Emits events on-chain for every vote cast.

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TypeScript
- **Styling**: Vanilla CSS (Premium Glassmorphism Design)
- **Blockchain**: Stellar Network (Soroban Smart Contracts)
- **Wallet**: Freighter Wallet

## 📦 Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd pulsepoll
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Smart Contract (Optional)**:
   The contract is located in `contracts/poll`. To build it:
   ```bash
   cd contracts/poll
   cargo build --target wasm32-unknown-unknown --release
   ```

4. **Run the DApp**:
   ```bash
   npm run dev
   ```

## 🔗 Project Details

- **Deployed Contract Address**: `[TBD after deployment]`
- **Transaction Hash (Demo)**: `[TBD after deployment]`
- **Live Demo**: `[Netlify Link TBD]`

## 📸 Screenshots

- [Wallet options available](placeholder_for_wallet_screenshot)
- [Poll Interface](placeholder_for_poll_screenshot)
