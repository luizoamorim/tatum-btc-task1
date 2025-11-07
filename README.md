# 🪙 Tatum Bitcoin Transaction Task

This project demonstrates how to use the **Tatum JavaScript SDK** and **REST API**
to generate a Bitcoin wallet, fetch UTXOs, build, sign, and broadcast a Bitcoin transaction
on **Bitcoin Mainnet**.

---

## 📦 Prerequisites

- **Node.js 20+**
- **pnpm** installed (`npm i -g pnpm`)
- A valid **[Tatum API Key](https://dashboard.tatum.io/)**

---

## ⚙️ Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Create a `.env` file:
   ```bash
   cp .env_sample .env
   ```
4. Fill in your environment variables:
   - `MNEMONIC` — your Bitcoin wallet seed phrase (24 words)
   - `TO_ADDRESS` — recipient Bitcoin address
   - `TATUM_API_KEY` — your API key from the Tatum dashboard
   - Optionally override the Bitcoin API base URL:
     ```env
     TATUM_API_URL_BTC=https://api.tatum.io/v3/bitcoin
     ```

---

## 🧰 1. Generate a Wallet

You can generate a **new wallet and mnemonic** or use an existing one.

### Generate a new wallet:

```bash
pnpm tsx generateWallet.ts
```

Example output:

```
Wallet: model park vivid ...
Address: 1MFZWyKgeUj9vcYNmdeH52WUPue1S9j6rq
```

The wallet mnemonic is printed once — **keep it safe and private**.  
You can reuse it later by setting `MNEMONIC` in your `.env`.

---

## 💾 2. Fetch UTXOs

To list all **unspent transaction outputs (UTXOs)** for a specific address:

```bash
pnpm tsx getUtxos.ts
```

The script calls:

```
GET /v3/bitcoin/transaction/address/{address}
GET /v3/bitcoin/utxo/{hash}/{index}
```

to find and return the UTXOs that belong to your wallet.

---

## 🚀 3. Build, Sign, and Broadcast Transaction

Once the wallet has balance (you can send BTC to it),
run the following command to send funds:

```bash
pnpm tsx sendBTC.ts
```

Example output:

```
🔐 From: 1MFZWyKgeUj9vcYNmdeH52WUPue1S9j6rq
➡️  To: 1NXD53H9JPXAizTicFpUc6659WxHu2otBF
💰 1 UTXOs available for spending.
💸 Sending amount: 0.00054341 BTC
🧱 Signing and broadcasting transaction...
✅ Transaction broadcasted successfully!
🔗 TX Hash: 6238e9af65f17af9aaac46341fe196acdcfe54790540bb2514144b0d9fc6a182
```

This confirms the transaction was:

1. Built and signed **locally** using the derived private key.
2. Broadcasted to Bitcoin Mainnet using:
   ```
   POST /v3/bitcoin/broadcast
   ```

---

## 🧠 Notes

- The scripts are configured for **Bitcoin Mainnet (`Network.BITCOIN`)**.
- To use the **Testnet**, change:
  ```ts
  network: Network.BITCOIN_TESTNET;
  ```
  and fund the wallet using a some Bitcoin Testnet faucet.
- Never share your mnemonic phrase — it controls all funds in the derived addresses.
- Transaction fees are fixed at `500 satoshis` in the sample code for simplicity.

---

## ✅ Deliverables

| File                | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `generateWallet.ts` | Generates a Bitcoin wallet and mnemonic               |
| `getUtxos.ts`       | Fetches UTXOs for a given address using the Tatum API |
| `sendBTC.ts`        | Builds, signs, and broadcasts a transaction           |
| `.env_sample`       | Example environment configuration                     |
| `README.md`         | Full explanation and setup guide                      |

---

**Author:** Luiz Henrique Amorim  
**Stack:** Node.js • TypeScript • Tatum SDK • Bitcoin UTXO model
