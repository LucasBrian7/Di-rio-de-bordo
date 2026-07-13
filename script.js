const form = document.getElementById("form");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const data = document.getElementById("data");
const lista = document.getElementById("lista");

let entradas = JSON.parse(localStorage.getItem("entradas")) || [];

function salvarLocalStorage() {
    localStorage.setItem("entradas", JSON.stringify(entradas));
}

function mostrarEntradas() {

    lista.innerHTML = "";

    entradas.forEach((entrada, index) => {

        const item = document.createElement("li");

        item.innerHTML = `
            <h3>${entrada.titulo}</h3>
            <p>${entrada.descricao}</p>
            <small>${entrada.data}</small>
            <br><br>
            <button class="excluir" onclick="removerEntrada(${index})">
                Excluir
            </button>
        `;

        lista.appendChild(item);

    });

}

form.addEventListener("submit", function(event){

    event.preventDefault();

    const novaEntrada = {
        titulo: titulo.value,
        descricao: descricao.value,
        data: data.value
    };

    entradas.push(novaEntrada);

    salvarLocalStorage();

    mostrarEntradas();

    form.reset();

});

function removerEntrada(index){

    entradas.splice(index,1);

    salvarLocalStorage();

    mostrarEntradas();

}

mostrarEntradas();

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("service-worker.js")
            .then(() => console.log("Service Worker registrado."))
            .catch(error => console.log(error));

    });

}

let deferredPrompt;

const botaoInstalar = document.getElementById("instalar");

window.addEventListener("beforeinstallprompt", (event) => {

    event.preventDefault();

    deferredPrompt = event;

    botaoInstalar.hidden = false;

});

botaoInstalar.addEventListener("click", async () => {

    botaoInstalar.hidden = true;

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    deferredPrompt = null;

});