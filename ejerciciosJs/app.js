// Ejercicio 1 – Acceso a un sistema
// Un programa debe solicitar una edad.
// - Si tiene 18 años o más, mostrar Acceso permitido.
// - Si tiene menos de 18, mostrar Acceso denegado.
// Consignas:
// 1. Escribí los pasos en castellano.
// 2. Representá la lógica mediante un diagrama de flujo.
// 3. Después, implementalo en JavaScript.
// ingreso usuario => edad => acesso 
//                     |=> acceso denegado

// let usuario = parseInt(prompt('ingresa tu edad: '))
// if (usuario >=18){
//     console.log('acceso permitido');
// }
// else{
//     console.log('acceso denegado');
// }


// ---------------
// Ejercicio 2 – Número positivo, negativo o cero
// Solicitá un número e indicá:
// - Si es positivo.
// - Si es negativo.
// - Si es igual a cero.
// Consignas:
// 1. Pensá qué condiciones necesitás evaluar.
// 2. Representá la lógica mediante un diagrama de flujo.
// 3. Implementalo en JavaScript.
// 2. Condicionales (if, else if, else)

// let ingresoNumero = parseInt(prompt('ingresa un numero: '))
// if(ingresoNumero == 0){
//     console.log(`el numero ${ingresoNumero} es igual a cero`);
// }
// else if(ingresoNumero <0){
//     console.log(`el numero ${ingresoNumero} es negativo`);
// }
// else{
//     console.log(`el numero ${ingresoNumero} es positivo`);
// }

//  -----------
// Ejercicio 3 – Calificaciones
// Solicitá una nota del 1 al 10.
// - De 1 a 3: Desaprobado.
// - De 4 a 6: Regular.
// - De 7 a 8: Bueno.
// - De 9 a 10: Excelente.
// - Cualquier otro valor: Nota inválida.

// calificacion = parseInt(prompt('ingresa la nota: '))
// switch (calificacion) {
//     case 10:
//     case 9:
//         console.log('excelente');
//         break;
//     case 8:
//     case 7:
//         console.log('bueno');
//         break;
//     case 6:
//     case 5:
//     case 4:
//         console.log('regular');
//         break;

//     default:
//         console.log('desaprobado');
//         break;
// }
//  ----------

// Ejercicio 4 – Descuento en una tienda
// Una tienda ofrece descuentos según el importe de compra:
// - Menos de $20.000: sin descuento.
// - Entre $20.000 y $49.999: 10%.
// - $50.000 o más: 20%.
// Solicitá el importe y mostrá:
// 1. El importe original.
// 2. El descuento aplicado.
// 3. El total que debe pagar el cliente.
let importe = parseFloat(prompt('ingres el valor de compra: '))
let desc= 0;
if(importe <= 20000){
    console.log(`Precio sin descuento $${importe}`);
}
else if (importe >= 20000 && importe <= 49999 ){
    console.log(`Precio sin descuento $${importe}`);
    desc = importe * 0.10;
    console.log(`total con descuento es $${desc}`);
}
else{
    console.log(`Precio sin descuento $${importe}`);
    desc = importe * 0.20;
    console.log(`total con descuento es $${desc}`);
}
let precio = importe - desc;
console.log(`descuento ${desc}`);
console.log(`precio final: $ ${precio}`);
