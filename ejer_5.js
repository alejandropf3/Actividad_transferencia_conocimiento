let distancia = parseInt(prompt("Ingresa la distancia recorrida en kilometros")); // Solicita la distancia recorrida al usuario
let velocidad = parseInt(prompt("Ingresa la velocidad promedio en km/h")); // Solicita la velocidad promedio al usuario

let tiempo = distancia / velocidad; // Calcula el tiempo en horas

alert("El tiempo estimado del viaje es: " + tiempo + " horas"); // Muestra el tiempo estimado del viaje al usuario