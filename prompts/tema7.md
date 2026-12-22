# Prompts del Tema 7: Integración continua y reporte de resultados

**Momento de IA:** Resumir un reporte con fallos y redactar el mensaje al equipo.

**Qué verifica usted antes de aceptar la respuesta:** Que el resumen no oculta ni inventa fallos.

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot) o GitHub Copilot Free dentro de Visual Studio Code.

## Prompt 7.1: resumir el reporte y redactar el mensaje

```
Actúa como un tester que informa a su equipo.
Necesito: resumir este reporte y redactar un mensaje corto.
Herramienta: reportes de Playwright y de Newman.
Contexto: ejecución del pipeline tras el último cambio.
Datos: [pegue el resumen y los errores, sin datos reales].
Formato: cuántas pasaron, fallaron y fueron inestables;
  cada fallo con su causa probable: ¿prueba o aplicación?
Verifique: ¿los números y los nombres coinciden con el reporte?
```

Qué pegar en «Datos»: los contadores de la parte de arriba del reporte (All, Passed, Failed, Flaky) y, de cada prueba que falló, su nombre y las primeras líneas del error. Si el reporte fuera de un sistema de su empresa, quite antes direcciones internas, usuarios y datos de clientes.

**Comprobación antes de aceptar el resumen:**

| Revise | Cómo se comprueba |
| --- | --- |
| Números | Los contadores del resumen son los mismos del reporte: total, pasaron, fallaron e inestables (flaky). |
| Nombres | Cada prueba que falló aparece con su nombre exacto; ninguna falta y ninguna sobra. |
| Causa | Cada causa se apoya en el error y en la captura del reporte. Si la IA dice «lentitud» o «caída del servidor», busque esa evidencia en el error. |
| ¿Prueba o aplicación? | Localizador viejo o espera mal hecha: problema de la prueba. Pantalla con un error de la tienda: problema de la aplicación. |
| Mensaje | No dice «todo bien» ni «nada urgente» si hay un defecto real por reportar. |

Ejemplo (`practicas/tema7/inicio/resumen-ia.md`): con 2 fallos en el reporte, una respuesta típica informa 1, atribuye el fallo del carrito a la lentitud del sitio y propone un mensaje tranquilo. Corrección: 2 fallos, el carrito por un localizador viejo (prueba) y la compra por el defecto de `problem_user` (aplicación). Solución en `practicas/tema7/solucion/resumen-revisado.md`.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero: [pegue el error]
```

Sirve también para los mensajes de Git (por ejemplo, un `push` rechazado) y para un paso en rojo del pipeline: copie las últimas líneas del registro del paso que falló.

Recuerde: en las pruebas solo se usan los usuarios de demostración que publica la tienda. Nunca pegue usuarios, contraseñas, tokens ni direcciones internas de su empresa.

*Fecha de verificación: 01/12/2026 (con las pruebas del Tema 6 más las dos de `practicas/tema7/inicio`, el reporte muestra 8 pruebas: 6 pasan y 2 fallan, igual que en reintento; sin ellas y con la prueba de accesibilidad, 7 en verde; `npm run test:api` en verde; workflow con actions v7, que usan Node 24; prompts por probar en al menos dos asistentes).*
