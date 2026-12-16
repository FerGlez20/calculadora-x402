// Prueba más importante: pedir SIN pagar debe dar 402.
import { decodePaymentRequiredHeader } from "@x402/core/http";
import { URL_PRUEBA } from "./config.js";

const r = await fetch(URL_PRUEBA).catch(() => {
  console.error("No hay servidor. Abre otra terminal y ejecuta: npm run server");
  process.exit(1);
});
console.log("Respuesta:", r.status);

const encabezado = r.headers.get("PAYMENT-REQUIRED");
if (r.status === 402 && encabezado) {
  const pide = decodePaymentRequiredHeader(encabezado).accepts[0];
  console.log("Precio:   ", Number(pide.amount) / 1_000_000, "USDC");
  console.log("Red:      ", pide.network);
  console.log("Pagar a:  ", pide.payTo);
  console.log("\nCORRECTO: el muro de pago funciona.");
} else {
  console.log("\nMAL: se esperaba un 402.");
  process.exitCode = 1;
}
