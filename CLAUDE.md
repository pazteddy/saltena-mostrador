# Mostrador de la salteñería · sesión 6

- Antes de editar, lee [la especificación](docs/ESPECIFICACION.md) y explícame el plan.
- La validación de cantidad sigue en `lib/stock.ts`, como función pura. El acceso a datos va en `lib/pedidos.ts`; los componentes no escriben SQL.
- Pedidos y stock viven en PostgreSQL (Supabase) con Drizzle ORM. El esquema está en `lib/db/schema.ts`; la conexión usa `DATABASE_URL`.
- Nunca leas, imprimas ni subas `.env.local`. Si falta una variable, dime cuál.
- El descuento de stock y el pedido se guardan en la misma transacción. Descuenta con un UPDATE condicional (`stock >= cantidad`), no leyendo primero y escribiendo después.
- Las pruebas usan PGlite con las migraciones de `drizzle/`. No conectes los tests a Supabase.
- Genera migraciones con `npm run db:generate`; no edites el SQL a mano. `npm run db:migrate` y `npm run db:seed` los ejecuto yo.
- Sigue `AGENTS.md`: esta versión de Next.js tiene `cacheComponents` activo. Revisa `node_modules/next/dist/docs` antes de usar una API.
- No cambies dependencias sin decir por qué. Informa qué comandos ejecutaste y qué quedó sin verificar.
- No hagas commit, push ni despliegue salvo que te lo pida por separado.
