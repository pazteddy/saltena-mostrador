"use client";

import { useState, type FormEvent } from "react";
import { registrarPedido } from "../lib/stock";

export default function Mostrador() {
  const [stock, setStock] = useState(10);
  const [cantidad, setCantidad] = useState("");
  const [mensaje, setMensaje] = useState("");

  function registrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const resultado = registrarPedido(stock, cantidad.trim() ? Number(cantidad) : NaN);
    if (!resultado.aceptado) {
      setMensaje(resultado.motivo === "cantidad-invalida"
        ? "Escribe una cantidad entera mayor que cero."
        : `Stock insuficiente. Disponibles: ${stock}.`);
      return;
    }
    setStock(resultado.stock);
    setCantidad("");
    setMensaje(`Pedido registrado. Disponibles: ${resultado.stock}.`);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-7 px-6 py-12">
      <header>
        <p className="mb-3 text-sm font-semibold text-orange-300">Salteñería · sesión 5</p>
        <h1 className="text-4xl font-semibold tracking-tight">Mostrador</h1>
      </header>
      <section className="rounded-2xl border border-neutral-700 bg-neutral-900 p-6" aria-labelledby="producto">
        <h2 id="producto" className="text-xl font-semibold">Salteñas de pollo</h2>
        <p className="mt-2 text-neutral-300">Disponibles: <strong className="text-lime-300">{stock}</strong></p>
        <form className="mt-7 grid gap-3" onSubmit={registrar} noValidate>
          <label htmlFor="cantidad" className="font-medium">Cantidad</label>
          <input id="cantidad" type="number" min="1" step="1" inputMode="numeric" value={cantidad}
            onChange={(event) => setCantidad(event.target.value)}
            className="rounded-lg border border-neutral-600 bg-black px-4 py-3 focus-visible:outline-2 focus-visible:outline-lime-300" />
          <button type="submit" className="mt-1 rounded-lg bg-lime-300 px-4 py-3 font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300">
            Registrar
          </button>
        </form>
        <p className="mt-4 min-h-6 text-neutral-200" role="status">{mensaje}</p>
      </section>
      <p className="text-sm text-neutral-400">Demo de clase. Al recargar, el stock se reinicia.</p>
    </main>
  );
}
