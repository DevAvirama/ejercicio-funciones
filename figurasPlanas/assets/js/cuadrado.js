function calcularCuadrado() {
    const input = document.getElementById('lado-cuadrado');
    const valorResultado = document.getElementById('valor-resultado');
    const container = document.getElementById('resultado-container');
    
    const lado = parseFloat(input.value);

    if (isNaN(lado) || lado <= 0) {
        alert("Por favor ingresa un número válido");
        return;
    }

    const area = lado * lado;

    valorResultado.innerText = area;
    container.classList.remove('d-none');
}