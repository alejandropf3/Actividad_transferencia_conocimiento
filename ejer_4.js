let km = parseInt(prompt("Ingresa los kilometros recorridos")); // Solicita los kilometros recorridos al usuario
let litros = parseInt(prompt("Ingresa el consumo de gasolina por kilometro (Litros)")); // Solicita los litros consumidos al usuario

let litros_consumidos = km / litros; // Calcula los litros consumidos por km

alert("La gasolida total consumida es: " + litros_consumidos + "litros"); // Muestra el consumo de gasolina al usuario