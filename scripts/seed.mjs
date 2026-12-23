// Deja la demo como al inicio: 10 salteñas de pollo y ningún pedido.
// Uso: npm run db:seed (lee DATABASE_URL de .env.local)
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL. Copia .env.example a .env.local y pega tu cadena de Supabase.");
  process.exit(1);
}

const sql = postgres(url, { prepare: false, max: 1 });
try {
  await sql.begin(async (tx) => {
    await tx`truncate pedidos restart identity`;
    await tx`
      insert into productos (id, nombre, stock)
      values ('saltena-pollo', 'Salteñas de pollo', 10)
      on conflict (id) do update set nombre = excluded.nombre, stock = excluded.stock`;
  });
  console.log("Listo: 10 salteñas de pollo y 0 pedidos.");
} finally {
  await sql.end();
}
