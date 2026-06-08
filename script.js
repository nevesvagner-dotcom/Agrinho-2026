// Botão para alternar entre modo claro e modo escuro
const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        botaoTema.textContent = "Modo claro";
    } else {
        botaoTema.textContent = "Modo escuro";
    }
});

// Simulador de práticas sustentáveis
const nivel = document.getElementById("nivel");
const textoNivel = document.getElementById("texto-nivel");
const mensagemImpacto = document.getElementById("mensagem-impacto");

nivel.addEventListener("input", function () {
    const valor = Number(nivel.value);

    textoNivel.textContent = `A propriedade usa ${valor} prática(s) sustentável(is).`;

    if (valor === 0) {
        mensagemImpacto.textContent = "Impacto positivo muito baixo. É preciso melhorar.";
    } else if (valor === 1) {
        mensagemImpacto.textContent = "Impacto positivo inicial. Um bom começo.";
    } else if (valor === 2) {
        mensagemImpacto.textContent = "Impacto positivo moderado.";
    } else if (valor === 3) {
        mensagemImpacto.textContent = "Impacto positivo alto.";
    } else {
        mensagemImpacto.textContent = "Impacto positivo excelente para o meio ambiente.";
    }
});

// Perguntas do quiz
const perguntas = [
    {
        pergunta: "Qual prática ajuda a proteger o solo contra erosão?",
        opcoes: ["Queimar a palhada", "Plantio direto", "Desmatar margens de rios"],
        resposta: "Plantio direto"
    },
    {
        pergunta: "Por que a rotação de culturas é importante?",
        opcoes: [
            "Porque melhora o solo e reduz pragas",
            "Porque elimina a necessidade de água",
            "Porque impede qualquer tipo de plantação"
        ],
        resposta: "Porque melhora o solo e reduz pragas"
    },
    {
        pergunta: "O que são matas ciliares?",
        opcoes: [
            "Plantações de milho",
            "Matas próximas a rios e nascentes",
            "Áreas usadas somente para máquinas"
        ],
        resposta: "Matas próximas a rios e nascentes"
    }
];

const perguntaTexto = document.getElementById("pergunta");
const opcoesDiv = document.getElementById("opcoes");
const botaoIniciar = document.getElementById("botao-iniciar");
const placarTexto = document.getElementById("placar");

let perguntaAtual = 0;
let pontuacao = 0;

// Inicia o quiz
botaoIniciar.addEventListener("click", function () {
    perguntaAtual = 0;
    pontuacao = 0;
    placarTexto.textContent = "Pontuação: 0";
    botaoIniciar.textContent = "Reiniciar quiz";
    mostrarPergunta();
});

// Mostra a pergunta atual na tela
function mostrarPergunta() {
    opcoesDiv.innerHTML = "";

    if (perguntaAtual >= perguntas.length) {
        perguntaTexto.textContent = `Fim do quiz! Você fez ${pontuacao} de ${perguntas.length} pontos.`;
        return;
    }

    const item = perguntas[perguntaAtual];
    perguntaTexto.textContent = item.pergunta;

    item.opcoes.forEach(function (opcao) {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.classList.add("opcao");

        botao.addEventListener("click", function () {
            verificarResposta(botao, opcao);
        });

        opcoesDiv.appendChild(botao);
    });
}

// Verifica se a resposta escolhida está correta
function verificarResposta(botao, respostaEscolhida) {
    const respostaCorreta = perguntas[perguntaAtual].resposta;
    const botoes = document.querySelectorAll(".opcao");

    botoes.forEach(function (item) {
        item.disabled = true;
    });

    if (respostaEscolhida === respostaCorreta) {
        botao.classList.add("correta");
        pontuacao++;
    } else {
        botao.classList.add("errada");
    }

    placarTexto.textContent = `Pontuação: ${pontuacao}`;

    setTimeout(function () {
        perguntaAtual++;
        mostrarPergunta();
    }, 1200);
}