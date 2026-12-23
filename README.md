# Mostrador de la salteñería · Claude Code · sesión 6

La meta es que el pedido se guarde: el stock y los pedidos viven en PostgreSQL (Supabase), sobreviven a la recarga y nunca se vende más de lo que hay.

- [Especificación y casos de aceptación](docs/ESPECIFICACION.md)
- [Prompts P1–P4](docs/PROMPTS.md)

Necesitas Git, Node.js 22.12+ o 24 LTS, Claude Code y una cuenta gratuita en [supabase.com](https://supabase.com) («Continue with GitHub»).

## 1. Parte de la marca de inicio

Si ya clonaste el repositorio en la sesión 5:

    cd saltena-mostrador
    git fetch --tags
    git switch -c practica-s06 sesion-06-inicio
    npm ci

Si es tu primera vez:

    git clone https://github.com/pazteddy/saltena-mostrador.git
    cd saltena-mostrador
    git switch -c practica-s06 sesion-06-inicio
    npm ci

Sin Git, descarga `saltena-mostrador-sesion-06-inicio.zip`, descomprímelo y ejecuta `npm ci` dentro de la carpeta.

La marca de inicio trae la solución de la sesión 5, Drizzle, el driver de Postgres, PGlite para las pruebas, `drizzle.config.ts`, el script de datos iniciales y los prompts. No trae el esquema ni la conexión: eso lo construimos hoy.

## 2. Crea la base en Supabase

1. En Supabase crea un proyecto nuevo: nombre `saltena-mostrador`, región South America (São Paulo). Guarda la contraseña de la base.
2. Pulsa **Connect** y copia la cadena **Session pooler** (puerto 5432).
3. Copia el archivo de ejemplo y pega la cadena, con tu contraseña en lugar de `[YOUR-PASSWORD]`:

        cp .env.example .env.local

`.env.local` no se sube a Git, y `.claude/settings.json` le impide a Claude Code abrirlo con su herramienta de lectura. Igual, nunca pegues la cadena en el chat. Si tu contraseña tiene símbolos como `@` o `#`, cámbiala en Supabase por una con letras y números.

## 3. Comandos de la sesión

    npm test              # pruebas con PGlite, sin Supabase
    npm run db:generate   # crea la migración SQL desde el esquema
    npm run db:migrate    # aplica la migración en Supabase
    npm run db:seed       # deja 10 salteñas y ningún pedido
    npm run dev           # abre http://localhost:3000

## Solución

En otra copia del repositorio ejecuta `git switch --detach sesion-06-cierre` (o descarga `saltena-mostrador-sesion-06-cierre.zip`). Crea `.env.local`, ejecuta `npm ci`, `npm run db:migrate`, `npm run db:seed` y `npm run dev`.

Desde la pantalla pide 11 (rechazado; quedan 10) y luego 2 (aceptado; quedan 8). Recarga: siguen 8. Abre otra pestaña: también ve 8.
