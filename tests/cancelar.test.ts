import { PGlite } from "@electric-sql/pglite";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeEach, expect, test } from "vitest";
import type { Db } from "../lib/db";
import * as schema from "../lib/db/schema";
import { cancelarPedido, guardarPedido, listarPedidos, obtenerProducto, PRODUCTO_DEMO } from "../lib/pedidos";

// Una prueba por cada caso de aceptación de docs/ESPECIFICACION.md (sección de la sesión 7).
let cliente: PGlite;
let db: Db;

async function stock() {
  return (await obtenerProducto(db, PRODUCTO_DEMO))?.stock;
}
async function pedido(id: number) {
  const [fila] = await db.select().from(schema.pedidos).where(eq(schema.pedidos.id, id));
  return fila;
}
async function pedirDos() {
  const resultado = await guardarPedido(db, PRODUCTO_DEMO, 2);
  if (!resultado.aceptado) throw new Error("La preparación esperaba un pedido aceptado");
  return resultado.pedidoId;
}

beforeEach(async () => {
  cliente = new PGlite();
  const conexion = drizzle(cliente, { schema });
  await migrate(conexion, { migrationsFolder: "drizzle" });
  db = conexion;
  await db.insert(schema.productos).values({ id: PRODUCTO_DEMO, nombre: "Salteñas de pollo", stock: 10 });
}, 30_000);

test("un pedido nuevo nace activo", async () => {
  const id = await pedirDos();
  expect(await pedido(id)).toMatchObject({ estado: "activo", canceladoEn: null });
});

test("cancelar un pedido activo devuelve el stock y lo guarda como cancelado", async () => {
  const id = await pedirDos();
  expect(await stock()).toBe(8);

  expect(await cancelarPedido(db, id)).toEqual({ cancelado: true, stock: 10 });
  expect(await stock()).toBe(10);
  const fila = await pedido(id);
  expect(fila.estado).toBe("cancelado");
  expect(fila.canceladoEn).toBeInstanceOf(Date);
});

test("cancelar dos veces devuelve el stock una sola vez", async () => {
  const id = await pedirDos();
  await cancelarPedido(db, id);

  expect(await cancelarPedido(db, id)).toEqual({ cancelado: false, motivo: "ya-cancelado" });
  expect(await stock()).toBe(10);
});

test("cancelar un pedido que no existe no cambia nada", async () => {
  const id = await pedirDos();

  expect(await cancelarPedido(db, 99)).toEqual({ cancelado: false, motivo: "no-existe" });
  expect(await stock()).toBe(8);
  expect((await pedido(id)).estado).toBe("activo");
});

test.each([0, -1, 1.5, NaN])("un número de pedido inválido (%s) no cambia nada", async (numero) => {
  const id = await pedirDos();

  expect(await cancelarPedido(db, numero)).toEqual({ cancelado: false, motivo: "id-invalido" });
  expect(await stock()).toBe(8);
  expect((await pedido(id)).estado).toBe("activo");
});

test("si falla la devolución del stock, el pedido sigue activo", async () => {
  const id = await pedirDos();
  await cliente.exec(`
    create function falla_devolucion() returns trigger language plpgsql as $$
    begin raise exception 'falla simulada'; end $$;
    create trigger falla_devolucion before update on productos for each row execute function falla_devolucion();
  `);

  await expect(cancelarPedido(db, id)).rejects.toThrow();
  expect(await stock()).toBe(8);
  expect(await pedido(id)).toMatchObject({ estado: "activo", canceladoEn: null });
});

test("dos cajas cancelan el mismo pedido a la vez: solo una devuelve el stock", async () => {
  const id = await pedirDos();

  const resultados = await Promise.all([cancelarPedido(db, id), cancelarPedido(db, id)]);
  expect(resultados.filter((r) => r.cancelado)).toHaveLength(1);
  expect(resultados).toContainEqual({ cancelado: false, motivo: "ya-cancelado" });
  expect(await stock()).toBe(10);
});

test("lo cancelado se puede volver a vender", async () => {
  const pedidoGrande = await guardarPedido(db, PRODUCTO_DEMO, 10);
  if (!pedidoGrande.aceptado) throw new Error("La preparación esperaba un pedido aceptado");
  expect(await stock()).toBe(0);

  expect(await cancelarPedido(db, pedidoGrande.pedidoId)).toEqual({ cancelado: true, stock: 10 });
  expect(await guardarPedido(db, PRODUCTO_DEMO, 10)).toMatchObject({ aceptado: true, stock: 0 });
});

test("la lista muestra los últimos pedidos primero, con su estado", async () => {
  const primero = await pedirDos();
  const segundo = await pedirDos();
  await cancelarPedido(db, primero);

  const lista = await listarPedidos(db, 10);
  expect(lista.map((p) => [p.id, p.estado])).toEqual([
    [segundo, "activo"],
    [primero, "cancelado"],
  ]);
  expect(await listarPedidos(db, 1)).toHaveLength(1);
});
