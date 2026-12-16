import "dotenv/config";

export const RED = "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1"; // Solana devnet
export const USDC_DEVNET = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";
export const PRECIO = "$0.001";
export const PUERTO = Number(process.env.PUERTO ?? 4021);
export const FACILITADOR = process.env.FACILITATOR_URL ?? "https://x402.org/facilitator";
export const RPC = process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com";
export const URL_PRUEBA = `http://localhost:${PUERTO}/tokenizar?valor=2000000&renta=120000&tokens=10000`;

export function leer(nombre: string): string {
  const v = process.env[nombre];
  if (!v) {
    console.error(`Falta ${nombre}. Ejecuta primero: npm run wallets`);
    process.exit(1);
  }
  return v;
}
