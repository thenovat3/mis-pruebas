# Resumen revisado contra el reporte

Reporte del pipeline con las dos pruebas preparadas para fallar (si completó el Tema 6): **8 pruebas, 6 pasaron, 2 fallaron, 0 inestables**.

| Prueba que falló | Qué dice el reporte | ¿Prueba o aplicación? | Qué hacer |
| --- | --- | --- | --- |
| agregar la mochila con la dirección vieja del botón | Tiempo agotado esperando `[data-test="add-to-cart-backpack"]`; en la captura, el botón sigue en pantalla | La prueba: el localizador es viejo | Reparar el localizador (`add-to-cart-sauce-labs-backpack`) |
| compra completa con otro usuario (problem_user) | No encuentra el total; en la captura, la tienda muestra «Error: Last Name is required» aunque se escribió el apellido | La aplicación: defecto real de `problem_user` | No tocar la prueba; reportar el defecto |

Lo que corrigió la revisión en el resumen de `inicio/resumen-ia.md`:

1. Fallaron **2** pruebas, no 1: el resumen ocultó la compra con `problem_user`.
2. La causa del carrito **no** es la lentitud: el error dice que no encontró el elemento, y la captura muestra el botón en pantalla.
3. El mensaje «no es urgente» es falso: hay un defecto real que reportar.

**Mensaje para el equipo (revisado)**

> Hola, equipo. El pipeline de hoy terminó con 8 pruebas: 6 pasaron y 2 fallaron, ninguna inestable.
> 1. «agregar la mochila con la dirección vieja del botón»: falla la prueba, no la tienda. Busca el botón de la mochila con un atributo viejo; la reparamos hoy.
> 2. «compra completa con otro usuario (problem_user)»: falla la aplicación. Al pagar, la tienda responde que falta el apellido aunque se escribió. Adjunto la captura del reporte para registrar el defecto.
