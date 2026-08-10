/* ======================================================
   BOTÃO DE BOAS-VINDAS
====================================================== */

const btnBoasVindas = document.getElementById("btnBoasVindas");

btnBoasVindas.addEventListener("click", function () {

    alert("Olá! Obrigado por visitar meu currículo.");

});


/* ======================================================
   EXIBIR O NOME DIGITADO
====================================================== */

const btnNome = document.getElementById("btnNome");

btnNome.addEventListener("click", function () {

    const nome = document.getElementById("nome").value;

    const mensagem = document.getElementById("mensagem");

    if (nome.trim() === "") {

        mensagem.innerText = "Digite seu nome antes de enviar.";
        mensagem.style.color = "red";

    } else {

        mensagem.innerText = `Seja bem-vindo(a), ${nome}!`;
        mensagem.style.color = "green";

    }

});


/* ======================================================
   MOSTRAR / OCULTAR HABILIDADES
====================================================== */

const btnMostrar = document.getElementById("btnMostrar");

btnMostrar.addEventListener("click", function () {

    const habilidades = document.getElementById("habilidades");

    if (habilidades.style.display === "none") {

        habilidades.style.display = "block";

        btnMostrar.innerText = "Ocultar Habilidades";

    } else {

        habilidades.style.display = "none";

        btnMostrar.innerText = "Mostrar Habilidades";

    }

});


/* ======================================================
   CONTADOR DE VISITAS (LOCAL STORAGE)
====================================================== */

let visitas = localStorage.getItem("visitas");

if (visitas === null) {

    visitas = 1;

} else {

    visitas = Number(visitas) + 1;

}

localStorage.setItem("visitas", visitas);

console.log("Número de visitas:", visitas);


/* ======================================================
   DESENHO NO CANVAS
====================================================== */

const canvas = document.getElementById("meuCanvas");

const ctx = canvas.getContext("2d");

/* Retângulo */

ctx.fillStyle = "#1565c0";

ctx.fillRect(20, 30, 80, 50);

/* Círculo */

ctx.fillStyle = "#43a047";

ctx.beginPath();

ctx.arc(180, 55, 30, 0, Math.PI * 2);

ctx.fill();

/* Texto */

ctx.fillStyle = "#000";

ctx.font = "16px Arial";

ctx.fillText("HTML • CSS • JS", 90, 110);


/* ======================================================
   ALTERAR O TÍTULO DA PÁGINA
====================================================== */

const titulo = document.getElementById("titulo");

titulo.addEventListener("mouseover", function () {

    titulo.innerText = "Bem-vindo ao meu Currículo!";

});

titulo.addEventListener("mouseout", function () {

    titulo.innerText = "Mateus Stock";

});