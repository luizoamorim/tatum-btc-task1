import { TatumSDK, Network, Bitcoin } from "@tatumio/tatum";
import { UtxoWalletProvider } from "@tatumio/utxo-wallet-provider";
import { config } from "dotenv";
import { getUtxos } from "./getUtxos";
config();

/**
 * Builds, signs, and broadcasts a Bitcoin transaction.
 * This script uses the Tatum SDK and REST API to:
 *  1. Derive the sender wallet from mnemonic.
 *  2. Fetch UTXOs for the address.
 *  3. Construct and sign a raw Bitcoin transaction.
 *  4. Broadcast it to the Bitcoin network.
 *
 * @example
 * pnpm tsx sendBTC.ts
 */
async function main() {
  // Initialize the SDK
  const tatum = await TatumSDK.init<Bitcoin>({
    network: Network.BITCOIN,
    apiKey: process.env.TATUM_API_KEY!,
    configureWalletProviders: [UtxoWalletProvider],
  });

  const walletProvider = tatum.walletProvider.use(UtxoWalletProvider);

  // 🔑 Basic wallet data
  const mnemonic = process.env.MNEMONIC!;
  const toAddress = process.env.TO_ADDRESS!;
  const fromAddress = await walletProvider.generateAddressFromMnemonic(
    mnemonic,
    0
  );
  const fromPrivateKey = await walletProvider.generatePrivateKeyFromMnemonic(
    mnemonic,
    0
  );

  console.log("🔐 From:", fromAddress);
  console.log("➡️  To:", toAddress);

  // 1️⃣ Fetch unspent outputs
  const utxos = await getUtxos(fromAddress);
  if (!utxos.length) throw new Error("No UTXOs found for this address.");

  console.log(`💰 ${utxos.length} UTXOs available for spending.`);

  // 2️⃣ Calculate total and set fee
  const totalSats = utxos.reduce((sum, u) => sum + u.value, 0);
  const fee = 500; // 500 sat (example)
  const amountToSend = totalSats - fee;
  const amountBTC = amountToSend / 1e8;

  console.log(`💸 Sending amount: ${amountBTC} BTC`);

  // 3️⃣ Build transaction payload
  const payloadUtxo = {
    fromAddress: [{ address: fromAddress, privateKey: fromPrivateKey }],
    to: [{ address: toAddress, value: amountBTC }],
    fee: "0.00000500", // 500 sat in BTC
    changeAddress: fromAddress,
  };

  // 4️⃣ Sign and broadcast
  console.log("🧱 Signing and broadcasting transaction...");
  const txHash = await walletProvider.signAndBroadcast(payloadUtxo);

  console.log(`✅ Transaction broadcasted successfully!`);
  console.log(`🔗 TX Hash: ${txHash}`);

  await tatum.destroy();
}

main().catch(console.error);
