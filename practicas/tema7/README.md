# Práctica del Tema 7: Integración continua y reporte de resultados

Se sube el repositorio a una cuenta propia de GitHub, se observa el pipeline de GitHub Actions, se resume con IA un reporte con fallos y se agrega una prueba de accesibilidad con axe. La práctica no se califica ni se entrega: al final de cada parte, el Manual Práctico describe el resultado esperado para que usted lo compruebe.

## Archivos

- `inicio/falla-carrito.spec.js`: prueba preparada para fallar por un problema **de la prueba** (la dirección vieja del botón de la mochila).
- `inicio/falla-compra-otro-usuario.spec.js`: prueba preparada para fallar por un problema **de la aplicación** (el defecto de `problem_user`: la tienda responde que falta el apellido).
- `inicio/resumen-ia.md`: un resumen típico de un asistente de IA, sin revisar. Úselo en la Parte 3 si su asistente no responde.
- `solucion/accesibilidad.spec.js`: la prueba de accesibilidad terminada.
- `solucion/resumen-revisado.md`: el resumen y el mensaje al equipo, revisados contra el reporte.

## Pasos

1. **Subir el repositorio a GitHub.** Cree en su cuenta un repositorio vacío (sin README) y, en la carpeta del curso, ejecute los comandos de Git del Manual Práctico (`git init`, `git add .`, `git commit`, `git remote add origin …`, `git push`). En GitHub no deben aparecer `node_modules/` ni `reportes/`.
2. **Ver el pipeline.** En la pestaña **Actions**, abra la ejecución «Pruebas automatizadas» y espere a que termine: marca verde y, al pie, el artefacto `reportes`.
3. **Resumir con IA un reporte con fallos.** Copie los dos archivos `inicio/falla-*.spec.js` a `ui/tests/`, haga `git add`, `git commit` y `git push`. El pipeline sale en rojo con `2 failed`. Descargue el artefacto, abra el reporte de Playwright y pida el resumen con el prompt 7.1 de `prompts/tema7.md`. Compare con el reporte: mismos números, mismos nombres y la causa de cada fallo. Después borre los dos archivos de `ui/tests/` y vuelva a subir los cambios: verde otra vez.
4. **Agregar la prueba de accesibilidad.** Copie `solucion/accesibilidad.spec.js` a `ui/tests/` (o escríbala siguiendo el manual), ejecute `npm run test:ui` y súbala: verde en su computadora y en el pipeline.

| Archivo | Qué contiene |
| --- | --- |
| `.github/workflows/pruebas.yml` | El pipeline: en cada push instala, ejecuta `test:api` y `test:ui` y guarda los reportes 14 días. No se modifica |
| `.gitignore` | Lo que Git no sube: `node_modules/`, `reportes/`, `test-results/`, `playwright-report/` |
| `ui/tests/accesibilidad.spec.js` | El inicio de sesión cumple las reglas WCAG A y AA (1 prueba) |

Al terminar, su repositorio está en GitHub, el pipeline ejecuta la suite de pruebas en cada push y `ui/tests/` tiene una prueba más: la de accesibilidad.

El detalle de cada paso, las imágenes de referencia y la sección «Si algo falla» están en el **Manual Práctico del Tema 7**.
