# Mostrador de la salteñería · sesión 7: cancelar sin regalar salteñas

**Usuario:** una persona atiende el mostrador. Un cliente se arrepiente y hay que cancelar su pedido para que esas salteñas se puedan vender a otro.

**Lo que ya funciona (sesión 6):** el stock y los pedidos viven en PostgreSQL (Supabase). Pedir descuenta el stock y guarda el pedido en la misma transacción, y nunca se vende más de lo que hay.

**Entrega de hoy:** cancelar un pedido devuelve sus salteñas al stock **una sola vez**. La pantalla muestra los últimos pedidos con un botón para cancelar los activos.

## Regla
- Un pedido está `activo` o `cancelado`. Todo pedido nuevo nace `activo`.
- Cancelar un pedido activo lo marca como cancelado, guarda la hora y devuelve su cantidad al stock, juntos: o pasan las dos cosas, o ninguna.
- Un pedido cancelado no se borra y no se puede volver a cancelar. Cancelar dos veces (doble clic, dos pestañas o dos cajas a la vez) devuelve el stock una sola vez.
- El número de pedido es un entero positivo. Un número inválido o que no existe no cambia nada.

## Datos
- `productos`: id, nombre, stock (nunca negativo). Sin cambios.
- `pedidos`: id, producto, cantidad (mayor que cero), fecha de creación, **estado** (`activo` o `cancelado`, por defecto `activo`) y **fecha de cancelación** (vacía mientras esté activo).

## Casos de aceptación

| Antes | Acción | Esperado |
| --- | --- | --- |
| Stock 8; pedido #1 de 2, activo | Cancelar #1 | Cancelado; stock 10; el pedido #1 sigue guardado con estado `cancelado` y su hora |
| Stock 10; pedido #1 ya cancelado | Cancelar #1 otra vez | Rechazado: «ya estaba cancelado»; stock 10 |
| Stock 10; no existe el pedido #99 | Cancelar #99 | Rechazado: «no existe»; nada cambia |
| Stock 8; pedido #1 activo | Cancelar #0, #−1, #1.5 o vacío | Rechazado: «número inválido»; nada cambia |
| Stock 8; pedido #1 de 2, activo; falla al devolver el stock | Cancelar #1 | Error; el pedido sigue `activo`; stock 8 |
| Stock 8; pedido #1 de 2, activo | Dos cajas cancelan #1 a la vez | Una cancela y la otra recibe «ya estaba cancelado»; stock 10 |
| Stock 0; pedido #1 de 10, activo | Cancelar #1 y pedir 10 | Ambos aceptados; stock 0 |

Compara esta tabla con los tres casos que escribiste de tarea. ¿Cuál se te había escapado?

## Cómo se prueba
- Primero las pruebas: cada fila de la tabla es una prueba en `tests/cancelar.test.ts`, con PGlite y las mismas migraciones que Supabase. Se ven fallar antes de implementar.
- Las 18 pruebas de las sesiones 5 y 6 siguen en verde.
- PGlite ejecuta las transacciones una detrás de otra. La prueba de las dos cajas comprueba la regla; en Postgres real la protege el UPDATE condicional sobre `estado`.
- A mano: pide 2 (quedan 8), cancela ese pedido (vuelven a 10). Abre dos pestañas, cancela en una y luego en la otra: la segunda dice «ya estaba cancelado» y el stock sigue en 10.

**Fuera de hoy:** cancelar una parte de un pedido, reembolsos, despliegue (sesión 8), cuentas, varios productos, pagos, WhatsApp y delivery.
