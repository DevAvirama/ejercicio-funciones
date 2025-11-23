function calcularCuadrado (){
    let lado = document.getElementById('lado-cuadrado').valueAsNumber
    let area = lado * lado

    alert("El area de tu cuadrado es de: " + area)
}   

function calcularRectangulo (){
    let base = document.getElementById('base-rectangulo').valueAsNumber
    let altura = document.getElementById('altura-rectangulo').valueAsNumber
    let area = base * altura

    alert("EL area de tu rectangulo es de: " + area)
}

function calcularTriangulo (){
    let base = document.getElementById('base-triangulo').valueAsNumber
    let altura = document.getElementById('altura-triangulo').valueAsNumber
    let area = (base * altura) / 2

    alert("El area de tu triangulo es de: " + area)
}

function calcularCirculo (){
    let radio = document.getElementById('radio-circulo').valueAsNumber
    let area = Math.PI * (radio * radio)

    alert("El area de tu circulo es de: " + area)
}  

function calcularTrapecio (){
    let baseMayor = document.getElementById('base-mayor-trapecio').valueAsNumber
    let baseMenor = document.getElementById('base-menor-trapecio').valueAsNumber
    let altura = document.getElementById('altura-trapecio').valueAsNumber
    let area = ((baseMayor + baseMenor) / 2) * altura

    alert("El area de tu trapecio es de: " + area)
}

function calcularParalelogramo (){
    let base = document.getElementById('base-paralelogramo').valueAsNumber
    let altura = document.getElementById('altura-paralelogramo').valueAsNumber
    let area = base * altura

    alert("El area de tu paralelogramo es de: " + area)
}

function calcularRombo (){
    let diagonalMayor = document.getElementById('diagonal-mayor-rombo').valueAsNumber
    let diagonalMenor = document.getElementById('diagonal-menor-rombo').valueAsNumber
    let area = (diagonalMayor * diagonalMenor) / 2

    alert("El area de tu rombo es de: " + area)
}

function calcularCometa (){
    let diagonalMayor = document.getElementById('diagonal-mayor-cometa').valueAsNumber
    let diagonalMenor = document.getElementById('diagonal-menor-cometa').valueAsNumber
    let area = (diagonalMayor * diagonalMenor) / 2

    alert("El area de tu cometa es de: " + area)
}