---
name: revisar-cambio
description: Revisa el cambio actual frente a la especificación, ejecuta pruebas, tipos, lint y build, y entrega un informe. Úsala antes de pedir un commit.
disable-model-invocation: true
argument-hint: "[foco opcional, por ejemplo: cancelar pedidos]"
---

Revisa el cambio actual del repositorio. Foco indicado por quien lo pide: $ARGUMENTS

1. Mira `git status` y `git diff` (incluye los archivos nuevos). Compara el cambio con `docs/ESPECIFICACION.md` y con las reglas de `CLAUDE.md`. Si hay foco, empieza por ahí.
2. Ejecuta, en este orden, y anota el resultado de cada uno: `npm test`, `npm run typecheck`, `npm run lint` y `npm run build`.
3. Comprueba que:
   - cada caso de aceptación de la especificación tiene su prueba;
   - ninguna prueba se cambió solo para que pase;
   - los componentes de `app/` no tienen SQL ni llaman a la base directamente: usan `lib/`;
   - todo cambio de stock va en la misma transacción que el cambio del pedido, con un UPDATE condicional;
   - `.env.local` no aparece en `git status`. Nunca abras ni imprimas `.env.local`.
4. No corrijas nada por tu cuenta. Si encuentras un problema, descríbelo y propón el arreglo.

Termina con un informe breve en español:

- **Ejecuté:** cada comando y si pasó o falló.
- **Problemas:** ordenados por importancia, con archivo y línea.
- **Sin comprobar:** lo que no pudiste verificar (por ejemplo, Supabase real o dos cajas al mismo tiempo en Postgres real).

Nunca hagas commit, push ni despliegue.
