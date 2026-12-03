// Comentario
console.log("Hola, TypeScript") //; no es necesario

// 1. Variables

// Quitar las // para ver los fallos <<<<<<<<

// --- String ---
var myString = "Esto es un String"
console.log(myString)

let myString2: String = "Esto es el 2o String"
myString2 = "Aqui cambia"
console.log(myString2)


// --- Int/Number/Float... ---
let myNumber = 7
myNumber += 4
console.log(myNumber)

console.log(myString + myNumber) // Traga porque el console.log es de js <<<<<<<<<

// ---boolean---

let mybool: boolean = false
console.log(mybool)
//mybool = undefined  --> no se puede  (js si)
//mybool = null --> no se puede (js si)

//Se puede forzar con el tipo de dato any
let mybool2: any = false
mybool2 = undefined
mybool2 = null


// ---undefined o null---

let myUndefined: undefined = undefined
let myNull: null = null

//Igual que no se puede cambiar de algo a nada, no se puede de nada a algo  <<<<<<<

//myUndefined = "hola"
//myNull = "hola"


