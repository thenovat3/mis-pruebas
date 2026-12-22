# Prompts del curso

En cada práctica usará un asistente de inteligencia artificial gratuito: ChatGPT, Claude, Gemini o Microsoft Copilot. Todos los prompts de esta carpeta funcionan en cualquiera de ellos. Si un asistente agota su cuota del día, cambie a otro y siga.

## Las cuatro reglas de uso

1. **La IA propone, usted verifica.** Nada de lo que genere la IA entra a su suite de pruebas sin haberlo ejecutado y leído.
2. **Pida con contexto.** Use la plantilla de abajo.
3. **Desconfíe de lo que suena bien.** La IA puede inventar métodos, campos o resultados. Si una prueba generada pasa a la primera, rómpala a propósito para comprobar que de verdad verifica algo.
4. **Nunca datos reales.** No pegue contraseñas, tokens, datos de clientes ni código confidencial de su empresa. En el curso solo se usan las aplicaciones públicas de demostración.

## Plantilla de prompt

```
Actúa como [rol, por ejemplo: un tester con experiencia en automatización].
Necesito [la tarea, en una frase].
Herramienta: [Postman / Playwright / Newman / GitHub Actions].
Contexto: [qué se prueba y en qué aplicación].
Datos: [pegue aquí la respuesta, el código o el error; nunca datos reales].
Formato de respuesta: [por ejemplo: solo el código, con un comentario por línea].
```

## Prompt de rescate

Úselo cuando algo falle y no entienda el mensaje:

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

## Archivos

| Archivo | Tema | Momento de IA |
| --- | --- | --- |
| `tema1.md` | Por qué automatizar: la pirámide y la IA | Explicar la prueba de humo |
| `tema2.md` | Fundamentos de API Testing | Interpretar una respuesta JSON |
| `tema3.md` | Primeras pruebas de API con Postman | Proponer casos de prueba y aserciones |
| `tema4.md` | Flujos de API e integración con Newman | Generar datos de prueba |
| `tema5.md` | Automatización de UI con Playwright | Generar una prueba y revisarla |
| `tema6.md` | Page Object Model y pruebas híbridas | Reparar y reorganizar pruebas |
| `tema7.md` | Integración continua y reporte de resultados | Analizar fallos y redactar el reporte |
| `tema8.md` | Proyecto integrador guiado | Asistir en todo el proyecto |
