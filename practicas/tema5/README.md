# Práctica del Tema 5: pruebas de interfaz con Playwright sobre SauceDemo

Se escriben tres archivos de pruebas en `ui/tests/`: el inicio de sesión (usuario válido y usuario bloqueado), el carrito grabado con codegen y la compra generada con IA y revisada. La práctica no se califica ni se entrega: al final de cada parte, el Manual Práctico describe el resultado esperado para que usted lo compruebe.

## Archivos

- `inicio/carrito-grabado.spec.js`: la grabación de codegen del carrito, sin revisar. Úsela solo si codegen no abre en su equipo: cópiela a `ui/tests/carrito.spec.js` y revísela como indica la Parte 2.
- `inicio/compra-ia.spec.js`: una propuesta real de un asistente de IA para la compra, sin revisar. Úsela si su asistente no responde o si su propuesta pasó a la primera y quiere practicar la revisión. Al ejecutarla falla: espera el texto de una versión vieja de la tienda.
- `solucion/login.spec.js`, `solucion/carrito.spec.js` y `solucion/compra.spec.js`: las tres pruebas terminadas, para comparar.

## Pasos

1. **Escribir las pruebas de inicio de sesión.** Cree `ui/tests/login.spec.js` con las dos pruebas y ejecute `npm run test:ui`: `3 passed`.
2. **Grabar el carrito con codegen.** Ejecute `npx playwright codegen https://www.saucedemo.com`, entre con `standard_user` / `secret_sauce`, agregue la mochila y abra el carrito. Pegue el código en `ui/tests/carrito.spec.js` y revíselo: `require`, nombre claro, `goto('/')`, sin los clics de más y con tres aserciones (contador en `1`, página del carrito y nombre de la mochila). `npm run test:ui`: `4 passed`.
3. **Generar la compra con IA y revisarla.** Use el prompt 5.1 de `prompts/tema5.md`, guarde la respuesta en `ui/tests/compra.spec.js` y ejecútela. Corrija el texto final con el de la pantalla (`Thank you for your order!`), agregue la aserción `Total: $32.39` y rómpala con `$0.00` para verla fallar. `npm run test:ui`: `5 passed`.
4. **Leer el reporte y ver fallar una prueba.** Abra el reporte con `npm run reporte:ui`. Cambie el `'1'` del contador del carrito por `'2'`: `1 failed` con `Expected: "2"` y `Received: "1"`. Vuelva a `'1'`: `5 passed`.

| Archivo en `ui/tests/` | Pruebas | Qué verifica |
| --- | --- | --- |
| `humo.spec.js` | 1 | La tienda abre (ya estaba) |
| `login.spec.js` | 2 | El usuario válido llega al catálogo; el bloqueado ve el mensaje de error y no entra |
| `carrito.spec.js` | 1 | Contador en 1, página del carrito y la mochila en el carrito |
| `compra.spec.js` | 1 | Total de $32.39 y mensaje final de la compra |

El código de cada paso, las imágenes de referencia y la sección «Si algo falla» están en el **Manual Práctico del Tema 5**.
