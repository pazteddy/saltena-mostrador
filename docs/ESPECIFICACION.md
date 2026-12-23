# Mostrador de la salteñería · sesión 6: el pedido se guarda

**Usuario:** una persona atiende el mostrador. Quiere que el stock y los pedidos sigan ahí al recargar, y que dos cajas no vendan la misma salteña.

**Problema de la sesión 5:** el stock vivía en la memoria del navegador. Al recargar volvía a 10, y cada pestaña tenía su propio stock.

**Entrega de hoy:** la misma pantalla, pero el stock y los pedidos se guardan en PostgreSQL (Supabase). Un producto: salteñas de pollo, con 10 al empezar.

## Regla
La cantidad sigue siendo un entero positivo que no supera el stock (la regla de la sesión 5). Si se acepta, se descuenta el stock **y** se guarda el pedido, juntos: o se guardan los dos, o ninguno. Si dos pedidos compiten por las últimas salteñas, nunca se vende más de lo que hay.

## Datos
- `productos`: id, nombre, stock (nunca negativo).
- `pedidos`: id, producto, cantidad (mayor que cero), fecha de creación.

## Casos de aceptación

| Disponible | Pedido | Esperado |
| --- | --- | --- |
| 10 | 2 | Aceptado; quedan 8; 1 pedido guardado; al recargar siguen 8 |
| 10 | 10 | Aceptado; quedan 0 |
| 10 | 11 | Rechazado; quedan 10; ningún pedido |
| 10 | 0, −1, 1.5 o vacío | Rechazado; quedan 10; ningún pedido |
| 10 | 2, pero falla al guardar el pedido | Error; quedan 10; ningún pedido |
| 1 | dos pedidos de 1 al mismo tiempo | Uno aceptado y uno rechazado; quedan 0; 1 pedido |

## Cómo se prueba
- Las pruebas automáticas usan PGlite, un Postgres en memoria, con las mismas migraciones que Supabase.
- PGlite ejecuta las transacciones una detrás de otra. La prueba de la última salteña comprueba la regla, pero no una carrera real; eso lo resuelve el UPDATE condicional en Postgres.
- A mano: pide 2, recarga y confirma 8. Abre dos pestañas y comprueba que ambas ven el mismo stock.

**Fuera de hoy:** cancelar pedidos (sesión 7), despliegue (sesión 8), cuentas, varios productos, pagos, WhatsApp y delivery.
