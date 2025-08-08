const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: " você é um(a) programador(a) que precisa consertar o "Legado", um código antigo que mantém a cidade funcionando. O problema é que a luz está falhando, e o código é confuso. VocÊ tem que fazer escolhas importantes para salvar a cidade. como começar?",
        alternativas: [
            {
                texto: "Corrigir o problema rápido.",
                afirmacao: "você corrigi o código, a luz volta, mas o código fica instável. Novos problemas aparecerão logo. "
            },
            {
                texto: "Entender o código primeiro.",
                afirmacao: "Você para para entender o código. Pode demorar mais e a luz pode acabar. Mas a solução será forte e duradoura."
            }
        ]
    },
    {
        enunciado: "Após ter achado uma solução, você planeja como consertar o trecho de código:",
        alternativas: [
            {
                texto: " Usar um código moderno.",
                afirmacao: "Com a solução em mente, você decide usar um código mais moderno. O código fica melhor, mas pode não funcionar com o resto do sistema antigo, causando mais erros."
            },
            {
                texto: "Fazer uma pequena correção no código antigo.",
                afirmacao: "Com a solução em mente, você decide fazer uma pequena coreção no código antigo. A correção é segura e não causa novos problemas. Mas o código não melhora."
            }
        ]
    },
    {
        enunciado: "O governo e o povo da cidade lhe apressão para corrigir rápido o problema. O que fazer com um prazo apertado",
        alternativas: [
            {
                texto: "Trabalhar mais para substituir uma função ruim.",
                afirmacao: "Com a pressão da cidade e do governo você decide apressar o processo. O projeto fica pronto no prazo, mas você fica muito cansado(a)."
            },
            {
                texto: "Pedir mais tempo para fazer um trabalho melhor.",
                afirmacao: "Com a pressão da cidade e do governo, você pede um pouco mais de tempo para concluir o código com mais segurança. A cidade pode reclamar da demora. Mas a solução será a melhor possível, garantindo a segurança por muitos anos."
            }
        ]
    },
    {
        enunciado: "quando você chega no fim da programação, um mínimo bug começam a aparecer.O que você faz:",
        alternativas: [
            {
                texto: "Ignorar o bug.",
                afirmacao: "Um bug aparece e você decide ignora-lo. A cidade continua funcionando, mas o bug pode crescer e causar um grande problema depois."
            },
            {
                texto: "Avisar e consertar o bug.",
                afirmacao: "Um bug aparece no código e você decide alertar o governo e concertar o código. Pode atrasar a entrega. Mas mostra profissionalismo e garante um sistema 100% seguro."
            }
        ]
    },
    {
        enunciado: "Com o trabalho finalizado, o prefeito da cidade pede para você não compartilhar com o povo o código utilizado, e em troca ele te dará riquezas",
        alternativas: [
            {
                texto: "Seguir a ordem do prefeito e não compartilhar.",
                afirmacao: "Você é recompensado, mas a comunidade de programadores fica sem poder ajudar."
            },
            {
                texto: "Compartilhar o código para que todos ajudem.",
                afirmacao: "Você compartilha o código usado com a comunidade de programadores. O prefeito pode ficar bravo, mas a cidade terá uma versão do Legado muito melhor, feita por todos. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
