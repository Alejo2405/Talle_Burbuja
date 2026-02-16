let arr = [];
let pasadas = 0;
let comparaciones = 0;

function generar() {
    arr = [];
    pasadas = 0;
    comparaciones = 0;

    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 90) + 10);
    }

    actualizar();
    limpiarTemp();
}

function actualizar(i = -1, j = -1, ordenadosDesde = arr.length) {
    const cont = document.getElementById("numbers");
    cont.innerHTML = "";

    arr.forEach((num, index) => {
        const div = document.createElement("div");
        div.classList.add("box");
        div.textContent = num;

        if (index === i || index === j) {
            div.classList.add("compare");
        }

        if (index === i) {
            div.classList.add("active");
        }

        if (index >= ordenadosDesde) {
            div.classList.add("sorted");
        }

        cont.appendChild(div);
    });

    document.getElementById("pasadas").textContent = pasadas;
    document.getElementById("comparaciones").textContent = comparaciones;
}

async function burbuja() {
    let n = arr.length;
    let cambio;

    for (let i = 0; i < n - 1; i++) {
        pasadas++;
        cambio = false;

        for (let j = 0; j < n - i - 1; j++) {
            comparaciones++;
            actualizar(j, j + 1, n - i);

            await pausa();

            if (arr[j] > arr[j + 1]) {
                mostrarTemp(arr[j]);

                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                cambio = true;
                actualizar(j, j + 1, n - i);
                await pausa();
            }
        }

        if (!cambio) break;
    }

    actualizar(-1, -1, 0);
    limpiarTemp();
}

function mostrarTemp(valor) {
    document.getElementById("temp").textContent = valor;
}

function limpiarTemp() {
    document.getElementById("temp").textContent = "";
}

function pausa() {
    return new Promise(resolve => setTimeout(resolve, 600));
}
