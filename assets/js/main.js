/**
 * Funciones en JavaScript
 */

// Definición de una función
function saludar(nombre) {
    return "Hola, " + nombre + "!";
}

// Llamada a la función
let mensaje = saludar("Santiago");

// Mostrar el resultado en el elemento con id "demo"
document.getElementById("demo").innerHTML = mensaje;

// Otra función para mostrar un mensaje en una alerta
function mostrarMensaje() {
    alert("¡Has hecho clic en el botón!");
}