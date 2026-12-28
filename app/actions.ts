"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "../lib/db";
import { cancelarPedido, guardarPedido, PRODUCTO_DEMO } from "../lib/pedidos";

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

export type EstadoCancelacion = { mensaje: string; ok: boolean | null };

export async function cancelarPedidoAction(_previo: EstadoCancelacion, formData: FormData): Promise<EstadoCancelacion> {
  const texto = String(formData.get("pedidoId") ?? "").trim();
  const pedidoId = texto ? Number(texto) : NaN;

  const resultado = await cancelarPedido(getDb(), pedidoId);
  revalidatePath("/");

  if (resultado.cancelado) {
    return { ok: true, mensaje: `Pedido #${pedidoId} cancelado. Disponibles: ${resultado.stock}.` };
  }
  const mensajes = {
    "id-invalido": "Número de pedido inválido.",
    "no-existe": `El pedido #${texto} no existe.`,
    "ya-cancelado": `El pedido #${pedidoId} ya estaba cancelado.`,
  } as const;
  return { ok: false, mensaje: mensajes[resultado.motivo] };
}
