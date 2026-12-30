import { Suspense } from "react";
import { connection } from "next/server";
import { getDb } from "../lib/db";
import { listarPedidos, obtenerProducto, PRODUCTO_DEMO } from "../lib/pedidos";
import { Mostrador } from "./mostrador";
import { Pedidos } from "./pedidos";

export default function Pagina() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-7 px-6 py-12">
      <header>
        <p className="mb-3 text-sm font-semibold text-orange-300">Salteñería · sesión 7</p>
        <h1 className="text-4xl font-semibold tracking-tight">Mostrador</h1>
      </header>
      <Suspense fallback={<p className="text-neutral-400">Cargando stock…</p>}>
        <StockActual />
      </Suspense>
      <Suspense fallback={<p className="text-neutral-400">Cargando pedidos…</p>}>
        <UltimosPedidos />
      </Suspense>
      <p className="text-sm text-neutral-400">Demo de clase. Cancelar devuelve las salteñas al stock una sola vez.</p>
    </main>
  );
}

// Con cacheComponents, la lectura en cada visita va dentro de <Suspense>.
async function StockActual() {
  await connection();
  const producto = await obtenerProducto(getDb(), PRODUCTO_DEMO);
  if (!producto) {
    return (
      <p role="alert" className="rounded-2xl border border-orange-300 p-6">
        No hay producto en la base de datos. Ejecuta <code>npm run db:seed</code>.
      </p>
    );
  }
  return <Mostrador nombre={producto.nombre} stock={producto.stock} />;
}

const horaDeLaPaz = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", hour: "2-digit", minute: "2-digit" });

async function UltimosPedidos() {
  await connection();
  const pedidos = await listarPedidos(getDb(), 10);
  return (
    <Pedidos
      pedidos={pedidos.map((pedido) => ({
        id: pedido.id,
        cantidad: pedido.cantidad,
        estado: pedido.estado,
        hora: horaDeLaPaz.format(pedido.creadoEn),
      }))}
    />
  );
}
