---
title: "¿Funcionan tus copias de seguridad? Prueba a restaurarlas"
description: "Una prueba sencilla en Linux para comprobar que puedes recuperar tus archivos, verificar su integridad y medir cuánto tardarías en volver a trabajar."
date: 2026-12-28
categories: [Sistemas]
tags: [Linux, Bash, Copias de seguridad]
example: true
cover: /assets/backup.webp
alt: "Tres servidores apilados con un símbolo de restauración"
draft: false
---

Son las nueve de la mañana y alguien ha borrado una carpeta compartida. El panel de copias está en verde. La última terminó a las tres y tardó doce minutos. Hay un dato que el panel no te da. ¿A qué hora podrá volver a trabajar el equipo?

Para responder empezaría por algo pequeño. Una carpeta de prueba, un archivo que conozco y un cronómetro. Este ejercicio se puede hacer en una terminal Bash en Linux, sin permisos de administrador y sin tocar datos reales.

## Preparar un archivo de referencia

Imagina que en la carpeta guardas el inventario de un laboratorio. Vamos a crear un directorio temporal y dos subcarpetas. Una representa el origen y la otra el destino de la restauración.

```bash
lab=$(mktemp -d) && cd "$lab" || exit 1
mkdir origen restaurado
printf 'servidor,estado\nweb-01,activo\n' > origen/inventario.csv
(cd origen && sha256sum inventario.csv) > referencia.sha256
tar -czf copia.tar.gz -C origen inventario.csv
```

El fichero de referencia contiene la huella del inventario original. La calculamos antes de crear la copia para poder comparar el resultado con una versión conocida. En un entorno real conviene guardar esa referencia por separado.

## Recuperar en otra ubicación

Aquí es donde pondría en marcha el cronómetro. Abre la herramienta de copias, localiza la versión que necesitas y recupérala en un destino vacío. En nuestro ejemplo basta con ejecutar lo siguiente desde la misma terminal.

```bash
tar -xzf copia.tar.gz -C restaurado
(cd restaurado && sha256sum -c ../referencia.sha256)
cat restaurado/inventario.csv
```

Si la comprobación es correcta, verás el nombre del archivo y una confirmación. Abre también el CSV. Comprueba que están las columnas que esperabas y que aparece el servidor web-01.

> El cronómetro se para cuando la persona que necesitaba el archivo puede abrirlo y utilizarlo.

## Comprobar que la prueba detecta un fallo

Añade una fila al archivo restaurado y repite la verificación. Solo modificaremos la copia de laboratorio.

```bash
printf 'web-02,activo\n' >> restaurado/inventario.csv
(cd restaurado && sha256sum -c ../referencia.sha256)
```

Esta vez la comprobación debe fallar. El CSV sigue abriéndose y parece perfectamente válido, pero su contenido ha cambiado. Es una forma rápida de comprobar que el control funciona.

## Qué dejaría documentado

- La fecha de la versión recuperada y cuánto trabajo se perdería desde entonces.
- El tiempo total, incluida la búsqueda de la copia.
- Quién puede restaurar los archivos y quién ha comprobado que son utilizables.
- Cualquier paso que dependa de una contraseña, un permiso o una persona concreta.

Este laboratorio usa un único disco. Sirve para ensayar el procedimiento, pero si el disco falla, se pierden tanto el original como la copia. Para una prueba real, usaría el almacenamiento de respaldo de la organización y un destino aislado autorizado.

En la próxima prueba elegiría una carpeta con permisos distintos para dos usuarios. Recuperar todos los documentos y descubrir que nadie puede abrirlos también cuenta como una restauración fallida.
