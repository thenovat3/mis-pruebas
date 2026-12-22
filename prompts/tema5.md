# Prompts del Tema 5: Automatización de UI con Playwright

**Momento de IA:** Generar una prueba de Playwright desde una descripción.

**Qué verifica usted antes de aceptar la respuesta:** Que los localizadores existen y que la prueba falla cuando debe.

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot) o GitHub Copilot Free dentro de Visual Studio Code.

## Prompt 5.1: generar la prueba de compra

```
Actúa como un tester con experiencia en Playwright.
Necesito: una prueba que compre la mochila en SauceDemo:
  entrar, agregar al carrito, completar datos y finalizar.
Herramienta: Playwright con JavaScript (require, no import).
Contexto: tienda pública de práctica; baseURL ya configurada.
Datos: usuario de demostración standard_user / secret_sauce.
Formato: solo el código, con aserciones del resultado.
Verifique: ¿cada localizador existe? ¿La prueba falla cuando debe?
```

**Comprobación: ejecutar antes de aceptar.** Guarde la respuesta en `ui/tests/compra.spec.js`, ejecute `npm run test:ui` y revise:

| Revise | Cómo se comprueba |
| --- | --- |
| Localizadores | En el reporte (`npm run reporte:ui`), todos los pasos de la prueba están en verde hasta la última aserción. Un localizador que no existe deja la prueba esperando hasta que se agota el tiempo. |
| Textos esperados | Cada texto de una aserción es el que muestra la tienda hoy. El reporte muestra lo esperado (Expected) y lo recibido (Received). |
| Aserciones | La prueba verifica el resultado, no solo hace clics: agregue la del total, `Total: $32.39`, si la IA no la propuso. |
| Falla cuando debe | Cambie un valor esperado (por ejemplo, `Total: $0.00`) y compruebe que la prueba se pone en rojo. Después, vuelva al valor correcto. |
| Forma del repositorio | Primera línea con `require`, `page.goto('/')` y un nombre de prueba que diga qué comprueba. |

Ejemplo real (`practicas/tema5/inicio/compra-ia.spec.js`): un asistente propuso una prueba con todos los pasos en orden y localizadores por id (`#checkout`, `#finish`) que sí existen, pero esperaba el texto `THANK YOU FOR YOUR ORDER`, de una versión vieja de SauceDemo. La tienda hoy muestra `Thank you for your order!` y la prueba falla. Corrección: el texto real y la aserción del total.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: en las pruebas solo se usan los usuarios de demostración que publica la tienda. Nunca pegue usuarios, contraseñas ni pantallas internas de su empresa.

*Fecha de verificación: 29/11/2026 (las cinco pruebas de `ui/tests` en verde con la solución; la propuesta de la IA falla en el texto final, como se describe; prompt por probar en al menos dos asistentes).*
