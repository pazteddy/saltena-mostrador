# Cuatro prompts para la sesión 6

Pégalos de uno en uno en Claude Code (en GitHub, usa el botón de copiar de cada bloque). Lee la respuesta y revisa el diff entre pasos. Los comandos que tocan Supabase (`npm run db:migrate` y `npm run db:seed`) los ejecutas tú.

## P1 · Planifica antes de tocar la base

```text
Lee `docs/ESPECIFICACION.md`, `CLAUDE.md` y `AGENTS.md`. En modo plan, propón cómo guardar pedidos y stock en Postgres con Drizzle: esquema, migración, una función que descuente y guarde el pedido en una sola transacción, y sus pruebas con PGlite. Explica cómo evitas vender dos veces la última salteña. No edites archivos todavía.
```

**Verifica:** el plan usa un UPDATE condicional dentro de una transacción, no «leer y luego escribir». Las pruebas no se conectan a Supabase.

## P2 · Esquema, migración y pruebas como contrato

```text
Crea el esquema de `productos` y `pedidos` en `lib/db/schema.ts` y genera la migración con `npm run db:generate`. Escribe primero `tests/pedidos.test.ts` con PGlite y las migraciones de `drizzle/`: 2 de 10 deja 8 y guarda un pedido; 11 de 10 se rechaza sin pedido; cantidades inválidas no guardan nada; si falla el insert del pedido, el stock sigue en 10; dos pedidos por la última salteña, solo uno se acepta. Ejecuta `npm test` y muestra que fallan. Después implementa `guardarPedido` en `lib/pedidos.ts` y vuelve a ejecutar `npm test`.
```

**Verifica:** primero rojo, después verde. Abre el SQL de `drizzle/` y comprueba los CHECK de stock y cantidad. Luego ejecuta tú `npm run db:migrate` y `npm run db:seed`, y mira las tablas en Supabase.

## P3 · Conecta la pantalla a la base

```text
Conecta la pantalla a la base de datos: la página lee el stock en cada visita y el botón Registrar llama a una Server Action que usa `guardarPedido`. Revisa en `node_modules/next/dist/docs` cómo se usan `useActionState`, `connection()` y `<Suspense>` en esta versión. Crea la conexión al primer uso para que `npm run build` funcione sin `DATABASE_URL`. No agregues autenticación ni otras tablas.
```

**Verifica:** pide 2, recarga y siguen 8. Abre una segunda pestaña: ve el mismo stock. Pide 11: se rechaza y no aparece un pedido nuevo en Supabase.

## P4 · Revisa y deja evidencia

```text
Revisa el diff frente a la especificación. Ejecuta `npm test`, `npm run typecheck` y `npm run build`. Explica qué pasa si dos personas piden la última salteña a la vez y qué no pudimos comprobar con PGlite. No hagas commit, push ni despliegue.
```

**Verifica:** Claude dice qué ejecutó y qué no comprobó. Antes de la sesión 7, deja el stock en 10 con `npm run db:seed`.

## Bonus · Inicio de sesión con Supabase Auth (opcional, en casa)

Antes, en Supabase: **Authentication → Users → Add user** para tener un usuario de prueba, y copia la URL del proyecto y la *publishable key* desde **Connect**.

```text
En modo plan, propón cómo agregar inicio de sesión con email y contraseña usando Supabase Auth, sin cambiar cómo guardamos pedidos (Drizzle con DATABASE_URL). Usa @supabase/supabase-js y @supabase/ssr con NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local y .env.example. Revisa en node_modules/next/dist/docs cómo funciona proxy.ts en esta versión y sigue la guía oficial de Supabase para Next.js con SSR. Solo quien inicia sesión ve el mostrador y registra pedidos: comprueba la sesión en el servidor, en la página y en la Server Action, no solo en la pantalla. Agrega /login y un botón para cerrar sesión. Separa la regla «sin sesión no se registra pedido» en una función con su prueba en Vitest. No edites archivos hasta que apruebe el plan.
```

**Verifica:** sin sesión, `/` te lleva a `/login`; con sesión, registras pedidos como antes. Las claves `NEXT_PUBLIC_` son públicas: nunca pongas ahí `DATABASE_URL` ni la *secret key*.
