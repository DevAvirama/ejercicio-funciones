function calcularTriangulo() {
    const base_input = document.getElementById('base-triangulo');
    const altura_input  = document.getElementById('altura-triangulo');
    const valorResultado = document.getElementById('valor-resultado');
    const container = document.getElementById('resultado-container');
    
    const base = parseFloat(base_input.value);
    const altura = parseFloat(altura_input.value);

    if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0 ) {
        alert("Por favor ingresa un número válido");
        return;
    }

        const area = (base * altura) / 2;

        valorResultado.innerText = area;
        container.classList.remove('d-none');
}