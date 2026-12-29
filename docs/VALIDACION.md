# Estado de las pruebas

Verificado en el entorno de preparación

- Sintaxis de ambos archivos JavaScript con Node.js.
- Lectura de la configuración YAML y de las cabeceras Markdown.
- Coincidencia de la F vectorial con el archivo del proyecto anterior.
- Ejecución en Bash de los dos ejercicios. Los permisos fueron 644 y 600. La suma de comprobación pasó antes del cambio y falló tras modificar el fichero, como estaba previsto.

Pendiente en una máquina con Ruby y navegador

- Resolver las gemas, guardar Gemfile.lock y ejecutar la compilación y check.rb.
- Ejecutar docs/browser.mjs y revisar visualmente la portada y los artículos.
- Probar GTranslate con conexión externa, traducción de interfaz, persistencia, bloqueo de cookies, exclusiones de código y retirada del consentimiento.
- Comprobar enlaces externos, teclado, lector de pantalla, Lighthouse, RSS y datos estructurados.
- Revisar las rutas anteriores, confirmar el tipo de proyecto de Cloudflare y probar la vista previa antes de pasar a producción.

La entrada de restauración procede del ZIP anterior. Las rutas de idiomas se redirigen al original español. Conserva una copia del repositorio previo si quieres recuperar traducciones estáticas.
