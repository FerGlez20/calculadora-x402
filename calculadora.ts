// El "producto" que vendes: una función normal, sin nada de Solana.

export type Resultado = {
  precioPorToken: number;
  rentaAnualPorToken: number;
  rendimientoAnualPct: number;
  aniosParaRecuperar: number | null;
  alertas: string[];
  aviso: string;
};

const redondear = (n: number, decimales = 2) => Number(n.toFixed(decimales));

// Reglas de ejemplo. Cámbialas por los criterios de tu tesis.
const PRECIO_TOKEN_ALTO = 1_000; // MXN
const RENDIMIENTO_BAJO = 4; // %
const RENDIMIENTO_SOSPECHOSO = 15; // %

export function calcular(valor: number, rentaNeta: number, tokens: number): Resultado {
  if (!Number.isFinite(valor) || valor <= 0) throw new Error("valor debe ser mayor que 0");
  if (!Number.isFinite(rentaNeta) || rentaNeta < 0) throw new Error("renta debe ser 0 o más");
  if (!Number.isInteger(tokens) || tokens <= 0) throw new Error("tokens debe ser un entero mayor que 0");

  const precio = valor / tokens;
  const rendimiento = (rentaNeta / valor) * 100;

  const alertas: string[] = [];
  if (precio > PRECIO_TOKEN_ALTO) alertas.push("Precio por token alto para un inversionista pequeño");
  if (rendimiento < RENDIMIENTO_BAJO) alertas.push("Rendimiento por renta bajo");
  if (rendimiento > RENDIMIENTO_SOSPECHOSO) alertas.push("Rendimiento muy alto: revisa los datos");

  return {
    precioPorToken: redondear(precio),
    rentaAnualPorToken: redondear(rentaNeta / tokens),
    rendimientoAnualPct: redondear(rendimiento),
    aniosParaRecuperar: rentaNeta > 0 ? redondear(valor / rentaNeta, 1) : null,
    alertas,
    aviso: "Simulación educativa. No es asesoría ni oferta de inversión.",
  };
}
