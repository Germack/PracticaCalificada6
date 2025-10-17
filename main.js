// =======================================================
// BUCLE FOR (EJERCICIOS 1 - 15)
// =======================================================

/*
1. Muestra los números del 1 al 10 usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

/*
2. Muestra los números del 10 al 1 en orden descendente usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

/*
3. Muestra solo los números pares del 1 al 20 usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

/*
4. Muestra solo los números impares del 1 al 20 usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 20; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

/*
5. Muestra la tabla de multiplicar del 5 (del 1 al 10).
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}

/*
6. Calcula la suma de los números del 1 al 100 usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
let suma = 0;

for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log("La suma del 1 al 100 es:", suma);

/*
7. Muestra los múltiplos de 3 entre 1 y 30 usando un bucle for.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

/*
8. Calcula el factorial de un número (por ejemplo 5) usando for.
*/
// RESPUESTA AQUÍ 👇
let numero = 5;
let factorial = 1;

for (let i = 1; i <= numero; i++) {
  factorial *= i;
}
console.log(`El factorial de ${numero} es: ${factorial}`);

/*
9. Muestra los primeros 10 números cuadrados (1², 2², 3²…).
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 10; i++) {
  console.log(i * i);
}

/*
10. Muestra los números del 1 al 50 y muestra "Múltiplo de 10" cuando corresponda.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 50; i++) {
  if (i % 10 === 0) {
    console.log(`${i} - Múltiplo de 10`);
  } else {
    console.log(i);
  }
}

/*
11. Calcula la suma de los números pares entre 1 y 50.
*/
// RESPUESTA AQUÍ 👇
let suma1 = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    suma1 += i;
  }
}
console.log("La suma de los números pares entre 1 y 50 es:", suma1);

/*
12. Calcula la suma de los números impares entre 1 y 50.
*/
// RESPUESTA AQUÍ 👇
let suma2 = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 !== 0) {
    suma2 += i;
  }
}
console.log("La suma de los números impares entre 1 y 50 es:", suma2);

/*
13. Muestra los números del 1 al 20 e indica si cada uno es "par" o "impar".
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(`${i} es par`);
  } else {
    console.log(`${i} es impar`);
  }
}

/*
14. Muestra los números del 1 al 30 e indica si son múltiplos de 3.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0) {
    console.log(`${i} es múltiplo de 3`);
  } else {
    console.log(i);
  }
}

/*
15. Muestra un conteo regresivo desde 20 hasta 0.
*/
// RESPUESTA AQUÍ 👇
for (let i = 20; i >= 0; i--) {
  console.log(i);
}

// =======================================================
// BUCLE WHILE (EJERCICIOS 16 - 25)
// =======================================================

/*
16. Muestra los números del 1 al 10 usando un bucle while.
*/
// RESPUESTA AQUÍ 👇
let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

/*
17. Muestra los números pares del 2 al 20 usando while.
*/
// RESPUESTA AQUÍ 👇
let i2 = 2;

while (i2 <= 20) {
  console.log(i2);
  i2 += 2;
}

/*
18. Muestra los números del 10 al 1 usando while.
*/
// RESPUESTA AQUÍ 👇
let i3 = 10;
while (i3 >= 1) {
  console.log(i3);
  i3--;
}

/*
19. Muestra los números del 1 al 30, pero solo los múltiplos de 5.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 30; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}

/*
20. Calcula la suma de los números del 1 al 20 usando while.
*/
// RESPUESTA AQUÍ 👇
let i4 = 1;
let suma3 = 0;
while (i4 <= 20) {
  suma3 += i4;
  i4++;
}
console.log("La suma de los números del 1 al 20 es:", suma3);

/*
21. Muestra los números del 1 al 15 e indica si son pares o impares usando while.
*/
// RESPUESTA AQUÍ 👇
let i5 = 1;
while (i5 <= 15) {
  if (i5 % 2 === 0) {
    console.log(`${i5} es par`);
  } else {
    console.log(`${i5} es impar`);
  }
  i5++;
}

