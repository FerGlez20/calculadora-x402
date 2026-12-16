# Calculadora de tokenización inmobiliaria (x402 en Solana devnet)

Mi app calcula cómo se vería una propiedad tokenizada: precio por fracción, rendimiento y alertas. Es para pequeños inversionistas, desarrolladores inmobiliarios y agentes de IA. Cuesta $0.001 USDC por consulta.

Solo usa dinero de prueba (devnet) y propiedades ficticias. No es asesoría ni oferta de inversión.

## Cómo ejecutarla

Necesitas Node.js 20.18 o más reciente.

1. Instala: `npm install`
2. Crea las wallets: `npm run wallets`
3. Pide USDC en https://faucet.circle.com (USDC, Solana Devnet) para las dos direcciones. La del vendedor también lo necesita: así se crea la cuenta donde recibirá los pagos.
4. Revisa que llegó: `npm run saldos`
5. Enciende el servidor y déjalo abierto: `npm run server`
6. En otra terminal, pide sin pagar (debe dar 402): `npm run sin-pagar`
7. Paga y recibe el cálculo (debe dar 200): `npm run comprar`

No hace falta SOL: el facilitador paga la comisión de red.

## Qué hace cada archivo

| Archivo | Para qué sirve |
|---|---|
| `calculadora.ts` | El cálculo, sin nada de Solana |
| `server.ts` | El vendedor: la API con el muro de pago |
| `client.ts` | El comprador: paga y muestra el recibo |
| `sin-pagar.ts` | Comprueba que sin pago responde 402 |
| `wallets.ts` | Crea las dos wallets en `.env` |
| `saldos.ts`, `saldo.ts` | Consultan el USDC de prueba |
| `config.ts` | Precio, red y direcciones |

## Seguridad

`.env` contiene las llaves privadas. Está en `.gitignore` y no debe compartirse.
