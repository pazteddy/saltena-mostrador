export type ResultadoPedido =
  | { aceptado: true; stock: number }
  | { aceptado: false; stock: number; motivo: "cantidad-invalida" | "stock-insuficiente" };

export function esCantidadValida(cantidad: number): boolean {
  return Number.isSafeInteger(cantidad) && cantidad >= 1;
}

export function registrarPedido(disponible: number, cantidad: number): ResultadoPedido {
  if (!esCantidadValida(cantidad)) {
    return { aceptado: false, stock: disponible, motivo: "cantidad-invalida" };
  }
  if (cantidad > disponible) {
    return { aceptado: false, stock: disponible, motivo: "stock-insuficiente" };
  }
  return { aceptado: true, stock: disponible - cantidad };
}
