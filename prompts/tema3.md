# Prompts del Tema 3: Primeras pruebas de API con Postman

**Momento de IA:** Proponer casos de prueba y aserciones.

**Qué verifica usted antes de aceptar la respuesta:** Ejecutar cada aserción y romperla a propósito. Si sigue en verde, no verifica nada.

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot) o el Agent Mode de Postman.

## Prompt 3.1 (opcional): proponer casos de prueba

```
Actúa como un tester con experiencia en APIs.
Necesito: casos de prueba positivos y negativos para GET /booking/{id} y DELETE /booking/{id}.
Herramienta: Postman.
Contexto: API pública de práctica Restful-Booker.
Datos: [pegue aquí una respuesta de GET /booking/{id}]
Formato: tabla con caso, petición y resultado esperado.
```

**Comprobación.** Antes de convertir un caso en prueba, envíe la petición en Postman y compare el resultado esperado de la tabla con la respuesta real. Si no coinciden, corrija el caso o descártelo.

## Prompt 3.2: proponer aserciones

```
Actúa como un tester con experiencia en Postman.
Necesito: aserciones en JavaScript para la pestaña Scripts > Post-response que verifiquen
el código de estado, que existan los campos firstname y totalprice, que totalprice sea un número
y que la respuesta llegue en menos de 3 segundos.
Herramienta: Postman (pm.test y pm.expect).
Contexto: petición GET /booking/{id} de la API pública Restful-Booker.
Datos: [pegue aquí la respuesta de GET /booking/{id}]
Formato: solo el código, con un pm.test por verificación y nombres en español.
```

**Comprobación: romper a propósito.** Ejecute cada aserción. Si pasa en verde, cámbiela para que deba fallar (por ejemplo, cambie el nombre del campo por `xyz` o el 200 por 500). Si sigue en verde, no verifica nada y no entra a la colección.

Ejemplo real: la aserción `pm.expect(reserva.total).to.not.be.null` pasa en verde, y también pasa si se cambia `total` por `xyz`. El campo `total` no existe (se llama `totalprice`) y un campo inexistente es indefinido, no nulo. Corrección: `pm.expect(reserva.totalprice).to.be.a('number')`.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: lo que se pega es una respuesta de una API pública de práctica. Nunca pegue datos reales de su empresa.

*Fecha de verificación: 24/11/2026 (colección de la solución ejecutada contra Restful-Booker con 11 aserciones en verde; ejemplo de la aserción que siempre pasa comprobado; prompt 3.1 ajustado el 28/11/2026 al Manual Práctico; prompts por probar en al menos dos asistentes).*
