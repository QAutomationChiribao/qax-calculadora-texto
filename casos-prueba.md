# Casos de Prueba — Calculadora de Texto

## Objetivo

Validar el comportamiento de la calculadora de texto frente a diferentes tipos de entrada, verificando el correcto conteo de palabras y caracteres.

## Alcance

Se validarán los siguientes escenarios:

* Texto normal.
* Texto vacío.
* Solo espacios.
* Una sola palabra.
* Texto con puntuación.

---

# Diseño de Casos de Prueba

## TC-001 — Texto normal

**Precondición:**

La calculadora se encuentra disponible y el campo de texto está vacío.

**Datos de prueba:**

```text
Hola mundo
```

**Pasos:**

1. Ingresar `Hola mundo` en el campo de texto.
2. Presionar el botón **Calcular**.

**Resultado esperado:**

* Palabras: `2`
* Caracteres: `10`

**Resultado obtenido:**

Pendiente de ejecución.

**Estado:**

Pendiente

---

## TC-002 — Texto vacío

**Precondición:**

La calculadora se encuentra disponible y el campo de texto está vacío.

**Datos de prueba:**

```text
[sin contenido]
```

**Pasos:**

1. Verificar que el campo de texto esté vacío.
2. Presionar el botón **Calcular**.

**Resultado esperado:**

* Palabras: `0`
* Caracteres: `0`

**Resultado obtenido:**

Pendiente de ejecución.

**Estado:**

Pendiente

---

## TC-003 — Solo espacios

**Precondición:**

La calculadora se encuentra disponible y el campo de texto está vacío.

**Datos de prueba:**

```text

```

Cinco espacios en blanco.

**Pasos:**

1. Ingresar cinco espacios en el campo de texto.
2. Presionar el botón **Calcular**.

**Resultado esperado:**

* Palabras: `0`
* Caracteres: `5`

**Resultado obtenido:**

Pendiente de ejecución.

**Estado:**

Pendiente

---

## TC-004 — Una sola palabra

**Precondición:**

La calculadora se encuentra disponible y el campo de texto está vacío.

**Datos de prueba:**

```text
Hola
```

**Pasos:**

1. Ingresar `Hola` en el campo de texto.
2. Presionar el botón **Calcular**.

**Resultado esperado:**

* Palabras: `1`
* Caracteres: `4`

**Resultado obtenido:**

Pendiente de ejecución.

**Estado:**

Pendiente

---

## TC-005 — Texto con puntuación

**Precondición:**

La calculadora se encuentra disponible y el campo de texto está vacío.

**Datos de prueba:**

```text
Hola, mundo!
```

**Pasos:**

1. Ingresar `Hola, mundo!` en el campo de texto.
2. Presionar el botón **Calcular**.

**Resultado esperado inicial:**

* Palabras: `2`
* Caracteres: `13`

**Resultado obtenido:**

Pendiente de ejecución.

**Estado:**

Pendiente

---

# Ejecución de Casos de Prueba

Los casos fueron ejecutados manualmente sobre la aplicación disponible en la branch `feature/casos-prueba`.

## TC-001 — Texto normal

**Resultado esperado:**

* Palabras: `2`
* Caracteres: `10`

**Resultado obtenido:**

* Palabras: `2`
* Caracteres: `10`

**Estado:**

**Passed**

---

## TC-002 — Texto vacío

**Resultado esperado:**

* Palabras: `0`
* Caracteres: `0`

**Resultado obtenido:**

* Palabras: `0`
* Caracteres: `0`

**Estado:**

**Passed**

---

## TC-003 — Solo espacios

**Resultado esperado:**

* Palabras: `0`
* Caracteres: `5`

**Resultado obtenido:**

* Palabras: `0`
* Caracteres: `5`

**Estado:**

**Passed**

---

## TC-004 — Una sola palabra

**Resultado esperado:**

* Palabras: `1`
* Caracteres: `4`

**Resultado obtenido:**

* Palabras: `1`
* Caracteres: `4`

**Estado:**

**Passed**

---

## TC-005 — Texto con puntuación

**Resultado esperado inicial:**

* Palabras: `2`
* Caracteres: `13`

**Resultado obtenido:**

* Palabras: `2`
* Caracteres: `12`

**Resultado de la verificación:**

Se realizó un conteo manual de los caracteres de la entrada:

```text
Hola, mundo!
```

La cadena contiene **12 caracteres**, incluyendo el espacio y los signos de puntuación.

Por lo tanto, se determinó que el resultado esperado inicialmente definido en el caso de prueba era incorrecto.

**Resultado esperado corregido:**

* Palabras: `2`
* Caracteres: `12`

**Resultado final:**

El comportamiento de la calculadora coincide con el resultado esperado corregido.

**Estado:**

**Passed**

---

# Resumen de Ejecución

| ID     | Caso de prueba       | Resultado esperado | Resultado obtenido | Estado     |
| ------ | -------------------- | ------------------ | ------------------ | ---------- |
| TC-001 | Texto normal         | 2 / 10             | 2 / 10             | **Passed** |
| TC-002 | Texto vacío          | 0 / 0              | 0 / 0              | **Passed** |
| TC-003 | Solo espacios        | 0 / 5              | 0 / 5              | **Passed** |
| TC-004 | Una sola palabra     | 1 / 4              | 1 / 4              | **Passed** |
| TC-005 | Texto con puntuación | 2 / 12*            | 2 / 12             | **Passed** |

* El resultado esperado fue corregido durante la ejecución después de detectar que el valor inicialmente definido (`13`) era incorrecto.

## Resultado general

**5 casos ejecutados — 5 Passed / 0 Failed**

No se detectaron defectos funcionales en la calculadora durante la ejecución de los casos definidos.

## Observación de QA

Durante la ejecución de TC-005 se detectó una discrepancia entre el resultado esperado inicialmente documentado y el resultado obtenido.

La verificación manual permitió determinar que la discrepancia correspondía al **caso de prueba y no a la aplicación**.

El resultado esperado fue corregido de `13` a `12` caracteres y el caso fue validado nuevamente.

---

# Conclusión

La ejecución de los cinco casos de prueba definidos permitió verificar el comportamiento de la calculadora frente a los escenarios establecidos.

**Resultado final:**

* Casos ejecutados: `5`
* Passed: `5`
* Failed: `0`
* Defectos funcionales detectados: `0`
* Casos con corrección del resultado esperado: `1` — TC-005
