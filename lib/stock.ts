export type ResultadoPedido =
  | { aceptado: true; stock: number }
  | { aceptado: false; stock: number; motivo: "cantidad-invalida" | "stock-insuficiente" };

export function registrarPedido(disponible: number, cantidad: number): ResultadoPedido {
  if (!Number.isSafeInteger(cantidad) || cantidad < 1) {
    return { aceptado: false, stock: disponible, motivo: "cantidad-invalida" };
  }
  if (cantidad > disponible) {
    return { aceptado: false, stock: disponible, motivo: "stock-insuficiente" };
  }
  return { aceptado: true, stock: disponible - cantidad };
}
