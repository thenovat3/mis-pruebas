# Práctica del Tema 4: el flujo completo, con datos y sin abrir Postman

Se parte de la colección del Tema 3 con las peticiones 06 a 09 ya creadas, y se les agregan los scripts, los datos del CSV y la ejecución con Newman.

- `inicio/restful-booker.postman_collection.json`: las diez peticiones; las 06 a 09 sin scripts y la 06 con valores fijos (Ana, 150). Impórtela en Postman junto con el entorno `api/entornos/restful-booker.postman_environment.json`.
- `solucion/restful-booker.postman_collection.json`: la colección completa, con el cuerpo de la 06 en variables. Es la misma que queda en `api/colecciones/`.
- `solucion/reservas.csv`: el archivo de datos revisado (cuatro filas). Es el mismo que queda en `api/datos/`.
- `solucion/reservas_con_error_30feb.csv`: el ejemplo del error de la IA (30 de febrero); con él, Newman marca un fallo y termina con código 1.

| Petición | Qué verifica | Guarda |
| --- | --- | --- |
| 06 - Crear reserva | 200 y los valores enviados (nombre y precio) | `bookingId` |
| 07 - Consultar la reserva creada | 200 y las mismas fechas | — |
| 08 - Borrar la reserva creada | 201, con token (error intencional de la API) | — |
| 09 - Confirmar que ya no existe | 404 | — |

Momento de IA: `prompts/tema4.md` (generar el CSV de datos de prueba). Cada fila se revisa antes de usarla.

**Entrega:** el reporte HTML de `npm run test:api` (`reportes/api/reporte-api.html`) con todo en verde y su archivo `reservas.csv` revisado.

Los pasos están en la Guía de Práctica del Tema 4.
