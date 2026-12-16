// COMPRADOR: un script que paga solo y recibe el cálculo.
import { base58 } from "@scure/base";
import { createKeyPairSignerFromBytes } from "@solana/kit";
import { decodePaymentResponseHeader, wrapFetchWithPayment, x402Client } from "@x402/fetch";
import { ExactSvmScheme } from "@x402/svm/exact/client";
import { RED, RPC, URL_PRUEBA, USDC_DEVNET, leer } from "./config.js";
import { saldoUSDC } from "./saldo.js";

const TOPE = 10_000n; // nunca pagar más de 0.01 USDC por solicitud

const firmante = await createKeyPairSignerFromBytes(base58.decode(leer("COMPRADOR_LLAVE")));
const vendedor = leer("VENDEDOR_DIRECCION");

const cliente = new x402Client()
  .register(RED, new ExactSvmScheme(firmante, { rpcUrl: RPC }))
  .registerPolicy((_version, opciones) =>
    opciones.filter((o) => o.network === RED && o.asset === USDC_DEVNET && BigInt(o.amount) <= TOPE),
  );

const antes = [await saldoUSDC(firmante.address), await saldoUSDC(vendedor)];
if (!antes[0] || antes[1] === null) {
  console.error("Falta USDC de prueba. Pide en https://faucet.circle.com para las dos wallets (npm run saldos).");
  process.exit(1);
}

// Este fetch hace todo: recibe el 402, firma el pago y vuelve a pedir.
const fetchQuePaga = wrapFetchWithPayment(fetch, cliente);
const r = await fetchQuePaga(URL_PRUEBA);

console.log("Respuesta:", r.status);
console.log(await r.text());

const recibo = r.headers.get("PAYMENT-RESPONSE");
if (!r.ok || !recibo) {
  console.error("\nEl pago no se completó.", recibo ? decodePaymentResponseHeader(recibo) : "");
  process.exit(1);
}

const { transaction } = decodePaymentResponseHeader(recibo);
const despues = [await saldoUSDC(firmante.address), await saldoUSDC(vendedor)];
console.log(`\nComprador: ${antes[0]} -> ${despues[0]} USDC`);
console.log(`Vendedor:  ${antes[1]} -> ${despues[1]} USDC`);
console.log(`\nVelo en el explorador:\nhttps://explorer.solana.com/tx/${transaction}?cluster=devnet`);
