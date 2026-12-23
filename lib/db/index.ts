import { drizzle } from "drizzle-orm/postgres-js";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import postgres from "postgres";
import * as schema from "./schema";

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

const globalParaDb = globalThis as unknown as { db?: Db };

// Se crea al primer uso: `npm run build` y `npm test` no necesitan DATABASE_URL.
export function getDb(): Db {
  if (globalParaDb.db) return globalParaDb.db;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Falta DATABASE_URL. Copia .env.example a .env.local y pega tu cadena de Supabase.");
  // prepare: false porque el pooler de Supabase no admite sentencias preparadas.
  const cliente = postgres(url, { prepare: false, max: 5 });
  globalParaDb.db = drizzle(cliente, { schema });
  return globalParaDb.db;
}
