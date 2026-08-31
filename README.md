# Calculadora de Texto

Aplicación web desarrollada como parte del programa **QAXpert** para practicar HTML, CSS, JavaScript y el flujo de trabajo con Git y GitHub.

## Descripción

La aplicación permite ingresar un texto y obtener:

* Cantidad de palabras.
* Cantidad de caracteres.

También permite borrar el texto ingresado y reiniciar los resultados.

## Funcionalidades

* Ingreso de texto mediante un campo de texto.
* Cálculo de cantidad de palabras.
* Cálculo de cantidad de caracteres.
* Botón **Borrar** para limpiar el texto y restablecer los resultados.

## Reglas funcionales

### Conteo de palabras

Se considera una palabra a un conjunto de caracteres separado por uno o más espacios en blanco.

Ejemplos:

| Entrada        | Palabras |
| -------------- | -------: |
| `Hola`         |        1 |
| `Hola mundo`   |        2 |
| `123456`       |        1 |
| `Hola123`      |        1 |
| `Hola, mundo!` |        2 |

### Conteo de caracteres

Se cuentan todos los caracteres ingresados, incluyendo:

* Letras.
* Números.
* Espacios.
* Signos de puntuación.

Ejemplos:

| Entrada        | Caracteres |
| -------------- | ---------: |
| `Hola`         |          4 |
| `Hola mundo`   |         10 |
| `123456`       |          6 |
| `Hola, mundo!` |         13 |

### Texto vacío

Cuando el campo no contiene ningún carácter:

* Palabras: `0`
* Caracteres: `0`

### Solo espacios

Los espacios se contabilizan como caracteres, pero no se consideran palabras.

Por ejemplo, una entrada de cinco espacios produce:

* Palabras: `0`
* Caracteres: `5`

### Botón Borrar

El botón **Borrar**:

* elimina el texto ingresado;
* restablece la cantidad de palabras a `0`;
* restablece la cantidad de caracteres a `0`.

## Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript

## Estructura del proyecto

```text
qax-calculadora-texto/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Objetivo del ejercicio

Este proyecto forma parte del entrenamiento de **QAXpert** y tiene como objetivo practicar:

* creación y organización de un repositorio;
* desarrollo de una aplicación web sencilla;
* documentación funcional;
* Git y GitHub;
* trabajo con ramas;
* commits;
* Pull Requests;
* diseño y ejecución de casos de prueba.

## Próximo desafío

A partir de esta aplicación se crearán **5 casos de prueba** para validar diferentes tipos de entrada:

1. Texto normal.
2. Texto vacío.
3. Solo espacios.
4. Una sola palabra.
5. Texto con puntuación.
