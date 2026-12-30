# Prompts de la sesión 8

Pégalos de uno en uno en Claude Code (en GitHub, usa el botón de copiar de cada bloque) y lee la respuesta antes de seguir. Los pasos en Vercel y en Supabase los haces tú en el panel: Claude no despliega ni ve tus claves.

## P1 · Antes de desplegar

```text
Vamos a desplegar este proyecto en Vercel con la base de Supabase. Sin abrir ni imprimir `.env.local`, dime qué variables de entorno necesita en producción y en qué archivos se leen. Ejecuta `npm test` y `npm run build` y confirma si la build funciona sin `DATABASE_URL`. Explica qué cadena de Supabase conviene para funciones serverless (Session pooler o Transaction pooler) y si `lib/db/index.ts` ya está preparado para ella. No edites archivos ni hagas commit, push o despliegue.
```

**Verifica:** nombra solo `DATABASE_URL`, dice que la build pasa sin ella porque la conexión se crea al primer uso y no abrió `.env.local`.

## P2 · Un cambio pequeño en una rama

Antes: `git switch -c titulo-sesion-08`

```text
Cambia el texto pequeño del encabezado de `app/page.tsx` de «Salteñería · sesión 7» a «Salteñería · sesión 8». No cambies nada más. Ejecuta `npm test` y `npm run build`, y muéstrame el diff. No hagas commit.
```

**Verifica:** el diff tiene una sola línea cambiada en `app/page.tsx`.

## P3 · Diagnostica la vista previa con el log

```text
La vista previa de Vercel de mi rama `titulo-sesion-08` falla al abrirla, pero producción y mi computadora funcionan. En los logs de Vercel aparece esta línea:

[PEGA AQUÍ LA LÍNEA DEL LOG]

Sin editar archivos, explica la causa más probable, por qué falla solo en la vista previa y si el arreglo va en el código o en la configuración de Vercel. Si es configuración, dame los pasos exactos en el panel de Vercel.
```

**Verifica:** el diagnóstico dice que el código está bien y que falta `DATABASE_URL` en el entorno Preview. La línea del log no tiene tu contraseña; la cadena de Supabase nunca se pega en el chat.

## P4 · Revisa con la skill antes de subir

```text
/revisar-cambio título de la sesión 8
```

Después:

```bash
git add -A
git commit -m "Sesión 8: título del mostrador"
git push -u origin titulo-sesion-08
```

## P5 · Prepara tu demo (en tu proyecto final)

```text
Revisa este proyecto frente a la especificación de `docs/` y el `CLAUDE.md`. Ejecuta `npm test`, `npm run typecheck`, `npm run lint` y `npm run build`, y anota el resultado de cada uno. Dime las 3 cosas más importantes que faltan o fallan para la Fase 1, con archivo y línea, y qué no pudiste comprobar. No edites archivos ni hagas commit, push o despliegue.
```

**Verifica:** el informe dice qué comandos ejecutó, qué falló y qué no pudo comprobar. Llévalo a tu demo.

## Bonus de la sesión 6 · Inicio de sesión con Supabase Auth (opcional, en casa)

Antes, en Supabase: **Authentication → Users → Add user** para tener un usuario de prueba, y copia la URL del proyecto y la *publishable key* desde **Connect**.

```text
En modo plan, propón cómo agregar inicio de sesión con email y contraseña usando Supabase Auth, sin cambiar cómo guardamos pedidos (Drizzle con DATABASE_URL). Usa @supabase/supabase-js y @supabase/ssr con NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local y .env.example. Revisa en node_modules/next/dist/docs cómo funciona proxy.ts en esta versión y sigue la guía oficial de Supabase para Next.js con SSR. Solo quien inicia sesión ve el mostrador y registra pedidos: comprueba la sesión en el servidor, en la página y en la Server Action, no solo en la pantalla. Agrega /login y un botón para cerrar sesión. Separa la regla «sin sesión no se registra pedido» en una función con su prueba en Vitest. No edites archivos hasta que apruebe el plan.
```

**Verifica:** sin sesión, `/` te lleva a `/login`; con sesión, registras pedidos como antes. Las claves `NEXT_PUBLIC_` son públicas: nunca pongas ahí `DATABASE_URL` ni la *secret key*.
