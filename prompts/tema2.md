# Prompts del Tema 2: Fundamentos de API Testing

**Momento de IA:** Interpretar una respuesta JSON.

**Qué verifica usted antes de aceptar la respuesta:** Que los campos existen en la respuesta real.

## Prompt 2.1: la IA como intérprete del JSON

Primero ejecute en Postman la petición «03 - Consultar mi reserva» y copie la respuesta.

```
Actúa como un tester con experiencia en APIs.
Necesito: explicar campo por campo esta respuesta JSON y decir qué validarías en cada campo.
Herramienta: Postman.
Contexto: API pública de reservas Restful-Booker.
Datos: [pegue aquí la respuesta de GET /booking/{su número}]
Formato: tabla con campo, tipo y qué validar.
```

**Comprobación:** compare la tabla con la respuesta real. Cada campo que menciona la IA debe existir en la respuesta (son seis: `firstname`, `lastname`, `totalprice`, `depositpaid`, `bookingdates` y `additionalneeds`). `totalprice` es número, `depositpaid` es booleano y `bookingdates` es un objeto con `checkin` y `checkout`. Un campo inventado o un tipo equivocado se descarta.

## Prompt 2.2: segunda opinión sobre un código de estado

```
Actúa como un tester con experiencia en APIs REST.
Necesito: saber qué código de estado debería devolver un borrado exitoso y por qué.
Herramienta: Postman.
Contexto: API pública de práctica Restful-Booker; borré una reserva con DELETE /booking/{id} usando un token válido.
Datos: la API respondió 201 Created.
Formato: respuesta breve con el código esperado y una explicación de dos líneas.
```

**Comprobación:** compare lo que dice la IA (200 OK o 204 No Content) con lo que respondió la API (201 Created). Ha encontrado un defecto intencional de Restful-Booker.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: nunca pegue respuestas con datos reales de clientes ni tokens de su empresa. Aquí solo se usa la API pública de demostración.

*Fecha de verificación: 27/11/2026 (respuestas de Restful-Booker comprobadas; prompts por probar en al menos dos asistentes).*
