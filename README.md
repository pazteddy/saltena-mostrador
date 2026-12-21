# Mostrador de la salteñería · Claude Code · sesión 5

La meta es registrar el primer pedido sin prometer más salteñas de las que quedan. El stock se reinicia al recargar. No se necesitan claves ni cuentas de servicios.

- [Especificación y casos de aceptación](docs/ESPECIFICACION.md)
- [Prompts P1–P4](docs/PROMPTS.md)

## Demo desde una carpeta vacía

Necesitas Git, npm, Claude Code y Node.js 22.12+ o 24 LTS.

    mkdir saltena-mostrador
    cd saltena-mostrador
    npx create-next-app@latest .

Elige los valores recomendados (TypeScript, App Router y npm). Solo después copia CLAUDE.md y docs/ desde material-copiable a esta carpeta. Instala Vitest y abre Claude Code:

    npm install -D vitest@4.1.12
    npm pkg set 'scripts.test=vitest run'
    claude

Sigue P1 → P2 → P3 → P4. Tras P3 ejecuta npm run dev y abre http://localhost:3000 o el puerto que muestre la terminal.

## Retomar sin rehacer lo anterior

Con Git, clona el repositorio y parte de la marca de inicio:

    git clone https://github.com/pazteddy/saltena-mostrador.git
    cd saltena-mostrador
    git switch -c practica-s05 sesion-05-inicio
    npm ci
    npm run dev

Sin Git, descarga `saltena-mostrador-sesion-05-inicio.zip`, descomprímelo y, dentro de la carpeta, ejecuta `npm ci` y `npm run dev`.

La marca de inicio tiene Next.js, Vitest y los prompts, pero no la funcionalidad; npm test se usa después de P2. Para ver la solución, en otra copia del repositorio ejecuta `git switch --detach sesion-05-cierre` (o descarga `saltena-mostrador-sesion-05-cierre.zip`). Instala con npm ci y ejecuta npm test, npm run typecheck, npm run build y npm run dev.

Desde la pantalla prueba 11 (rechazado; quedan 10) y luego 2 (aceptado; quedan 8). Recarga, pide 10 (quedan cero) y luego 1 (rechazado; siguen en cero).
