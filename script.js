/* ==================================
   ACESSIBILIDADE - PÁGINA ENEM
================================== */

const corpo = document.body;

const aumentarFonte =
    document.getElementById("aumentarFonte");

const diminuirFonte =
    document.getElementById("diminuirFonte");

const fonteNormal =
    document.getElementById("fonteNormal");

const contraste =
    document.getElementById("contraste");

const lerTexto =
    document.getElementById("lerTexto");

const pararLeitura =
    document.getElementById("pararLeitura");

const status =
    document.getElementById("statusAcessibilidade");

const texto =
    document.getElementById("textoParaLer");


/* ==================================
   TAMANHO DA FONTE
================================== */

let tamanhoFonte =
    Number(localStorage.getItem("tamanhoFonte")) || 20;

function atualizarFonte() {

    corpo.style.setProperty(
        "--tamanho-fonte",
        tamanhoFonte + "px"
    );

    localStorage.setItem(
        "tamanhoFonte",
        tamanhoFonte
    );
}


/* Aumentar */

aumentarFonte.addEventListener("click", function () {

    if (tamanhoFonte < 40) {

        tamanhoFonte += 2;

        atualizarFonte();

        status.textContent =
            "Tamanho da fonte aumentado para " +
            tamanhoFonte +
            " pixels.";
    }
});


/* Diminuir */

diminuirFonte.addEventListener("click", function () {

    if (tamanhoFonte > 14) {

        tamanhoFonte -= 2;

        atualizarFonte();

        status.textContent =
            "Tamanho da fonte diminuído para " +
            tamanhoFonte +
            " pixels.";
    }
});


/* Restaurar */

fonteNormal.addEventListener("click", function () {

    tamanhoFonte = 20;

    atualizarFonte();

    status.textContent =
        "Tamanho normal da fonte restaurado.";
});


/* ==================================
   ALTO CONTRASTE
================================== */

let altoContraste =
    localStorage.getItem("altoContraste") === "true";


function atualizarContraste() {

    if (altoContraste) {

        corpo.classList.add("alto-contraste");

        contraste.setAttribute(
            "aria-pressed",
            "true"
        );

        status.textContent =
            "Alto contraste ativado.";

    } else {

        corpo.classList.remove("alto-contraste");

        contraste.setAttribute(
            "aria-pressed",
            "false"
        );

        status.textContent =
            "Alto contraste desativado.";
    }

    localStorage.setItem(
        "altoContraste",
        altoContraste
    );
}


contraste.addEventListener("click", function () {

    altoContraste = !altoContraste;

    atualizarContraste();
});


/* ==================================
   LEITOR DE TEXTO
================================== */

function lerConteudo() {

    /* Verifica se o navegador possui
       recurso de síntese de voz */

    if (!("speechSynthesis" in window)) {

        status.textContent =
            "Seu navegador não possui suporte ao leitor de texto.";

        return;
    }

    /* Interrompe uma leitura anterior */

    window.speechSynthesis.cancel();


    /* Obtém apenas o texto da área principal */

    const conteudo =
        texto.innerText;


    const fala =
        new SpeechSynthesisUtterance(conteudo);


    /* Português do Brasil */

    fala.lang = "pt-BR";


    /* Velocidade da leitura */

    fala.rate = 0.9;


    /* Tom da voz */

    fala.pitch = 1;


    /* Volume */

    fala.volume = 1;


    fala.onstart = function () {

        status.textContent =
            "Leitura iniciada.";

        lerTexto.setAttribute(
            "aria-label",
            "Leitura em andamento"
        );
    };


    fala.onend = function () {

        status.textContent =
            "Leitura concluída.";

        lerTexto.setAttribute(
            "aria-label",
            "Iniciar leitura do texto"
        );
    };


    fala.onerror = function () {

        status.textContent =
            "Não foi possível realizar a leitura.";
    };


    window.speechSynthesis.speak(fala);
}


/* Botão ler */

lerTexto.addEventListener(
    "click",
    lerConteudo
);


/* ==================================
   PARAR LEITURA
================================== */

pararLeitura.addEventListener(
    "click",
    function () {

        if ("speechSynthesis" in window) {

            window.speechSynthesis.cancel();

            status.textContent =
                "Leitura interrompida.";
        }
    }
);


/* ==================================
   TECLA ESC PARA PARAR LEITURA
================================== */

document.addEventListener(
    "keydown",
    function (evento) {

        if (evento.key === "Escape") {

            if ("speechSynthesis" in window) {

                window.speechSynthesis.cancel();

                status.textContent =
                    "Leitura interrompida pelo teclado.";
            }
        }
    }
);


/* ==================================
   CARREGAR PREFERÊNCIAS SALVAS
================================== */

atualizarFonte();

atualizarContraste();