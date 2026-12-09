// Seleciona os elementos do HTML que serão usados
const formulario = document.getElementById("form-orcamento");
const selectJogo = document.getElementById("jogo-escolhido");
const inputQuantidade = document.getElementById("quantidade");
const inputCupom = document.getElementById("cupom");
const caixaResultado = document.getElementById("resultado-orcamento");
const botaoLimpar = document.getElementById("btn-limpar");

// Escuta o evento de envio (submit) do formulário
formulario.addEventListener("submit", function (evento) {
   
    evento.preventDefault();

    
    const valorJogoTexto = selectJogo.value;
    const quantidadeTexto = inputQuantidade.value;
    const cupomDigitado = inputCupom.value.trim().toUpperCase();

    // Validação 1: verifica se um jogo foi escolhido
    if (valorJogoTexto === "") {
        mostrarMensagem("Erro: Por favor, selecione um jogo da lista.", "erro");
        return;
    }

    // Converte os textos para números
    const precoUnitario = parseFloat(valorJogoTexto);
    const quantidade = parseInt(quantidadeTexto);

    
    if (isNaN(quantidade) || quantidade < 1 || quantidade > 20) {
        mostrarMensagem("Erro: Informe uma quantidade válida entre 1 e 20 cópias.", "erro");
        return;
    }

    // Cálculo do valor bruto
    let total = precoUnitario * quantidade;
    let textoDesconto = "";

    // Verifica se o cupom INDIE10 foi aplicado
    if (cupomDigitado === "INDIE10") {
        const desconto = total * 0.10;
        total = total - desconto;
        textoDesconto = " (com 10% de desconto do cupom INDIE10)";
    } else if (cupomDigitado !== "") {
        mostrarMensagem("Erro: Cupom inválido. Use INDIE10 ou deixe o campo em branco.", "erro");
        return;
    }

    // Formata o valor final para o padrão brasileiro (ex: 70,00)
    const totalFormatado = total.toFixed(2).replace(".", ",");

    // Pega o nome do jogo selecionado no <select>
    const nomeJogo = selectJogo.options[selectJogo.selectedIndex].text;

    
    mostrarMensagem(
        "Resumo: " + quantidade + "x " + nomeJogo + " — Total: R$ " + totalFormatado + textoDesconto,
        "sucesso"
    );
});

// Escuta o clique no botão "Limpar" para resetar o formulário e a mensagem
botaoLimpar.addEventListener("click", function () {
    formulario.reset();
    caixaResultado.textContent = 'Preencha os campos acima e clique em "Calcular Total".';
    caixaResultado.className = "caixa-resultado";
});


function mostrarMensagem(texto, tipo) {
    caixaResultado.textContent = texto;

    if (tipo === "sucesso") {
        caixaResultado.className = "caixa-resultado resultado-sucesso";
    } else {
        caixaResultado.className = "caixa-resultado resultado-erro";
    }
}