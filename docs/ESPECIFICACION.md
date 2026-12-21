# Mostrador de la salteñería

**Usuario:** una persona atiende el mostrador. Quiere saber si puede aceptar un pedido sin prometer más salteñas de las que quedan.

**Entrega de hoy:** una pantalla de Next.js + TypeScript con un solo producto (salteñas de pollo), stock inicial de 10, campo de cantidad, botón «Registrar» y resultado. Sin servicios externos. Al recargar, vuelve a 10: es esperado.

## Regla
La cantidad debe ser un entero positivo y no superar el stock disponible. Si se acepta, se resta esa cantidad. Si se rechaza, la cantidad disponible no cambia y se explica por qué. El campo vacío también se rechaza.

| Disponible | Solicita | Esperado |
| --- | --- | --- |
| 10 | 2 | Aceptado; quedan 8 |
| 10 | 10 | Aceptado; quedan 0 |
| 10 | 11 | Rechazado; quedan 10 |
| 10 | 0, −1, 1.5 o vacío | Rechazado; quedan 10 |
| 0 | 1 | Rechazado; quedan 0 |

**Fuera de hoy:** base de datos, cuentas, pagos, WhatsApp, delivery, cancelación y despliegue. No hay entregas de proyectos individuales.
