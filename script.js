const btnNumero = document.getElementById("btnNumero");
const btnVariables = document.getElementById("btnVariables");
const btnTablas = document.getElementById("btnTablas");

const resultado = document.getElementById("resultado");

btnNumero.addEventListener("click", juegoNumero);
btnVariables.addEventListener("click", intercambioVariables);
btnTablas.addEventListener("click", tablasMultiplicar);

// EJERCICIO 1

function juegoNumero() {

    resultado.style.display = "block";

    let numeroSecreto = Math.floor(Math.random() * 10) + 1;
    let numeroUsuario;
    let intentos = 0;

    while (numeroUsuario !== numeroSecreto) {

        numeroUsuario = Number(
            prompt("Introduce un número del 1 al 10")
        );

        intentos++;

        if (numeroUsuario !== numeroSecreto) {
            alert("No has acertado");
        }
    }

    resultado.innerHTML = `
        <h3>Ejercicio 1</h3>
        <p>¡Has acertado!</p>
        <p>Número secreto: ${numeroSecreto}</p>
        <p>Intentos realizados: ${intentos}</p>
    `;
}

// EJERCICIO 2

function intercambioVariables() {

    resultado.style.display = "block";

    let x = 5;
    let y = 8;

    resultado.innerHTML = `
        <h3>Ejercicio 2</h3>
        <p>Antes:</p>
        <p>X = ${x}</p>
        <p>Y = ${y}</p>
    `;

    let temporal = x;
    x = y;
    y = temporal;

    resultado.innerHTML += `
        <br>
        <p>Después del intercambio:</p>
        <p>X = ${x}</p>
        <p>Y = ${y}</p>
    `;
}

// EJERCICIO 3

function tablasMultiplicar() {

    resultado.style.display = "block";

    let salida = "<h3>Ejercicio 3 - Tablas de multiplicar</h3>";

    for (let tabla = 1; tabla <= 10; tabla++) {

        salida += `<h4>Tabla del ${tabla}</h4>`;

        for (let numero = 0; numero <= 10; numero++) {

            salida += `
                ${tabla} x ${numero} = ${tabla * numero}<br>
            `;
        }

        salida += "<hr>";
    }

    resultado.innerHTML = salida;
}