const form = document.getElementById("form");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const data = document.getElementById("data");
const lista = document.getElementById("lista");
const botaoInstalar = document.getElementById("instalar");

let entradas = JSON.parse(localStorage.getItem("entradas")) || [];

function salvarLocalStorage() {
    localStorage.setItem("entradas", JSON.stringify(entradas));
}

function mostrarEntradas() {
    lista.innerHTML = "";

    entradas.forEach((entrada, index) => {
        const item = document.createElement("li");

        const tituloItem = document.createElement("h3");
        tituloItem.textContent = entrada.titulo;

        const descricaoItem = document.createElement("p");
        descricaoItem.textContent = entrada.descricao;

        const dataItem = document.createElement("small");
        dataItem.textContent = entrada.data;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");
        botaoExcluir.type = "button";

        botaoExcluir.addEventListener("click", () => {
            removerEntrada(index);
        });

        item.append(
            tituloItem,
            descricaoItem,
            dataItem,
            document.createElement("br"),
            document.createElement("br"),
            botaoExcluir
        );

        lista.appendChild(item);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const novaEntrada = {
        titulo: titulo.value.trim(),
        descricao: descricao.value.trim(),
        data: data.value
    };

    entradas.push(novaEntrada);

    salvarLocalStorage();
    mostrarEntradas();

    form.reset();
});

function removerEntrada(index) {
    entradas.splice(index, 1);

    salvarLocalStorage();
    mostrarEntradas();
}

mostrarEntradas();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            await navigator.serviceWorker.register("service-worker.js");
            console.log("Service Worker registrado.");
        } catch (erro) {
            console.error(erro);
        }
    });
}

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();

    deferredPrompt = event;
    botaoInstalar.hidden = false;
});

botaoInstalar.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    botaoInstalar.hidden = true;

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    deferredPrompt = null;
});