# Seguimiento de deudas ONCE

Prototipo local para comparar descargas de Excel y conservar observaciones y gestiones. Se abre en el navegador: **no requiere Python, instalación ni servidor**.

## Descargar y abrir

1. Abre [la última versión publicada](../../releases/latest).
2. Descarga **Seguimiento-de-deudas-ONCE.html** en la sección **Assets**. También está disponible un ZIP con ese archivo e instrucciones.
3. Guarda el HTML en una carpeta local y ábrelo con **Microsoft Edge o Google Chrome**. No uses la vista previa del correo.
4. Pulsa **Cargar ejemplo ficticio** y después **Importar archivo → Probar descarga ficticia**.

Los archivos «Source code» que añade GitHub son para desarrollo; para utilizar la aplicación descarga el HTML.

## Funciones

- Importación inicial de `.xlsx` y `.csv`, con selección de hoja, encabezados y correspondencias de columnas.
- Fichas por persona con varias deudas independientes, incluso del mismo tipo.
- Comparación antes de incorporar una descarga, con vinculación manual y filas pendientes.
- Observaciones y gestiones conservadas, sin límite de diez acciones.
- Historial de valores, importaciones, fechas de carga y fechas de descarga.
- Exportación y restauración de copias JSON; copia anterior recuperable tras restaurar o quitar ejemplos.

El número de personal identifica a la persona, **no a la deuda**. No se fusionan deudas automáticamente. El saldo no se utiliza como identificador. Una bajada de saldo no se interpreta como pago, ni una ausencia como cancelación. Las ausencias solo se evalúan cuando se confirma el alcance completo y se resuelven todas las filas.

## Datos y privacidad

Todo el procesamiento se realiza en el navegador. El HTML no hace peticiones de red, no carga bibliotecas externas y contiene una política que bloquea conexiones externas.

Los datos se guardan en el navegador y perfil utilizados. **Descarga una copia con «Guardar copia»** antes de cambiar de navegador, mover el HTML o borrar los datos del navegador. No uses el modo privado para conservar el seguimiento. Las copias contienen los datos sin cifrar; guárdalas fuera de ubicaciones sincronizadas si no deben salir del ordenador.

GitHub contiene únicamente el código y ejemplos ficticios. No subas aquí Excel reales, datos personales, bases de datos ni copias de seguridad. Los informes de errores tampoco deben incluirlos.

## Estado y limitaciones

- Versión 0.2.0, para validación con ejemplos ficticios.
- **No hay sincronización entre usuarios ni ordenadores.** Compartir el HTML no comparte los datos. Restaurar una copia sustituye el seguimiento; no combina cambios de varias personas.
- Formato `.xlsx` sin contraseña, sin celdas combinadas; los `.xls` deben convertirse desde Excel. Máximo 15 MB, 20.000 filas y 200 columnas por hoja.
- Las fórmulas se leen por su resultado guardado. Recalcula y guarda desde Excel si falta ese resultado.
- Identificadores preferiblemente como texto. Se conservan ceros iniciales de texto y formatos numéricos sencillos como `000000`.
- La lectura XLSX requiere un navegador con descompresión `deflate-raw`; el CSV está disponible como alternativa.
- «Fecha» y «Fecha de inicio deuda» se mantienen como campos distintos; el significado de «Fecha» sigue pendiente de confirmación.
- Deben resolverse las filas pendientes antes de incorporar otra descarga. Las descargas con fecha anterior se rechazan para no sustituir datos recientes.
- Hay 18 pruebas automatizadas de lógica. La apertura directa del HTML en un equipo Windows sigue pendiente de verificación; el navegador de pruebas bloqueó la apertura de archivos locales.

Este prototipo no acredita aprobación ni distribución oficial por parte de ONCE.

## Desarrollo

Solo para modificar el código: Node.js 22 o posterior, sin dependencias que instalar.

```sh
npm test
npm run check
npm run build
```

La construcción genera `dist/Seguimiento-de-deudas-ONCE.html`, un único archivo con interfaz, estilos y lógica incorporados.

`src/engine.cjs` contiene el almacenamiento, las importaciones y la comparación; `src/ui.js`, la interfaz; `tests/engine.test.cjs`, las pruebas con datos sintéticos. No hay versión `.exe` en esta publicación.
