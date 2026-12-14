Clase 10 – Práctica de JavaScript
Temas: diagramas de flujo, condicionales, operadores lógicos, operadores de comparación y bucles.

Nivel: inicial a intermedio
Cantidad: 15 ejercicios
Modalidad: resolvé los ejercicios por tu cuenta. No consultes las soluciones hasta haberlo intentado. Si te trabás, pedí una pista o mostr á tu código para recibir una corrección.

1. Diagramas de flujo y lógica
Antes de programar, pensá qué pasos necesita resolver el programa.
Ejercicio 1 – Acceso a un sistema
Un programa debe solicitar una edad.
- Si tiene 18 años o más, mostrar Acceso permitido.
- Si tiene menos de 18, mostrar Acceso denegado.
Consignas:
1. Escribí los pasos en castellano.
2. Representá la lógica mediante un diagrama de flujo.
3. Después, implementalo en JavaScript.

Ejercicio 2 – Número positivo, negativo o cero
Solicitá un número e indicá:
- Si es positivo.
- Si es negativo.
- Si es igual a cero.
Consignas:
1. Pensá qué condiciones necesitás evaluar.
2. Representá la lógica mediante un diagrama de flujo.
3. Implementalo en JavaScript.
2. Condicionales (if, else if, else)

Ejercicio 3 – Calificaciones
Solicitá una nota del 1 al 10.
- De 1 a 3: Desaprobado.
- De 4 a 6: Regular.
- De 7 a 8: Bueno.
- De 9 a 10: Excelente.
- Cualquier otro valor: Nota inválida.

Ejercicio 4 – Descuento en una tienda
Una tienda ofrece descuentos según el importe de compra:
- Menos de $20.000: sin descuento.
- Entre $20.000 y $49.999: 10%.
- $50.000 o más: 20%.
Solicitá el importe y mostrá:
1. El importe original.
2. El descuento aplicado.
3. El total que debe pagar el cliente.

Ejercicio 5 – Inicio de sesión
Creá estas variables:
let usuario = "admin";
let password = "123456";
Solicitá al usuario su nombre y contraseña.
- Si ambos coinciden, mostrar Bienvenido.
- Si el usuario es correcto pero la contraseña es incorrecta, mostrar Contraseña incorrecta.
- Si el usuario es incorrecto, mostrar Usuario no encontrado.
3. Operadores de comparación y lógicos
Referencia de operadores
Operador	Significado
==	Igualdad de valor
===	Igualdad estricta
!=	Distinto valor
!==	Distinto estrictamente
>	Mayor
<	Menor
>=	Mayor o igual
<=	Menor o igual
&&	AND (Y)
`	
!	NOT (negación)


Ejercicio 6 – Acceso VIP
Una persona puede ingresar a un sector VIP si cumple las dos condiciones:
- Tiene 18 años o más.
- Tiene una entrada VIP.
Utilizá el operador &&.
Ejercicio 7 – Promoción especial
Una tienda realiza una promoción si el cliente cumple al menos una de estas condiciones:
- Es socio de la tienda.
- Tiene una compra superior a $100.000.
Utilizá el operador ||.
Ejercicio 8 – Restricción de acceso
Una página permite ingresar siempre que el usuario no esté bloqueado.

Utilizá el operador !.
Ejercicio 9 – Combinando operadores
Un sistema permite acceder si se cumple una de estas condiciones:
- El usuario es administrador y tiene la contraseña correcta.
- El usuario es moderador y tiene la contraseña correcta.
Utilizá paréntesis, && y ||.
4. Bucles: for, while y do while
Diferencias entre los bucles
Bucle	Característica
for	Ideal cuando conocés la cantidad de repeticiones.
while	Repite mientras una condición sea verdadera.
do while	Se ejecuta al menos una vez y después evalúa la condición.


Ejercicio 10 – Contador
Utilizando for, mostrá los números del 1 al 20.
Ejercicio 11 – Números pares
Utilizando for, mostrá solamente los números pares del 1 al 50.

Pista: investigá el operador módulo %.
Ejercicio 12 – Contraseña
Utilizando while:
- Solicitá una contraseña.
- Mientras no sea javascript123, volvé a solicitarla.
- Cuando sea correcta, mostrá Acceso concedido.
Ejercicio 13 – Contador regresivo
Utilizando while, mostrá los números del 10 al 1 y finalmente el mensaje ¡Despegue!.
Ejercicio 14 – Menú interactivo
Utilizando do while, creá el siguiente menú:
1. Saludar
2. Mostrar fecha
3. Salir
El programa debe continuar mostrándose hasta que el usuario seleccione la opción 3.

Comportamiento esperado:
- Si elige 1, mostrar un saludo.
- Si elige 2, mostrar la fecha actual.
- Si elige 3, mostrar un mensaje de despedida.
- Si ingresa otra opción, mostrar Opción inválida.
5. Desafío final: combinar todo
Ejercicio 15 – Sistema de ventas
Vas a crear un pequeño sistema de ventas utilizando JavaScript.

El programa debe:
1. Mostrar un menú con tres productos.
2. Permitir seleccionar un producto.
3. Solicitar la cantidad.
4. Calcular el importe.
5. Aplicar un 10% de descuento si compra 3 unidades o más.
6. Validar que la cantidad sea mayor que cero.
7. Preguntar si quiere realizar otra compra.
8. Repetir el proceso hasta que decida salir.
Condiciones:
- Utilizá if / else.
- Utilizá operadores lógicos.
- Utilizá al menos un while o do while.
- Mostrá el total de cada compra.
Productos sugeridos:
Opción	Producto	Precio
1	Mouse	$10.000
2	Teclado	$20.000
3	Auriculares	$30.000


Ejemplo de menú:
===== SISTEMA DE VENTAS =====

1. Mouse - $10.000
2. Teclado - $20.000
3. Auriculares - $30.000

Seleccione un producto:
Cómo trabajar estos ejercicios
1. No intentes resolver los 15 ejercicios de una sola vez.
2. Empezá por los ejercicios 1 y 2.
3. Si te trabás, pedí una pista antes de mirar una solución.
4. No uses soluciones avanzadas que todavía no estudiaste.
5. Cuando termines una etapa, revisá tu código y probá distintos valores.
Seguimiento
- [ ] Ejercicios 1 y 2: diagramas de flujo y lógica.
- [ ] Ejercicios 3 al 5: condicionales.
- [ ] Ejercicios 6 al 9: operadores lógicos y de comparación.
- [ ] Ejercicios 10 al 14: bucles.
- [ ] Ejercicio 15: desafío integrador.
Objetivo: aprender a pensar la solución, entender las condiciones y controlar el flujo del programa, no solamente escribir JavaScript.