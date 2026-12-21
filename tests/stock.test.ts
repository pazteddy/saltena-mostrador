import { expect, test } from "vitest";
import { registrarPedido } from "../lib/stock";

test.each([[10, 2, 8], [10, 10, 0]])("con %i disponibles, pedir %i deja %i", (stock, cantidad, restante) => {
  expect(registrarPedido(stock, cantidad)).toEqual({ aceptado: true, stock: restante });
});
test.each([[10, 11], [0, 1]])("con %i disponibles, pedir %i no altera stock", (stock, cantidad) => {
  expect(registrarPedido(stock, cantidad)).toEqual({ aceptado: false, stock, motivo: "stock-insuficiente" });
});
test.each([0, -1, 1.5, NaN, Infinity])("rechaza cantidades inválidas (%s) sin descontar stock", (cantidad) => {
  expect(registrarPedido(10, cantidad)).toEqual({ aceptado: false, stock: 10, motivo: "cantidad-invalida" });
});
