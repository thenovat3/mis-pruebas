# Práctica del Tema 6: Page Object Model y pruebas híbridas

Se trabaja sobre las pruebas del Tema 5 que ya están en `ui/tests/`: se repara un localizador roto con ayuda de la IA, se crean los Page Objects en `ui/pages/`, se reorganizan las pruebas y se agrega una prueba híbrida. La práctica no se califica ni se entrega: al final de cada parte, el Manual Práctico describe el resultado esperado para que usted lo compruebe.

## Archivos

- `inicio/carrito-roto.spec.js`: la prueba del carrito del Tema 5 con la dirección vieja del botón de la mochila. Simula que la tienda cambió ese botón. Se copia sobre `ui/tests/carrito.spec.js` en la Parte 1.
- `inicio/reparacion-ia.spec.js`: una propuesta típica de un asistente de IA para reparar el carrito, sin revisar. Pasa en verde, pero busca el botón por posición y agrega una pausa fija. Úsela si su asistente no responde o si quiere practicar la revisión.
- `inicio/reorganizacion-ia/`: parte de una reorganización propuesta por un asistente de IA, sin revisar (`CartPage.js` con la verificación escondida y `carrito.spec.js` con otro nombre de prueba). Úsela en la Parte 3 si su asistente no responde.
- `solucion/pages/`: los cuatro Page Objects terminados (`LoginPage.js`, `InventoryPage.js`, `CartPage.js`, `CheckoutPage.js`).
- `solucion/tests/`: las pruebas reorganizadas y la prueba híbrida (`login.spec.js`, `carrito.spec.js`, `compra.spec.js`, `hibrida.spec.js`).

## Pasos

1. **Reparar con IA un localizador roto.** Copie `inicio/carrito-roto.spec.js` sobre `ui/tests/carrito.spec.js` y ejecute `npm run test:ui`: `1 failed` por tiempo agotado. Pida la reparación con el prompt 6.1 de `prompts/tema6.md`, revísela y déjela con el atributo real del botón (`add-to-cart-sauce-labs-backpack`) y las mismas tres aserciones: `5 passed`.
2. **Crear el Page Object de inicio de sesión.** Cree `ui/pages/LoginPage.js` y haga que las dos pruebas de `ui/tests/login.spec.js` lo usen, sin cambiar sus nombres ni sus aserciones: `5 passed`.
3. **Reorganizar el carrito y la compra con IA.** Use el prompt 6.2, cree `InventoryPage.js`, `CartPage.js` y `CheckoutPage.js` en `ui/pages/` y reescriba `carrito.spec.js` y `compra.spec.js`. Revise: los `expect` en las pruebas, los mismos nombres y las mismas aserciones. Rompa una a propósito para verla fallar: `5 passed` al terminar.
4. **Agregar la prueba híbrida.** Cree `ui/tests/hibrida.spec.js`, que prepara la sesión y el carrito sin usar la pantalla y verifica el carrito en pantalla. Ejecute `npm run test:ui` y abra el reporte con `npm run reporte:ui`: `6 passed`.

| Archivo | Qué contiene |
| --- | --- |
| `ui/pages/LoginPage.js` | Usuario, clave, botón Login y mensaje de error; acciones `abrir` y `entrar` |
| `ui/pages/InventoryPage.js` | Botón de la mochila, contador y enlace al carrito |
| `ui/pages/CartPage.js` | Productos del carrito y botón Checkout |
| `ui/pages/CheckoutPage.js` | Datos de envío, total, botón Finish y mensaje final |
| `ui/tests/hibrida.spec.js` | El carrito preparado por detrás se ve en pantalla (1 prueba) |

Al terminar, `ui/tests/` tiene las mismas cinco pruebas del Tema 5, ahora con Page Objects, más la prueba híbrida.

El código de cada paso, las imágenes de referencia y la sección «Si algo falla» están en el **Manual Práctico del Tema 6**.
