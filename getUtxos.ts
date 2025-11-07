import fetch from "node-fetch";
import { config } from "dotenv";
config();

/**
 * Interface describing the structure of a UTXO (Unspent Transaction Output).
 */
export interface UtxoResponse {
  value: number;
  address: string;
  script: string;
  hash: string;
  index: number;
  height: number;
}

/**
 * Fetches all unspent transaction outputs (UTXOs) for a given Bitcoin address
 * using the Tatum REST API.
 *
 * @param address - Bitcoin address to fetch UTXOs for.
 * @returns Array of unspent outputs for the given address.
 *
 * @example
 * const utxos = await getUtxos("1MFZWyKgeUj9vcYNmdeH52WUPue1S9j6rq");
 */
export async function getUtxos(address: string): Promise<UtxoResponse[]> {
  const apiKey = process.env.TATUM_API_KEY!;
  const baseUrl =
    process.env.TATUM_API_URL_BTC || "https://api.tatum.io/v3/bitcoin";

  // Get latest transactions for this address
  const txRes = await fetch(
    `${baseUrl}/transaction/address/${address}?pageSize=20`,
    { headers: { "x-api-key": apiKey } }
  );

  if (!txRes.ok)
    throw new Error(`Failed to fetch transactions: ${txRes.status}`);
  const transactions: any = await txRes.json();

  const utxos: UtxoResponse[] = [];

  // Iterate through each transaction to find unspent outputs
  for (const tx of transactions) {
    const hash = tx.hash;

    for (let i = 0; i < 5; i++) {
      const utxoUrl = `${baseUrl}/utxo/${hash}/${i}`;
      const res = await fetch(utxoUrl, {
        headers: { "x-api-key": apiKey },
      });

      if (res.status === 200) {
        const utxo: UtxoResponse = (await res.json()) as UtxoResponse;
        if (utxo.address === address) {
          utxos.push(utxo);
        }
      }
    }
  }

  return utxos;
}
