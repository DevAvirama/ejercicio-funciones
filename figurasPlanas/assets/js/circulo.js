function calcularCirculo (){
    const input = document.getElementById('radio-circulo')
    const radio = parseFloat(input.value);
    const valorResultado = document.getElementById('valor-resultado');
    const container = document.getElementById('resultado-container');

    if (isNaN(radio) || radio <= 0) {
        alert("Por favor ingresa un número válido");
        return;
    }

    const area = Math.PI * (radio * radio)

    valorResultado.innerText = area.toFixed(2);
    container.classList.remove('d-none');
}  
