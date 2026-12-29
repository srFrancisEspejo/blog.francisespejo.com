---
title: "Hardening en Linux: permisos para archivos privados"
date: 2026-12-27
description: "Cómo comprobar qué permisos reciben tus archivos de configuración y probar umask en una sesión aislada de Bash."
categories: [Ciberseguridad]
tags: [Linux, Bash, Hardening]
example: true
terminal: true
---

Imagina que un proceso escribe cada noche un informe con nombres de usuario. La carpeta es compartida y quieres que solo la cuenta que genera el informe pueda leerlo. ¿Qué ocurre si el programa crea el archivo antes de que tu script ajuste los permisos?

## Preparar el laboratorio

Prueba con datos ficticios. El siguiente bloque abre una subshell de Bash. Cuando termine, recuperarás tu directorio y tu máscara anteriores.

```bash
(
  work=$(mktemp -d) || exit 1
  cd "$work" || exit 1
  printf 'Directorio temporal: %s\n' "$work"
  umask 022
  printf 'usuario de prueba\n' > normal.txt
  umask 077
  printf 'usuario de prueba\n' > privado.txt
  stat -c '%a %n' normal.txt privado.txt
  rm normal.txt privado.txt
  rmdir "$work"
)
```

## Interpretar los números

En un sistema Linux sin ACL predeterminadas, lo habitual es ver lo siguiente.

```text
644 normal.txt
600 privado.txt
```

El primer dígito representa al propietario, el segundo al grupo y el tercero al resto. El 6 suma lectura y escritura. El 4 permite leer. En este ejercicio el propio directorio temporal también restringe el acceso.

## Aplicarlo a un script

Bash suele solicitar permisos 666 al crear un archivo con una redirección. La máscara 077 elimina los permisos de grupo y otros en el momento de la creación. Pon `umask 077` antes de escribir el primer informe si todos los resultados del script deben ser privados.

> Cambiar la máscara no modifica archivos que ya existen. Repetir la prueba sobre un archivo anterior puede ocultar el problema.

Antes de cambiar un servicio, comprueba con qué cuenta se ejecuta y quién consume el informe. Si otra cuenta necesita leerlo, diseña los permisos de grupo y verifica la lectura con esa cuenta en un entorno de prueba.
