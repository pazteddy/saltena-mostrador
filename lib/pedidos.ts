import { and, eq, gte, sql } from "drizzle-orm";
import type { Db } from "./db";
import { pedidos, productos } from "./db/schema";
import { esCantidadValida } from "./stock";

export const PRODUCTO_DEMO = "saltena-pollo";

export type ResultadoGuardado =
  | { aceptado: true; stock: number; pedidoId: number }
  | { aceptado: false; stock: number; motivo: "cantidad-invalida" | "stock-insuficiente" };

export async function obtenerProducto(db: Db, productoId: string) {
  const [producto] = await db.select().from(productos).where(eq(productos.id, productoId));
  return producto ?? null;
}

// Todo o nada: el descuento de stock y el pedido se guardan en la misma transacción.
// El UPDATE condicional solo descuenta si alcanza; si dos pedidos compiten por la
// última salteña, la base de datos deja pasar a uno y el otro no encuentra fila.
export async function guardarPedido(db: Db, productoId: string, cantidad: number): Promise<ResultadoGuardado> {
  return db.transaction(async (tx) => {
    if (!esCantidadValida(cantidad)) {
      const actual = await obtenerProducto(tx, productoId);
      if (!actual) throw new Error(`No existe el producto ${productoId}`);
      return { aceptado: false, stock: actual.stock, motivo: "cantidad-invalida" };
    }

    const [descontado] = await tx
      .update(productos)
      .set({ stock: sql`${productos.stock} - ${cantidad}` })
      .where(and(eq(productos.id, productoId), gte(productos.stock, cantidad)))
      .returning({ stock: productos.stock });

    if (!descontado) {
      const actual = await obtenerProducto(tx, productoId);
      if (!actual) throw new Error(`No existe el producto ${productoId}`);
      return { aceptado: false, stock: actual.stock, motivo: "stock-insuficiente" };
    }

    const [pedido] = await tx.insert(pedidos).values({ productoId, cantidad }).returning({ id: pedidos.id });
    return { aceptado: true, stock: descontado.stock, pedidoId: pedido.id };
  });
}
