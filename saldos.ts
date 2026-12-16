import { leer } from "./config.js";
import { saldoUSDC } from "./saldo.js";

for (const quien of ["VENDEDOR", "COMPRADOR"]) {
  const direccion = leer(`${quien}_DIRECCION`);
  const saldo = await saldoUSDC(direccion);
  console.log(`${quien}: ${direccion}`);
  console.log(saldo === null ? "  Sin cuenta de USDC: pide USDC en el faucet\n" : `  ${saldo} USDC\n`);
}
