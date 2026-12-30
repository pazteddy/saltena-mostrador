# Cinco prompts para la sesión 7

Pégalos de uno en uno en Claude Code (en GitHub, usa el botón de copiar de cada bloque). Lee la respuesta y revisa el diff entre pasos. Los comandos que tocan Supabase (`npm run db:migrate` y `npm run db:seed`) los ejecutas tú.

## P1 · Casos antes que código

```text
Lee `docs/ESPECIFICACION.md`, `CLAUDE.md` y `AGENTS.md`. En modo plan, propón cómo cancelar un pedido: qué cambia en el esquema, una función `cancelarPedido` que devuelva el stock en la misma transacción y la lista de pruebas que escribirás primero, una por cada caso de aceptación. Explica cómo evitas que cancelar dos veces devuelva el stock dos veces, aunque dos cajas cancelen a la vez. No edites archivos todavía.
```

**Verifica:** hay una prueba por cada fila de la tabla. Para cancelar, el plan usa un UPDATE condicional sobre `estado = 'activo'` dentro de una transacción, no «leer el estado y luego escribir». El pedido cancelado no se borra.

## P2 · Pruebas primero, en rojo

```text
Agrega a `pedidos` la columna `estado` ('activo' o 'cancelado', por defecto 'activo', con un CHECK) y `cancelado_en`, y genera la migración con `npm run db:generate`. Escribe `tests/cancelar.test.ts` con PGlite, una prueba por cada caso de aceptación, y deja en `lib/pedidos.ts` una función `cancelarPedido` que solo lance el error «sin implementar». Ejecuta `npm test` y muestra que las pruebas nuevas fallan y las 18 anteriores siguen en verde. No implementes todavía.
```

**Verifica:** lee las pruebas antes de seguir: ellas son el contrato. ¿Están las 7 filas? ¿Fallan por «sin implementar» y no por un error de escritura? Abre el SQL nuevo de `drizzle/`: agrega columnas, no borra nada.

## P3 · Implementa hasta verde

```text
Implementa `cancelarPedido` en `lib/pedidos.ts` sin cambiar las pruebas. Marca el pedido como cancelado con un UPDATE condicional (`estado = 'activo'`) y devuelve el stock en la misma transacción. Ejecuta `npm test` hasta que todo esté en verde. Si crees que una prueba está mal, detente y explícame por qué en lugar de cambiarla.
```

**Verifica:** `git diff tests/` no muestra cambios después de P2. Todo en verde. Luego ejecuta tú `npm run db:migrate` y mira en Supabase las columnas nuevas de `pedidos`.

## P4 · La lista de pedidos con botón Cancelar

```text
Muestra debajo del mostrador los últimos 10 pedidos (número, cantidad, hora de La Paz y estado) con un botón Cancelar en los activos, que llama a una Server Action con `cancelarPedido`. Sigue el patrón de `app/actions.ts`, `useActionState` y `<Suspense>`; revisa `node_modules/next/dist/docs` si dudas. Agrega la consulta de pedidos en `lib/pedidos.ts`. No agregues autenticación ni otras tablas.
```

**Verifica:** pide 2 (quedan 8) y cancela ese pedido (vuelven a 10). Abre dos pestañas y cancela el mismo pedido en ambas: la segunda dice «ya estaba cancelado» y el stock no sube.

## P5 · Una skill para revisar cada cambio

```text
Crea una skill de proyecto en `.claude/skills/revisar-cambio/SKILL.md` que reemplace el prompt de revisión que repetimos al final de cada sesión. Solo la invoco yo con `/revisar-cambio` (`disable-model-invocation: true`) y acepta un foco opcional en `$ARGUMENTS`. Pasos: revisar el diff frente a `docs/ESPECIFICACION.md` y `CLAUDE.md`; ejecutar `npm test`, `npm run typecheck`, `npm run lint` y `npm run build`; comprobar que `.env.local` no aparece en `git status` y que los componentes no tienen SQL; terminar con un informe breve de lo que ejecutó, lo que falló y lo que no pudo comprobar. Nunca hace commit, push ni despliegue.
```

Después, en Claude Code:

```text
/revisar-cambio cancelar pedidos
```

**Verifica:** lee el `SKILL.md` como cualquier otro código. Si `/revisar-cambio` no aparece en el menú, sal con `/exit` y vuelve a abrir `claude`. El informe dice qué ejecutó y qué no comprobó, y no hace commit.

## Bonus de la sesión 6 · Inicio de sesión con Supabase Auth (opcional, en casa)

Antes, en Supabase: **Authentication → Users → Add user** para tener un usuario de prueba, y copia la URL del proyecto y la *publishable key* desde **Connect**.

```text
En modo plan, propón cómo agregar inicio de sesión con email y contraseña usando Supabase Auth, sin cambiar cómo guardamos pedidos (Drizzle con DATABASE_URL). Usa @supabase/supabase-js y @supabase/ssr con NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local y .env.example. Revisa en node_modules/next/dist/docs cómo funciona proxy.ts en esta versión y sigue la guía oficial de Supabase para Next.js con SSR. Solo quien inicia sesión ve el mostrador y registra pedidos: comprueba la sesión en el servidor, en la página y en la Server Action, no solo en la pantalla. Agrega /login y un botón para cerrar sesión. Separa la regla «sin sesión no se registra pedido» en una función con su prueba en Vitest. No edites archivos hasta que apruebe el plan.
```

**Verifica:** sin sesión, `/` te lleva a `/login`; con sesión, registras pedidos como antes. Las claves `NEXT_PUBLIC_` son públicas: nunca pongas ahí `DATABASE_URL` ni la *secret key*.
