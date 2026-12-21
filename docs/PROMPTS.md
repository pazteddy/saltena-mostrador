# Cuatro prompts para la sesión 5

Pégalos de uno en uno en Claude Code. Lee la respuesta y revisa el diff entre pasos. Si necesitas retomar, dile a Claude en qué punto estás y qué prueba ya pasó; no repitas todo a ciegas.

## P1 · Revisa antes de editar
> Lee `docs/ESPECIFICACION.md` y `CLAUDE.md`. En modo plan, propón pasos pequeños para implementar y probar la regla de stock. Señala supuestos y archivos a tocar. No edites archivos todavía.

**Verifica:** función y tests separados de la UI. No hay edición ni integraciones nuevas.

## P2 · Congela la regla con pruebas
> Implementa una función pura para calcular el stock restante con Vitest. Prueba 2 de 10, 10 de 10, 11 de 10, y cantidades 0, negativas o fraccionarias. Si el pedido falla, el stock no cambia. No hagas interfaz todavía. Ejecuta `npm test` y muestra el resultado.

**Verifica:** con 10 disponibles, la regla admite 10 y rechaza 11. Examina los mensajes de error, no solo el color verde.

## P3 · Conecta la pantalla
> Conecta la regla a una pantalla de mostrador: 10 salteñas de pollo, campo cantidad, botón Registrar y un mensaje de resultado. Usa estado en memoria. Conserva el stock cuando rechaces un pedido. No agregues base de datos ni autenticación. Verifica que 2 de 10 deje 8.

**Verifica:** tras cargar la página, pide 11, luego 2; el primer intento conserva 10 y el segundo deja 8. Recarga antes de comprobar el límite exacto de 10.

## P4 · Revisa y deja evidencia
> Revisa el diff frente a la especificación. Ejecuta `npm test` y `npm run build`. Señala lo que no comprobaste y qué validar manualmente. No hagas commit, push ni despliegue.

**Verifica:** revisa el diff y comprueba una vez la pantalla. Deja por escrito qué falta para la siguiente sesión.
