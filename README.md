# Hacia la automatización de pruebas de API y UI con IA

Repositorio de prácticas del curso de posgrado CEDIA.
Instructor: Ing. Geiser Arecio Pérez Rivas.

## Primeros pasos

1. Cree una cuenta gratuita en Postman y otra en un asistente de IA (ChatGPT, Claude, Gemini o Copilot).
2. Instale Node.js (versión LTS), Git, Postman y un editor de código, siguiendo el Manual Práctico del Tema 1. Se recomienda Visual Studio Code; si su computadora tiene poca memoria, sirve un editor liviano como Notepad++ (Windows) o Geany (Windows, macOS y Linux), con los comandos en la terminal del sistema.
3. Descargue `automatizacion-esencial-pruebas.zip` del aula virtual y descomprímalo en **Documentos**. Es el único repositorio del curso: se descomprime una sola vez, en el Tema 1, y todos los temas trabajan en esa misma carpeta.
4. Abra la carpeta en su editor y, en una terminal ubicada en la carpeta, ejecute:

```
npm install
npx playwright install chromium
npm run verificar
```

5. Compruebe que todo funciona:

```
npm run test:ui
```

Debe terminar con `1 passed`. Después, en Postman, envíe un GET a `https://restful-booker.herokuapp.com/ping`: debe responder `201 Created`. Con eso el entorno está listo.

## Estructura

| Carpeta | Contenido | Temas |
| --- | --- | --- |
| `api/colecciones` | Colección de Postman de Restful-Booker (diez peticiones al terminar el Tema 4) | 3, 4 |
| `api/entornos` | Variables del entorno (dirección, reserva y token); se importa en Postman en el Tema 3 | 3, 4 |
| `api/datos` | Archivos CSV para pruebas con datos | 4 |
| `ui/tests` | Pruebas de Playwright | 5, 6, 7 |
| `ui/pages` | Page Objects | 6 |
| `practicas/temaN` | Archivos de inicio y solución de cada práctica; los pasos están en el Manual Práctico de cada tema | 1–8 |
| `prompts` | Reglas de uso de la IA, plantilla de prompt y prompts de cada tema | 1–8 |
| `proyecto-final` | Plantilla del registro de uso de IA | 8 |
| `reportes` | Reportes HTML generados al ejecutar las pruebas | 4, 5, 7 |
| `.github/workflows` | Ejecución automática en GitHub Actions | 7 |

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run verificar` | Comprueba que el entorno está instalado |
| `npm run test:api` | Ejecuta la colección de Postman con Newman, con los datos de `api/datos/reservas.csv`, y genera el reporte HTML |
| `npm run test:ui` | Ejecuta las pruebas de Playwright |
| `npm run reporte:ui` | Abre el reporte de Playwright en el navegador |
| `npm test` | Ejecuta todo |

## Aplicaciones de práctica

- API: [Restful-Booker](https://restful-booker.herokuapp.com/). Se reinicia cada 10 minutos: cada práctica crea sus propios datos.
- Interfaz: [SauceDemo](https://www.saucedemo.com/). Usuario `standard_user`, contraseña `secret_sauce`.

## Uso de la IA

Cada práctica tiene un momento de IA con prompts listos en `prompts/`. Regla del curso: **la IA propone, usted verifica**. Nunca pegue datos reales, contraseñas ni tokens en un asistente.
