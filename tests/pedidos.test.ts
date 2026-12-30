import { PGlite } from "@electric-sql/pglite";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeEach, expect, test } from "vitest";
import type { Db } from "../lib/db";
import * as schema from "../lib/db/schema";
import { guardarPedido, obtenerProducto, PRODUCTO_DEMO } from "../lib/pedidos";

// Postgres en memoria (PGlite) con las mismas migraciones que se aplican en Supabase.
let cliente: PGlite;
let db: Db;

async function stock() {
  return (await obtenerProducto(db, PRODUCTO_DEMO))?.stock;
}
async function totalPedidos() {
  const [fila] = await db.select({ total: count() }).from(schema.pedidos);
  return fila.total;
}

beforeEach(async () => {
  cliente = new PGlite();
  const conexion = drizzle(cliente, { schema });
  await migrate(conexion, { migrationsFolder: "drizzle" });
  db = conexion;
  await db.insert(schema.productos).values({ id: PRODUCTO_DEMO, nombre: "Salteñas de pollo", stock: 10 });
}, 30_000);

test("2 de 10 guarda el pedido y deja 8", async () => {
  const resultado = await guardarPedido(db, PRODUCTO_DEMO, 2);
  expect(resultado).toMatchObject({ aceptado: true, stock: 8 });
  expect(await stock()).toBe(8);
  expect(await totalPedidos()).toBe(1);
});

test("10 de 10 deja 0", async () => {
  expect(await guardarPedido(db, PRODUCTO_DEMO, 10)).toMatchObject({ aceptado: true, stock: 0 });
});

test("11 de 10 se rechaza sin pedido y sin tocar el stock", async () => {
  expect(await guardarPedido(db, PRODUCTO_DEMO, 11)).toEqual({ aceptado: false, stock: 10, motivo: "stock-insuficiente" });
  expect(await stock()).toBe(10);
  expect(await totalPedidos()).toBe(0);
});

test.each([0, -1, 1.5, NaN])("cantidad inválida (%s) no guarda nada", async (cantidad) => {
  expect(await guardarPedido(db, PRODUCTO_DEMO, cantidad)).toEqual({ aceptado: false, stock: 10, motivo: "cantidad-invalida" });
  expect(await totalPedidos()).toBe(0);
});

test("si falla el guardado del pedido, el stock vuelve a 10", async () => {
  await cliente.exec(`
    create function falla_pedido() returns trigger language plpgsql as $$
    begin raise exception 'falla simulada'; end $$;
    create trigger falla_pedido before insert on pedidos for each row execute function falla_pedido();
  `);
  await expect(guardarPedido(db, PRODUCTO_DEMO, 2)).rejects.toThrow();
  expect(await stock()).toBe(10);
  expect(await totalPedidos()).toBe(0);
});

test("dos pedidos compiten por la última salteña: solo uno se acepta", async () => {
  await db.update(schema.productos).set({ stock: 1 });
  const resultados = await Promise.all([guardarPedido(db, PRODUCTO_DEMO, 1), guardarPedido(db, PRODUCTO_DEMO, 1)]);
  expect(resultados.filter((r) => r.aceptado)).toHaveLength(1);
  expect(await stock()).toBe(0);
  expect(await totalPedidos()).toBe(1);
});
