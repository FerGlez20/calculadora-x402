// Crea las dos wallets de prueba y las guarda en .env (que nunca se sube a GitHub).
import { existsSync, writeFileSync } from "node:fs";
import { generateKeyPairSync } from "node:crypto";
import { base58 } from "@scure/base";

if (existsSync(".env")) {
  console.log("Ya existe .env, no lo toco para no borrar tus llaves.");
  console.log("Para ver tus direcciones: npm run saldos");
  process.exit(0);
}

function nuevaWallet() {
  const { privateKey } = generateKeyPairSync("ed25519");
  const jwk = privateKey.export({ format: "jwk" });
  const secreta = Buffer.from(jwk.d!, "base64url");
  const publica = Buffer.from(jwk.x!, "base64url");
  return {
    direccion: base58.encode(publica),
    llave: base58.encode(Buffer.concat([secreta, publica])),
  };
}

const vendedor = nuevaWallet();
const comprador = nuevaWallet();

writeFileSync(
  ".env",
  [
    "# SECRETO: no lo subas a GitHub ni lo pegues en ningún chat",
    `VENDEDOR_DIRECCION=${vendedor.direccion}`,
    `VENDEDOR_LLAVE=${vendedor.llave}`,
    `COMPRADOR_DIRECCION=${comprador.direccion}`,
    `COMPRADOR_LLAVE=${comprador.llave}`,
    "",
  ].join("\n"),
  { mode: 0o600 },
);

console.log("Listo. Direcciones públicas (estas sí se pueden compartir):\n");
console.log("Vendedor: ", vendedor.direccion);
console.log("Comprador:", comprador.direccion);
console.log("\nAhora ve a https://faucet.circle.com, elige USDC y Solana Devnet,");
console.log("y pide USDC para LAS DOS direcciones.");
