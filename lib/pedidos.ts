import { and, desc, eq, gte, sql } from "drizzle-orm";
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

export type ResultadoCancelacion =
  | { cancelado: true; stock: number }
  | { cancelado: false; motivo: "id-invalido" | "no-existe" | "ya-cancelado" };

export function esNumeroDePedidoValido(pedidoId: number): boolean {
  return Number.isSafeInteger(pedidoId) && pedidoId > 0;
}

// Cancelar es el espejo de pedir: el cambio de estado y la devolución del stock van en la
// misma transacción. El UPDATE condicional (estado = 'activo') es el candado: si dos cajas
// cancelan a la vez, la base de datos deja pasar a una y la otra ya no encuentra el pedido activo.
export async function cancelarPedido(db: Db, pedidoId: number): Promise<ResultadoCancelacion> {
  if (!esNumeroDePedidoValido(pedidoId)) return { cancelado: false, motivo: "id-invalido" };

  return db.transaction(async (tx) => {
    const [cancelado] = await tx
      .update(pedidos)
      .set({ estado: "cancelado", canceladoEn: sql`now()` })
      .where(and(eq(pedidos.id, pedidoId), eq(pedidos.estado, "activo")))
      .returning({ productoId: pedidos.productoId, cantidad: pedidos.cantidad });

    if (!cancelado) {
      const [existe] = await tx.select({ id: pedidos.id }).from(pedidos).where(eq(pedidos.id, pedidoId));
      return { cancelado: false, motivo: existe ? "ya-cancelado" : "no-existe" };
    }

    const [devuelto] = await tx
      .update(productos)
      .set({ stock: sql`${productos.stock} + ${cancelado.cantidad}` })
      .where(eq(productos.id, cancelado.productoId))
      .returning({ stock: productos.stock });

    if (!devuelto) throw new Error(`No existe el producto ${cancelado.productoId}`);
    return { cancelado: true, stock: devuelto.stock };
  });
}

export async function listarPedidos(db: Db, limite = 10) {
  return db
    .select({
      id: pedidos.id,
      cantidad: pedidos.cantidad,
      estado: pedidos.estado,
      creadoEn: pedidos.creadoEn,
    })
    .from(pedidos)
    .orderBy(desc(pedidos.id))
    .limit(limite);
}
