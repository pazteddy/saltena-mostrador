"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "../lib/db";
import { guardarPedido, PRODUCTO_DEMO } from "../lib/pedidos";

export type EstadoMostrador = { mensaje: string; ok: boolean | null };

export async function registrarPedidoAction(_previo: EstadoMostrador, formData: FormData): Promise<EstadoMostrador> {
  const texto = String(formData.get("cantidad") ?? "").trim();
  const cantidad = texto ? Number(texto) : NaN;

  const resultado = await guardarPedido(getDb(), PRODUCTO_DEMO, cantidad);
  revalidatePath("/");

  if (resultado.aceptado) {
    return { ok: true, mensaje: `Pedido #${resultado.pedidoId} registrado. Disponibles: ${resultado.stock}.` };
  }
  return {
    ok: false,
    mensaje: resultado.motivo === "cantidad-invalida"
      ? "Escribe una cantidad entera mayor que cero."
      : `Stock insuficiente. Disponibles: ${resultado.stock}.`,
  };
}
