"use client";

import { useActionState } from "react";
import { cancelarPedidoAction, type EstadoCancelacion } from "./actions";

export type FilaPedido = { id: number; cantidad: number; estado: "activo" | "cancelado"; hora: string };

const estadoInicial: EstadoCancelacion = { mensaje: "", ok: null };

export function Pedidos({ pedidos }: { pedidos: FilaPedido[] }) {
  const [estado, accion, enviando] = useActionState(cancelarPedidoAction, estadoInicial);

  return (
    <section className="rounded-2xl border border-neutral-700 bg-neutral-900 p-6" aria-labelledby="ultimos">
      <h2 id="ultimos" className="text-xl font-semibold">Últimos pedidos</h2>
      {pedidos.length === 0 ? (
        <p className="mt-3 text-neutral-400">Todavía no hay pedidos.</p>
      ) : (
        <ul className="mt-4 divide-y divide-neutral-800">
          {pedidos.map((pedido) => (
            <li key={pedido.id} className="flex items-center justify-between gap-3 py-3">
              <span className={pedido.estado === "cancelado" ? "text-neutral-500 line-through" : ""}>
                <strong>#{pedido.id}</strong> · {pedido.cantidad} {pedido.cantidad === 1 ? "salteña" : "salteñas"} · {pedido.hora}
              </span>
              {pedido.estado === "activo" ? (
                <form action={accion}>
                  <input type="hidden" name="pedidoId" value={pedido.id} />
                  <button type="submit" disabled={enviando} aria-label={`Cancelar pedido ${pedido.id}`}
                    className="rounded-lg border border-red-400 px-3 py-1.5 text-sm font-semibold text-red-300 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300">
                    Cancelar
                  </button>
                </form>
              ) : (
                <span className="text-sm text-neutral-400">Cancelado</span>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 min-h-6 text-neutral-200" role="status">{estado.mensaje}</p>
    </section>
  );
}
