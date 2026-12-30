"use client";

import { useActionState } from "react";
import { registrarPedidoAction, type EstadoMostrador } from "./actions";

const estadoInicial: EstadoMostrador = { mensaje: "", ok: null };

export function Mostrador({ nombre, stock }: { nombre: string; stock: number }) {
  const [estado, accion, enviando] = useActionState(registrarPedidoAction, estadoInicial);

  return (
    <section className="rounded-2xl border border-neutral-700 bg-neutral-900 p-6" aria-labelledby="producto">
      <h2 id="producto" className="text-xl font-semibold">{nombre}</h2>
      <p className="mt-2 text-neutral-300">Disponibles: <strong className="text-lime-300">{stock}</strong></p>
      <form className="mt-7 grid gap-3" action={accion} noValidate>
        <label htmlFor="cantidad" className="font-medium">Cantidad</label>
        <input id="cantidad" name="cantidad" type="number" min="1" step="1" inputMode="numeric" key={estado.ok ? estado.mensaje : "campo"}
          className="rounded-lg border border-neutral-600 bg-black px-4 py-3 focus-visible:outline-2 focus-visible:outline-lime-300" />
        <button type="submit" disabled={enviando}
          className="mt-1 rounded-lg bg-lime-300 px-4 py-3 font-semibold text-black disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300">
          {enviando ? "Guardando…" : "Registrar"}
        </button>
      </form>
      <p className="mt-4 min-h-6 text-neutral-200" role="status">{estado.mensaje}</p>
    </section>
  );
}
