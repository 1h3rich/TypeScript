
/*
========================================
1. INTRODUCCIÓN A TYPESCRIPT
========================================

Información obtenida del video de MoureDev: https://www.youtube.com/watch?v=4W3UWjyyVkQ

TypeScript es un superconjunto de JavaScript, es decir, todo lo que es JS es TS,
pero no todo lo que es TS es JS.

TS es un lenguaje tipado, lo que significa que podemos declarar el tipo de dato
de una variable y TS nos avisará si intentamos asignarle un valor de otro tipo.

TS es un lenguaje compilado, lo que significa que el código TS se compila a JS
para poder ejecutarse en un navegador o en Node.js.

Esto es posible porque, de forma general, todos los equipos o servidores tienen
un motor de JS, pero no todos tienen un motor de TS.

TS es un lenguaje orientado a objetos, lo que significa que podemos crear
clases, interfaces y herencia, como en Java o C#.

TS permite utilizar las últimas características de JS, incluso antes de que
estén disponibles en los navegadores.

También permite utilizar:
- Módulos: dividir el código en archivos y reutilizarlo.
- Decoradores: añadir metadatos a clases y métodos.
- Genéricos: crear funciones y clases que trabajen con diferentes tipos.
- Tipos de unión: permitir varios tipos de datos en una variable.
- Tipos literales: limitar una variable a valores específicos.
- Tuplas: arrays con un número y tipos de elementos definidos.
- Enumeraciones: conjuntos de valores predefinidos.
- Tipos de intersección: combinar propiedades de varios tipos.
- Tipos mapeados: crear nuevos tipos a partir de otros.
- Tipos condicionales: definir tipos que dependen de otras condiciones.
- Tipos inferidos: TS deduce el tipo a partir del valor asignado.
*/

// ========================================
// 2. PRIMER PROGRAMA
// ========================================

console.log("Hola, TypeScript") // El punto y coma no es obligatorio


// ========================================
// 3. VARIABLES Y CONSTANTES
// ========================================

// --- var ---

var myVar: number = 10
myVar = 20 // Se puede modificar


// --- let ---

let myLet: number = 10
myLet = 20 // Se puede modificar


// --- const ---

const myConst: number = 10
// myConst = 20 // No se puede reasignar


// ========================================
// 4. TIPOS DE DATOS PRIMITIVOS
// ========================================

// --- String ---

let myString = "Esto es un String"
console.log(myString)

let myString2: string = "Esto es el 2o String"
myString2 = "Aqui cambia"
console.log(myString2)


// --- Number (enteros, decimales, etc.) ---

let myNumber = 7
myNumber += 4
console.log(myNumber)

console.log(myString + myNumber) // JS permite concatenar ambos


// --- Boolean ---

let myBool: boolean = false
console.log(myBool)

// myBool = undefined // No se puede con strictNullChecks
// myBool = null      // No se puede con strictNullChecks


// --- Any ---

let myBool2: any = false
myBool2 = undefined
myBool2 = null

// any permite asignar cualquier tipo de dato.
// Conviene evitarlo siempre que sea posible.


// --- Undefined y Null ---

let myUndefined: undefined = undefined
let myNull: null = null

// No podemos asignarles otros tipos de datos.

// myUndefined = "hola"
// myNull = "hola"


// ========================================
// 5. OPERADORES Y ASIGNACIONES
// ========================================

let number: number = 10

number += 5
number -= 2
number *= 2
number /= 2

console.log(number)


// ========================================
// 6. ESTRUCTURAS DE CONTROL DE FLUJO
// ========================================

// --- If / Else ---

let myNumber2: number = 10

if (myNumber2 > 5) {
    console.log("Es mayor que 5")
} else {
    console.log("Es menor o igual que 5")
}

// Igual que en Java.


// ========================================
// 7. FUNCIONES
// ========================================

function suma(a: number, b: number): number { // Como en Kotlin, podemos declarar el tipo de dato que devuelve la función.
    return a + b                              ////Los parametros deben estar tipados
}

console.log(suma(5, 10))

function suma2(a: number, b: number): void { // void significa que no devuelve nada.
    console.log(a + b)
}
suma2(5, 15)

// ========================================
// 8. ARRAYS
// ========================================

// --- Array ---

let myArray: number[] = [1, 2, 3, 4, 5]
console.log(myArray)


// --- Array con tipo genérico ---

let myArray2: Array<number> = [1, 2, 3, 4, 5]
console.log(myArray2)

// --- Array con varios tipos de datos ---

let myArray3: (number | string)[] = [1, 2, 3, "4", "5"]
console.log(myArray3)

// --- Set ---

let mySet: Set<number> = new Set([1, 2, 3, 4, 5]) // Un Set es un array que no permite elementos duplicados, además debe tener new Set() para inicializarlo.
console.log(mySet)

// --- Map ---

let myMap: Map<string, number> = new Map([["uno", 1], ["dos", 2], ["tres", 3]]) // Un Map es un array que permite almacenar pares clave-valor, además debe tener new Map() para inicializarlo.
console.log(myMap)


// ========================================
// 9. TUPLAS
// ========================================

// Cada posición tiene un tipo definido.

let myTuple: [string, number] = ["Hola", 10]
console.log(myTuple)


// ========================================
// 10. ENUMERACIONES (ENUMS)
// ========================================

enum Color {
    Rojo,
    Verde,
    Azul
}

let myColor: Color = Color.Rojo
console.log(myColor)

// ========================================
// 11. CLASSES
// ========================================

class Persona {
    nombre: string
    edad: number

    constructor(nombre: string, edad: number) {
        this.nombre = nombre
        this.edad = edad
    }

    saludar(): void {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`)
    }
}

let persona1: Persona = new Persona("Juan", 30)
persona1.saludar()

// ========================================
// 12. INTERFACES
// ========================================

interface IPersona {
    nombre: string
    edad: number
    saludar(): void
}

class Persona2 implements IPersona {
    nombre: string
    edad: number

    constructor(nombre: string, edad: number) {
        this.nombre = nombre
        this.edad = edad
    }

    saludar(): void {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`)
    }
}

let persona2: Persona2 = new Persona2("Pedro", 25)
persona2.saludar()
