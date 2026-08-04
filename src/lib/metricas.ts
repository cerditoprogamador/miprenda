/**
 * Métricas de "prueba social" (años en el rubro, prendas entregadas, clientes).
 *
 * ⚠️ Sin datos reales del cliente todavía. `METRICAS_ACTIVAS` arranca en
 * `false` a propósito: mostrar un número inventado sería el mismo tipo de
 * problema que el sitio actual no tiene resuelto (cero prueba social), pero
 * peor, porque sería falso. En cuanto el cliente confirme los valores reales,
 * se cargan acá y se pone la constante en `true`.
 */

export const METRICAS_ACTIVAS = false;

export const METRICAS = [
  { valor: 0, sufijo: "+", etiqueta: "Prendas entregadas" },
  { valor: 0, sufijo: "+", etiqueta: "Empresas atendidas" },
  { valor: 0, sufijo: "", etiqueta: "Años en el rubro" },
] as const;
