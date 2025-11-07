import { TatumSDK, Network, Bitcoin } from "@tatumio/tatum";
import { UtxoWalletProvider } from "@tatumio/utxo-wallet-provider";

/**
 * Generates a Bitcoin Mainnet wallet using Tatum SDK.
 * You can run this script to generate a new mnemonic and address,
 * or use your existing mnemonic in the .env file.
 *
 * @example
 * pnpm tsx generateWallet.ts
 */
async function generateWallet() {
  // Initialize SDK with UTXO wallet provider
  const tatum = await TatumSDK.init<Bitcoin>({
    network: Network.BITCOIN,
    configureWalletProviders: [UtxoWalletProvider],
  });

  const walletProvider = tatum.walletProvider.use(UtxoWalletProvider);

  // Generate new wallet mnemonic and address
  const mnemonic = await walletProvider.generateMnemonic();
  console.log("Wallet:", mnemonic);

  const address = await walletProvider.generateAddressFromMnemonic(mnemonic, 0);
  console.log("Address:", address);

  await tatum.destroy();
  return { address };
}

// Execute
await generateWallet();
