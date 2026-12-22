# Prompts del Tema 6: Page Object Model y pruebas híbridas

**Momento de IA:** Reparar un localizador roto y reorganizar las pruebas en Page Objects.

**Qué verifica usted antes de aceptar la respuesta:** Que la prueba reparada o reorganizada sigue verificando lo mismo.

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot) o GitHub Copilot Free dentro de Visual Studio Code.

## Prompt 6.1: reparar la prueba del carrito

```
Actúa como un tester con experiencia en Playwright.
Necesito: reparar esta prueba sin cambiar lo que verifica.
Herramienta: Playwright con JavaScript (require, no import).
Contexto: la prueba pasaba; hoy no encuentra el botón de la mochila.
Datos: [pegue la prueba y el error copiado del reporte].
Formato: solo las líneas que cambian y por qué.
Verifique: ¿las aserciones son las mismas? ¿Falla cuando debe?
```

**Comprobación antes de aceptar la reparación:**

| Revise | Cómo se comprueba |
| --- | --- |
| Localizador | Que no busque por posición (`.first()`, `.nth(…)`) ni por clase. Con `npx playwright codegen https://www.saucedemo.com`, señale el botón de la mochila y compare: su atributo real es `add-to-cart-sauce-labs-backpack`. |
| Pausas | Que no agregue `waitForTimeout(…)`. Playwright ya espera solo. |
| Aserciones | Las mismas tres que antes: contador en `1`, página del carrito y nombre de la mochila. |
| Falla cuando debe | Cambie el `'1'` del contador por `'2'` y compruebe que se pone en rojo. Después, vuelva a `'1'`. |

Ejemplo (`practicas/tema6/inicio/reparacion-ia.spec.js`): una propuesta típica busca «el primer botón Add to cart» con `.first()` y agrega una pausa de 3 segundos. Pasa en verde porque hoy la mochila es el primer producto del catálogo, pero si cambia el orden agrega otro producto. Corrección: el atributo real del botón y sin pausa.

## Prompt 6.2: reorganizar las pruebas con Page Object Model

```
Actúa como un tester con experiencia en Playwright.
Necesito: reorganizar estas pruebas con Page Object Model.
Herramienta: Playwright con JavaScript (require, no import).
Contexto: una clase por pantalla en ui/pages; los expect, en
  las pruebas; mismos nombres de prueba y mismas aserciones.
Datos: [pegue login.spec.js, carrito.spec.js y compra.spec.js].
Formato: un archivo por Page Object y las pruebas reescritas.
Verifique: ¿mismas pruebas, mismos nombres, mismas aserciones?
```

**Comprobación antes de aceptar la reorganización:**

| Revise | Cómo se comprueba |
| --- | --- |
| Verificaciones a la vista | Ningún `expect` dentro de los archivos de `ui/pages/`. Si la IA creó métodos como `verificarCarrito()`, devuelva esas aserciones a la prueba. |
| Nombres | Cada `test('…')` conserva el nombre del Tema 5; así el reporte se lee igual. |
| Cantidad | `npm run test:ui` muestra el mismo número de pruebas que antes de reorganizar, y cada prueba tiene las mismas aserciones. |
| Falla cuando debe | Cambie el total esperado de la compra por `Total: $0.00` y compruebe que se pone en rojo. Después, vuelva a `Total: $32.39`. |

Ejemplo (`practicas/tema6/inicio/reorganizacion-ia/`): la propuesta movió dos aserciones del carrito a un método `verificarCarrito()` de `CartPage.js` y renombró la prueba como «carrito funciona». Todo pasa en verde, pero la prueba ya no muestra qué comprueba.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: en las pruebas solo se usan los usuarios de demostración que publica la tienda. Nunca pegue usuarios, contraseñas ni pantallas internas de su empresa.

*Fecha de verificación: 30/11/2026 (las seis pruebas de `ui/tests` en verde con la solución, estables al repetirlas; la prueba rota falla por tiempo agotado y la propuesta de reparación pasa con `.first()`, como se describe; prompts por probar en al menos dos asistentes).*
