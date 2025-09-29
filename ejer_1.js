let producto = prompt("Ingresa el nombre del producto"); // Solicita el nombre del producto al usuario
let precio = parseFloat(prompt("Ingresa el precio del producto")); // Solicita el precio del producto al usuario
let cantidad = parseInt(prompt("Ingresa la cantidad de productos")); // Solicita la cantidad de productos al usuario

let total = precio * cantidad; // Calcula el total

alert("El total a pagar por" + cantidad + "unidades de" + producto + "es: $ " + total) // Muestra el total a pagar al usuario