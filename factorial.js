

function calcularFactorial(numero) {
let resultado = 1;
for (let i = 1; i <= numero; i++) {
 resultado = resultado * i;
}
return resultado;
}

function solicitarYCalcular() {

const entrada = prompt("Ingresa un número entero positivo para calcular su factorial:");


if (entrada === null) {
console.log("El usuario canceló la operación.");
return;
}


const numero = Number(entrada);

const divResultado = document.getElementById("resultado");

if (isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
const mensajeError = "Error: debes ingresar un número entero positivo (o 0).";
console.error(mensajeError, "Valor ingresado:", entrada);
divResultado.textContent = mensajeError;
divResultado.style.color = "red";
return;
}

const factorial = calcularFactorial(numero);


const mensaje = `El factorial de ${numero} es: ${factorial}`;
console.log(mensaje);
divResultado.style.color = "#2c3e50";
divResultado.textContent = mensaje;
}

document.getElementById("btnCalcular").addEventListener("click", solicitarYCalcular);

console.log("----- Pruebas del algoritmo de factorial -----");
console.log("Factorial de 0 =", calcularFactorial(0));
console.log("Factorial de 1 =", calcularFactorial(1));
console.log("Factorial de 4 =", calcularFactorial(4));
console.log("Factorial de 5 =", calcularFactorial(5));
console.log("Factorial de 10 =", calcularFactorial(10));