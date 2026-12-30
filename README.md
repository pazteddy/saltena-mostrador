# Mostrador de la salteñería · Claude Code · sesión 8

Hoy el mostrador sale a internet. Lo despliegas en Vercel con tu base de Supabase, provocas una vista previa que falla y la diagnosticas con los logs y Claude Code. Después vienen las demos de los proyectos finales.

- [Prompts P1–P5](docs/PROMPTS.md)
- La rama `main` es la solución de la sesión 7 (cancelar pedidos y la skill `/revisar-cambio`).

Necesitas Git, Node.js 22.12+ o 24 LTS, Claude Code, tu proyecto de Supabase y una cuenta en [vercel.com](https://vercel.com) creada con GitHub.

## Paso 1 · Tu copia del repositorio

Vercel despliega desde un repositorio tuyo, por eso hoy trabajas en un fork.

1. En GitHub pulsa **Fork** y deja marcado «Copy the main branch only».
2. Clona tu fork en una carpeta nueva:

       git clone https://github.com/TU-USUARIO/saltena-mostrador.git saltena-vercel
       cd saltena-vercel
       npm ci

3. Copia tu `.env.local` de la sesión 7 a esta carpeta. Ese archivo es solo para tu computadora: nunca se sube.
4. Abre `claude` y pega P1. Lee la respuesta antes de seguir.

Sin Git: el fork se hace desde la web y Vercel lo importa sin clonarlo, así que puedes hacer el Paso 2. Para el Paso 3 necesitas la copia en tu computadora.

## Paso 2 · Primer despliegue en producción

1. En Vercel: **Add New → Project**, elige tu fork e **Import**.
2. No agregues variables todavía. Pulsa **Deploy**.
3. La build termina en verde. Abre la URL: la página falla. Ve a **Logs** y busca el mensaje en rojo.
4. En Supabase: **Connect → Transaction pooler** (puerto 6543). Copia la cadena y reemplaza `[YOUR-PASSWORD]`. No la pegues en el chat ni la muestres en pantalla.
5. En Vercel: **Settings → Environment Variables**. Nombre `DATABASE_URL`, valor la cadena. Marca **solo Production** y **Sensitive** si aparece. Save.
6. **Deployments → ⋯ → Redeploy**. Un cambio de variables no llega a un despliegue que ya existe.
7. Abre la URL de producción en tu celular, pide 2 salteñas y busca el pedido en el Table Editor de Supabase.

## Paso 3 · Una vista previa con un fallo

1. `git switch -c titulo-sesion-08` y pega P2 en Claude Code.
2. Revisa con P4: `/revisar-cambio título de la sesión 8`.
3. Sube la rama:

       git add -A
       git commit -m "Sesión 8: título del mostrador"
       git push -u origin titulo-sesion-08

4. Vercel crea una **Preview** de tu rama. Ábrela: falla. Copia la línea roja de Logs y pégala en P3.
5. Arregla lo que diga el diagnóstico: edita `DATABASE_URL`, marca también **Preview** y haz **Redeploy** de la vista previa.
6. En GitHub abre un **Pull request** de `titulo-sesion-08` a `main` en tu fork y haz **Merge**. Producción se despliega sola con el título nuevo.

Aquí producción y vista previa comparten la misma base. En un proyecto real, la vista previa usa otra base para no mezclar pedidos.

## Paso 4 · Prepara tu demo

Abre `claude` en la carpeta de tu proyecto final y pega P5. Llega a tu turno con su informe y tu app abierta (URL de Vercel o `npm run dev`).

Tu demo dura 10 minutos: 1 el problema y para quién, 5 la app funcionando con una regla del negocio en acción, 3 una función de `lib/domain` con su prueba y el informe de P5, y 1 de preguntas.

## Problemas frecuentes

- **La build pasa y la página falla:** falta `DATABASE_URL` en ese entorno, o la agregaste y no hiciste Redeploy. El mensaje real está en Logs. El código «ERROR» que muestra la página es el mismo `digest` de la línea del log.
- **La vista previa pide iniciar sesión en Vercel:** es la protección estándar de las vistas previas. La URL de producción sí es pública.
- **«Max client connections reached» o «too many clients»:** estás usando Session pooler en Vercel. Cambia `DATABASE_URL` por la cadena Transaction pooler y haz Redeploy.
- **«relation "pedidos" does not exist» o «column estado does not exist»:** a tu Supabase le faltan migraciones. Desde tu carpeta, con el `.env.local` de Session pooler: `npm run db:migrate` y `npm run db:seed`.
- **Vercel no muestra tu fork al importar:** **Adjust GitHub App Permissions** y dale acceso a tu repositorio `saltena-mostrador`.
- **Supabase dice Paused:** pulsa Restore y espera un par de minutos.

## Después del curso · despliega tu proyecto final

1. Pega P1 en la carpeta de tu proyecto final.
2. Importa su repositorio en Vercel y agrega tus variables en Production y Preview.
3. Si usas Supabase, ejecuta tus migraciones desde tu computadora antes de abrir la URL.
4. Trabaja siempre igual: especificación, plan, prueba primero, implementar, `/revisar-cambio`, rama, Pull request y despliegue.
