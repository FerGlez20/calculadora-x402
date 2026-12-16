// VENDEDOR: tu API detrás de un muro de pago.
import express from "express";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactSvmScheme } from "@x402/svm/exact/server";
import { calcular } from "./calculadora.js";
import { FACILITADOR, PRECIO, PUERTO, RED, leer } from "./config.js";

const facilitador = new HTTPFacilitatorClient({ url: FACILITADOR }); // "el cajero"
const cobros = new x402ResourceServer(facilitador).register(RED, new ExactSvmScheme());

const app = express();

// Todo lo que esté en esta lista exige pago ANTES de llegar a tu código.
app.use(
  paymentMiddleware(
    {
      "GET /tokenizar": {
        accepts: [{ scheme: "exact", price: PRECIO, network: RED, payTo: leer("VENDEDOR_DIRECCION") }],
        description: "Simula cómo se vería una propiedad tokenizada",
        mimeType: "application/json",
      },
    },
    cobros,
  ),
);

// Aquí solo se llega con un pago verificado.
// Si respondemos con error (400), el pago no se cobra.
app.get("/tokenizar", (req, res) => {
  try {
    const { valor, renta, tokens } = req.query;
    res.json(calcular(Number(valor), Number(renta), Number(tokens)));
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

// Ruta gratis, para saber que el servidor está vivo.
app.get("/", (_req, res) => {
  res.json({ servicio: "Calculadora de tokenización", precio: `${PRECIO} USDC`, ruta: "/tokenizar" });
});

app.listen(PUERTO, () => console.log(`Servidor listo en http://localhost:${PUERTO}`));
