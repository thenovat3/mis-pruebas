# Práctica del Tema 3: la colección con sus primeras pruebas

Se parte de seis peticiones ya creadas y se les agregan los scripts que guardan variables y las aserciones. La práctica no se califica ni se entrega: al final de cada parte, el Manual Práctico describe el resultado esperado para que usted lo compruebe.

## Archivos

- `inicio/restful-booker.postman_collection.json`: las seis peticiones, de la `00` a la `05`, sin aserciones (solo la `00` trae su prueba). Impórtela en Postman junto con el entorno `api/entornos/restful-booker.postman_environment.json`.
- `solucion/restful-booker.postman_collection.json`: la colección terminada, con las 11 aserciones en verde. Es la misma que queda en `api/colecciones/`.

## Pasos

1. **Importar la colección y el entorno.** Importe los dos archivos, elija el entorno **Restful-Booker** y envíe la `00`: responde `201 Created` con su prueba en verde.
2. **Guardar valores en variables.** En **Scripts > Post-response**, la `01` guarda `bookingId` y la `04` guarda `token`. Compruebe en el entorno que ambas variables tienen valor.
3. **Escribir las aserciones.** Cuatro en la `02` (código, campos, tipo del precio y tiempo), una en la `03` (404) y una en la `05` (403).
4. **Romper las aserciones a propósito.** Cambie `'totalprice'` por `'xyz'` y compruebe que la prueba se pone en rojo. Pruebe la aserción de la IA `pm.expect(reserva.total).to.not.be.null` y vea que sigue en verde aunque cambie `total` por `xyz`. Pida aserciones con el prompt 3.2 de `prompts/tema3.md` y rompa cada una antes de aceptarla.
5. **Ejecutar la colección completa.** Guarde las pestañas y use **Run**: seis peticiones, 11 pruebas aprobadas y 0 fallidas.

| Petición | Qué verifica | Guarda |
| --- | --- | --- |
| 00 - Comprobar que la API está en línea | 201 | — |
| 01 - Listar reservas | 200 y que es una lista | `bookingId` |
| 02 - Consultar una reserva | 200, campos, tipos y tiempo | — |
| 03 - Consultar una que no existe | 404 | — |
| 04 - Pedir token | 200 y que trae un token | `token` |
| 05 - Borrar sin token | 403 | — |

El código de cada paso, las imágenes de referencia y la sección «Si algo falla» están en el **Manual Práctico del Tema 3**.