/*
22. Muestra la tabla de multiplicar del número 7 usando while.
*/
// RESPUESTA AQUÍ 👇
let i6 = 1;
let numero2 = 7;

while (i6 <= 10) {
  console.log(`${numero2} x ${i6} = ${numero2 * i6}`);
  i6++;
}

/*
23. Muestra los múltiplos de 4 entre 1 y 40 usando while.
*/
// RESPUESTA AQUÍ 👇
let i7 = 1;

while (i7 <= 40) {
  if (i7 % 4 === 0) {
    console.log(i7);
  }
  i7++;
}

/*
24. Calcula el factorial de un número (por ejemplo 6) usando while.
*/
// RESPUESTA AQUÍ 👇
let numero3 = 6;
let factorial2 = 1;
let i8 = 1;

while (i8 <= numero3) {
  factorial2 *= i;
  i8++;
}
console.log(`El factorial de ${numero3} es: ${factorial2}`);

/*
25. Muestra un conteo regresivo desde 15 hasta 0 usando while.
*/
// RESPUESTA AQUÍ 👇
let i9 = 15;

while (i9 >= 0) {
  console.log(i9);
  i9--;
}

// =======================================================
// BUCLE DO...WHILE (EJERCICIOS 26 - 30)
// =======================================================

/*
26. Muestra los números del 1 al 10 usando do...while.
*/
// RESPUESTA AQUÍ 👇
let ii = 1;

do {
  console.log(ii);
  ii++;
} while (ii <= 10);

/*
27. Pide un número y muestra su tabla de multiplicar usando do...while.
*/
// RESPUESTA AQUÍ 👇
let numero4 = parseInt(prompt("Introduce un número para ver su tabla de multiplicar:"));
let ii1 = 1;
do {
  console.log(`${numero4} x ${ii1} = ${numero4 * ii1}`);
  ii1++;
} while (ii1 <= 10);

/*
28. Muestra los números del 10 al 1 usando do...while.
*/
// RESPUESTA AQUÍ 👇
let ii2 = 10;
do {
  console.log(ii2);
  ii2--;
} while (ii2 >= 1);

/*
29. Muestra los números del 1 al 30 y muestra un mensaje cuando sea múltiplo de 6.
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 30; i++) {
  if (i % 6 === 0) {
    console.log(`${i} es múltiplo de 6`);
  } else {
    console.log(i);
  }
}

/*
30. Calcula la suma de los números del 1 al 50 usando do...while.
*/
// RESPUESTA AQUÍ 👇
let ii3 = 1;
let suma4 = 0;

do {
  suma4 += ii3;
  ii3++;
} while (ii3 <= 50);

console.log("La suma de los números del 1 al 50 es:", suma4);


// =======================================================
// COMBINACIÓN DE TEMAS (EJERCICIOS 31 - 40)
// =======================================================

/*
31. Pide un número y muestra todos los números desde 1 hasta ese número.
   Si es múltiplo de 3, muestra "Fizz", si es múltiplo de 5, muestra "Buzz".
*/
// RESPUESTA AQUÍ 👇
let numero5 = parseInt(prompt("Introduce un número:"));

