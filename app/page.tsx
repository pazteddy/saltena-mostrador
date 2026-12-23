import { Suspense } from "react";
import { connection } from "next/server";
import { getDb } from "../lib/db";
import { obtenerProducto, PRODUCTO_DEMO } from "../lib/pedidos";
import { Mostrador } from "./mostrador";

export default function Pagina() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-7 px-6 py-12">
      <header>
        <p className="mb-3 text-sm font-semibold text-orange-300">Salteñería · sesión 6</p>
        <h1 className="text-4xl font-semibold tracking-tight">Mostrador</h1>
      </header>
      <Suspense fallback={<p className="text-neutral-400">Cargando stock…</p>}>
        <StockActual />
      </Suspense>
      <p className="text-sm text-neutral-400">Demo de clase. El stock vive en Supabase: recargar ya no lo reinicia.</p>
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
