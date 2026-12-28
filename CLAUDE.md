# Mostrador de la salteñería · sesión 7

- Antes de editar, lee [la especificación](docs/ESPECIFICACION.md) y explícame el plan.
- Prueba primero: cada caso de aceptación tiene su prueba, y la prueba se escribe y se ve fallar antes de implementar. No cambies una prueba para que pase; si crees que está mal, detente y explícame por qué.
- La validación de cantidad sigue en `lib/stock.ts`, como función pura. El acceso a datos va en `lib/pedidos.ts`; los componentes no escriben SQL.
- Pedidos y stock viven en PostgreSQL (Supabase) con Drizzle ORM. El esquema está en `lib/db/schema.ts`; la conexión usa `DATABASE_URL`.
- Nunca leas, imprimas ni subas `.env.local`. Si falta una variable, dime cuál.
- Todo cambio de stock va en la misma transacción que el cambio del pedido, con un UPDATE condicional (`stock >= cantidad` al pedir, `estado = 'activo'` al cancelar). Nunca leas primero y escribas después.
- Un pedido cancelado no se borra: cambia su estado.
- Las pruebas usan PGlite con las migraciones de `drizzle/`. No conectes los tests a Supabase.
- Genera migraciones con `npm run db:generate`; no edites el SQL a mano. `npm run db:migrate` y `npm run db:seed` los ejecuto yo.
- Sigue `AGENTS.md`: esta versión de Next.js tiene `cacheComponents` activo. Revisa `node_modules/next/dist/docs` antes de usar una API.
- No cambies dependencias sin decir por qué. Informa qué comandos ejecutaste y qué quedó sin verificar.
- No hagas commit, push ni despliegue salvo que te lo pida por separado.
