import { sql } from "drizzle-orm";
import { check, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const productos = pgTable(
  "productos",
  {
    id: text("id").primaryKey(),
    nombre: text("nombre").notNull(),
    stock: integer("stock").notNull(),
  },
  (tabla) => [check("stock_no_negativo", sql`${tabla.stock} >= 0`)],
).enableRLS();

export const pedidos = pgTable(
  "pedidos",
  {
    id: serial("id").primaryKey(),
    productoId: text("producto_id").notNull().references(() => productos.id),
    cantidad: integer("cantidad").notNull(),
    creadoEn: timestamp("creado_en", { withTimezone: true }).notNull().defaultNow(),
    estado: text("estado", { enum: ["activo", "cancelado"] }).notNull().default("activo"),
    canceladoEn: timestamp("cancelado_en", { withTimezone: true }),
  },
  (tabla) => [
    check("cantidad_positiva", sql`${tabla.cantidad} > 0`),
    check("estado_valido", sql`${tabla.estado} in ('activo', 'cancelado')`),
  ],
).enableRLS();
