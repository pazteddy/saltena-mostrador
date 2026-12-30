# Mostrador de la salteñería · Claude Code · sesión 7

La meta es cancelar un pedido sin regalar salteñas: cancelar devuelve el stock una sola vez, aunque se pulse dos veces. Trabajamos con prueba primero y terminamos creando una skill de Claude Code para revisar cada cambio.

- [Especificación y casos de aceptación](docs/ESPECIFICACION.md)
- [Prompts P1–P5](docs/PROMPTS.md)

Necesitas Git, Node.js 22.12+ o 24 LTS, Claude Code y tu proyecto de Supabase de la sesión 6.

## 1. Parte de la marca de inicio

Si ya tienes el repositorio:

    cd saltena-mostrador
    git fetch --tags
    git switch -c practica-s07 sesion-07-inicio
    npm ci

Si es tu primera vez:

    git clone https://github.com/pazteddy/saltena-mostrador.git
    cd saltena-mostrador
    git switch -c practica-s07 sesion-07-inicio
    npm ci

Sin Git, descarga `saltena-mostrador-sesion-07-inicio.zip`, descomprímelo y ejecuta `npm ci` dentro de la carpeta.

La marca de inicio es la solución de la sesión 6 con la especificación de cancelar, el `CLAUDE.md` de hoy y los prompts. No cambia ninguna dependencia.

## 2. Tu base de la sesión 6

Copia tu `.env.local` de la sesión 6 a esta carpeta (o créalo desde `.env.example` con la cadena **Session pooler** de Supabase). Si tu proyecto de Supabase no tiene las tablas, ejecuta `npm run db:migrate` y `npm run db:seed`.

Supabase pausa los proyectos gratuitos tras una semana sin uso. Si el tuyo dice *Paused*, pulsa **Restore** y espera un par de minutos.

## 3. Comandos de la sesión

    npm test              # pruebas con PGlite, sin Supabase
    npm run db:generate   # crea la migración SQL desde el esquema
    npm run db:migrate    # aplica la migración en Supabase
    npm run db:seed       # deja 10 salteñas y ningún pedido
    npm run dev           # abre http://localhost:3000

## Solución

En otra copia del repositorio ejecuta `git switch --detach sesion-07-cierre` (o descarga `saltena-mostrador-sesion-07-cierre.zip`). Copia tu `.env.local`, ejecuta `npm ci`, `npm run db:migrate`, `npm run db:seed` y `npm run dev`.

Pide 2 (quedan 8) y cancela ese pedido en la lista (vuelven a 10). Con dos pestañas, cancela el mismo pedido en ambas: la segunda dice «ya estaba cancelado». En Claude Code, escribe `/revisar-cambio` para revisar tu diff.