for (let i = 1; i <= numero5; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

/*
32. Pide al usuario un número y calcula su factorial usando un bucle.
*/
// RESPUESTA AQUÍ 👇
let numero6 = parseInt(prompt("Introduce un número para calcular su factorial:"));

if (numero6 < 0) {
  console.log("El factorial no está definido para números negativos.");
} else {
  let factorial = 1;
  for (let i = 1; i <= numero6; i++) {
    factorial *= i;
  }
  console.log(`El factorial de ${numero6} es: ${factorial}`);
}

/*
33. Pide nombre de usuario y contraseña.
   Si usuario es "Kevin" o "Belen" y contraseña es "1234",
   muestra "Acceso autorizado", de lo contrario "Denegado".
*/
// RESPUESTA AQUÍ 👇
let usuario = prompt("Ingresa tu nombre de usuario:");
let contraseña = prompt("Ingresa tu contraseña:");

if ((usuario === "Kevin" || usuario === "Belen") && contraseña === "1234") {
  console.log("Acceso autorizado");
} else {
  console.log("Acceso denegado");
}

/*
34. Pide un número y muestra todos los pares hasta ese número.
   Luego muestra la cantidad total de pares encontrados.
*/
// RESPUESTA AQUÍ 👇
// Pedir un número al usuario
let numero7 = parseInt(prompt("Ingresa un número:"));

// Inicializar contador de pares
let contador = 0;
console.log("Números pares hasta " + numero7 + ":");

for (let i = 1; i <= numero7; i++) {
  if (i % 2 === 0) {
    console.log(i);  
    contador++;     
  }
}
console.log("Cantidad total de números pares: " + contador);

/*
35. Calcula la suma de todos los múltiplos de 3 y 5 entre 1 y 100.
*/
// RESPUESTA AQUÍ 👇
let suma5 = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 || i % 5 === 0) {
    suma5 += i; 
  }
}
console.log("La suma de todos los múltiplos de 3 o 5 entre 1 y 100 es: " + suma5);

/*
36. Pide un número y muestra si es primo o no, usando un bucle para verificar divisores.
*/
// RESPUESTA AQUÍ 👇
let numero8 = parseInt(prompt("Ingresa un número:"));
let esPrimo = true;

if (numero8 <= 1) {
  esPrimo = false;
} else {
  for (let i = 2; i < numero8; i++) {
    if (numero8 % i === 0) {
      esPrimo = false;
      break;
    }
  }
}

if (esPrimo) {
  console.log(numero + " es un número primo.");
} else {
  console.log(numero + " NO es un número primo.");
}

/*
37. Simula un inicio de sesión:
   Tienes 3 intentos para ingresar correctamente usuario="admin" y contraseña="1234".
   Si falla los 3 intentos, muestra "Acceso bloqueado".
*/
// RESPUESTA AQUÍ 👇    kevin :v
let usuarioCorrecto = "admin";
let contrasenaCorrecta = "1234";
let intentos = 3;
let accesoConcedido = false;

for (let i = 1; i <= intentos; i++) {
  let usuario = prompt("Ingresa el usuario:");
  let contrasena = prompt("Ingresa la contraseña:");

  if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
    console.log("Acceso autorizado");
    accesoConcedido = true;
    break; // sale del bucle si es correcto
  } else {
    console.log("Usuario o contraseña incorrectos. Intento " + i + " de " + intentos);
  }
}

if (!accesoConcedido) {
  console.log("Acceso bloqueado");
}

/*
38. Pide 5 números y calcula su suma total y promedio.
*/
// RESPUESTA AQUÍ 👇
let suma6 = 0;
let cantidad = 5;

for (let i = 1; i <= cantidad; i++) {
  let numero = parseFloat(prompt("Ingresa el número " + i + ":"));
  suma6 = suma6 + numero;
}
let promedio = suma6 / cantidad;
console.log("La suma total es: " + suma6);
console.log("El promedio es: " + promedio);

/*
39. Muestra los números del 1 al 50.
   Si el número es divisible por 3 muestra "Fizz",
   si es divisible por 5 muestra "Buzz",
   si es divisible por ambos muestra "FizzBuzz".
*/
// RESPUESTA AQUÍ 👇
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

/*
40. Juego de adivinar número:
   Genera un número aleatorio entre 1 y 10.
   Usa un bucle para pedir al usuario que adivine.
   Da pistas si el número es mayor o menor.
   El juego termina cuando adivina.
*/
// RESPUESTA AQUÍ 👇
let numeroSecreto = Math.floor(Math.random() * 10) + 1; 
let adivinanza = 0;

while (adivinanza !== numeroSecreto) {
  adivinanza = parseInt(prompt("Adivina el número (entre 1 y 10):"));

  if (adivinanza < numeroSecreto) {
    console.log("El número secreto es MAYOR.");
  } else if (adivinanza > numeroSecreto) {
    console.log("El número secreto es MENOR.");
  } else {
    console.log("¡Felicidades! Adivinaste el número: " + numeroSecreto);
  }
}
