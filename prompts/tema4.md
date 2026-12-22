# Prompts del Tema 4: Flujos de API e integración con Newman

**Momento de IA:** Generar el archivo CSV de datos de prueba.

**Qué verifica usted antes de aceptar la respuesta:** Que los datos son válidos y cubren casos límite (y que ninguno es real).

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot) o el Agent Mode de Postman.

## Prompt 4.1: generar el CSV de datos de prueba

```
Actúa como un tester con experiencia en datos de prueba.
Necesito: un CSV con 6 reservas para POST /booking,
con casos normales y casos límite, y una columna «caso».
Herramienta: Postman y Newman (una fila por iteración).
Contexto: API pública de práctica Restful-Booker.
Datos: [pegue aquí el cuerpo JSON de «06 - Crear reserva»]
Formato: solo el CSV, mismos campos, fechas AAAA-MM-DD.
Verifique: fechas que existen, salida después de la entrada, nada real.
```

**Comprobación: revisar fila por fila.** Antes de usar el archivo, cada fila pasa por esta lista:

| Revise | Pregunta |
| --- | --- |
| Encabezado | ¿Las columnas se llaman igual que los campos del JSON (`firstname`, `lastname`, `totalprice`, `depositpaid`, `checkin`, `checkout`, `additionalneeds`)? |
| Fechas | ¿Existen (nada de 30 de febrero ni 31 de abril) y están en formato AAAA-MM-DD? |
| Orden | ¿La salida es posterior a la entrada? |
| Tipos | ¿El precio es un número entero sin comas ni símbolos, y `depositpaid` es `true` o `false`? |
| Límites | ¿Hay casos límite reales y etiquetados (tilde y eñe, una sola noche, 29 de febrero de un año bisiesto, precio cero)? |
| Datos reales | ¿Todos los nombres son inventados? Nada de clientes, documentos ni tarjetas |

Ejemplo real: un asistente propuso una fila «Fin de mes» con entrada `2026-02-30`, marcada como válida. Restful-Booker la acepta con 200, pero la guarda como `2026-03-02`, y la aserción de fechas de la petición 07 se pone en rojo. Corrección: `2028-02-29`.

Ojo con los hallazgos de la API (comprobados el 24/11/2026): Restful-Booker acepta un precio negativo y una salida anterior a la entrada, y guarda `99.99` como `99`. No son errores de la IA sino defectos de la API: en un proyecto real se reportan, pero no se dejan en el CSV de la suite de pruebas, que debe quedar en verde.

## Prompt 4.2: segunda opinión sobre el CSV

```
Actúa como un revisor de datos de prueba.
Necesito: que revises este CSV fila por fila y me digas qué filas tienen
fechas que no existen, salida antes de la entrada, precios que no son números enteros
o datos que parezcan reales.
Contexto: datos para POST /booking de la API pública Restful-Booker.
Datos: [pegue aquí su CSV]
Formato: tabla con fila, problema y corrección propuesta.
```

**Comprobación.** La segunda opinión no reemplaza su revisión: compare lo que dice con su propia lista y confirme cada problema ejecutando la colección con Newman. Si la IA dice que una fecha existe, compruébelo usted.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: los datos de prueba se inventan. Nunca pegue datos reales de su empresa.

*Fecha de verificación: 24/11/2026 (colección de la solución ejecutada con Newman y el CSV: 4 iteraciones, 40 peticiones, 72 aserciones, 0 fallos; ejemplo del 30 de febrero comprobado; prompts por probar en al menos dos asistentes).*
