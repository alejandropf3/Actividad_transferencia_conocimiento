let minutos = parseInt(prompt("Ingresa un numero de minutos")); // Solicita un numero de minutos al usuario
let minutos_restantes = minutos % 60; // Calcula los minutos restantes
let horas = (minutos - minutos_restantes) / 60; // Calcula las horas

alert(minutos + " minutos son: " + horas + " horas y " + minutos_restantes + " minutos"); // Muestra el resultado al usuario
