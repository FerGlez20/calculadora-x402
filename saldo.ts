import { RPC, USDC_DEVNET } from "./config.js";

// Suma el USDC de prueba de una wallet. null = todavía no tiene cuenta de USDC.
export async function saldoUSDC(direccion: string): Promise<number | null> {
  const r = await fetch(RPC, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "getTokenAccountsByOwner",
      params: [direccion, { mint: USDC_DEVNET }, { encoding: "jsonParsed", commitment: "confirmed" }],
    }),
  });
  if (!r.ok) throw new Error(`El RPC de devnet respondió ${r.status}. Espera un momento y repite.`);
  const json: any = await r.json();
  if (json.error) throw new Error(`RPC: ${json.error.message}`);
  const cuentas = json.result.value;
  if (cuentas.length === 0) return null;
  const unidades = cuentas.reduce(
    (s: number, c: any) => s + Number(c.account.data.parsed.info.tokenAmount.amount), 0);
  return unidades / 1_000_000; // USDC tiene 6 decimales
}
