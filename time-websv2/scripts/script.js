const test = true
let websiteloded = null

function loaded(verify) {
    const mensagem = document.getElementById("mensagem");

    if (verify === true) {
        setTimeout(() => {
            mensagem.textContent = "Tudo carregado! :D";
            websiteloded = true;
            mensagem.style.opacity = "1";
        }, 2000);
    } else {
        mensagem.textContent = "A opção carregar está desativada";
        mensagem.style.opacity = "1";
    }
}

function textani() {
    const mensagem = document.getElementById("mensagem");
    mensagem.style.opacity = "0";
    loaded(test);
}

document.addEventListener("DOMContentLoaded", textani);

