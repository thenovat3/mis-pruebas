# Datos de prueba

`reservas.csv` alimenta el flujo crear, consultar y borrar del Tema 4: cada fila es una iteración de la colección y cada columna, una variable (`{{firstname}}`, `{{checkin}}`…). La columna `caso` no la usa la API: dice qué prueba cada fila.

Lo generó un asistente de IA y se revisó fila por fila antes de usarlo: fechas que existen (formato AAAA-MM-DD), salida después de la entrada, casos límite etiquetados y ningún dato real.

Se usa con `npm run test:api` o con `npx newman run … -d api/datos/reservas.csv`.
