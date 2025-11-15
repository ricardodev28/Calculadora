// ============================================
// CALCULADORA - FUNDAMENTOS DE LÓGICA
// ============================================

// VARIÁVEIS GLOBAIS
// Armazenam o estado atual da calculadora
let displayValue = '0';        // Valor exibido no display
let primeiroNumero = null;     // Primeiro número da operação
let operador = null;           // Operador selecionado (+, -, *, /)
let aguardandoSegundoNumero = false;  // Flag para controlar o fluxo

// FUNÇÃO: Atualizar o display
// Conceito: Função que modifica o DOM (Document Object Model)
function atualizarDisplay() {
    const display = document.getElementById('display');
    display.value = displayValue;
}

// FUNÇÃO: Inserir número
// Conceito: Manipulação de strings e condicionais
function inserirNumero(numero) {
    // Se estiver aguardando o segundo número, substitui o display
    if (aguardandoSegundoNumero) {
        displayValue = numero;
        aguardandoSegundoNumero = false;
    } else {
        // Se o display mostrar "0", substitui; senão, concatena
        displayValue = displayValue === '0' ? numero : displayValue + numero;
    }
    atualizarDisplay();
}

// FUNÇÃO: Inserir operador
// Conceito: Lógica condicional e controle de fluxo
function inserirOperador(operadorSelecionado) {
    const valorAtual = parseFloat(displayValue);  // Converte string para número
    
    // Se já existe um operador e um primeiro número, calcula primeiro
    if (operador && !aguardandoSegundoNumero) {
        calcular();
    }
    
    // Armazena o primeiro número e o operador
    primeiroNumero = valorAtual;
    operador = operadorSelecionado;
    aguardandoSegundoNumero = true;
}

// FUNÇÃO: Calcular resultado
// Conceito: Switch case e operações matemáticas
function calcular() {
    // Verifica se temos todos os dados necessários
    if (operador === null || primeiroNumero === null) {
        return;  // Retorna sem fazer nada se não houver operação
    }
    
    const segundoNumero = parseFloat(displayValue);
    let resultado;
    
    // Switch case: escolhe a operação baseada no operador
    switch (operador) {
        case '+':
            resultado = primeiroNumero + segundoNumero;
            break;
        case '-':
            resultado = primeiroNumero - segundoNumero;
            break;
        case '*':
            resultado = primeiroNumero * segundoNumero;
            break;
        case '/':
            // Tratamento de erro: divisão por zero
            if (segundoNumero === 0) {
                displayValue = 'Erro';
                atualizarDisplay();
                resetar();
                return;
            }
            resultado = primeiroNumero / segundoNumero;
            break;
        default:
            return;  // Se o operador não for reconhecido, retorna
    }
    
    // Arredonda o resultado para evitar problemas de ponto flutuante
    resultado = Math.round(resultado * 100000000) / 100000000;
    
    // Atualiza o display com o resultado
    displayValue = String(resultado);
    atualizarDisplay();
    
    // Reseta as variáveis para a próxima operação
    resetar();
}

// FUNÇÃO: Inserir ponto decimal
// Conceito: Validação e manipulação de strings
function inserirDecimal() {
    // Se estiver aguardando o segundo número, inicia com "0."
    if (aguardandoSegundoNumero) {
        displayValue = '0.';
        aguardandoSegundoNumero = false;
    } else if (displayValue.indexOf('.') === -1) {
        // Se não houver ponto decimal, adiciona um
        displayValue += '.';
    }
    // Se já houver ponto, não faz nada (evita múltiplos pontos)
    atualizarDisplay();
}

// FUNÇÃO: Limpar (apaga o último dígito)
// Conceito: Manipulação de strings
function limpar() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);  // Remove o último caractere
    } else {
        displayValue = '0';
    }
    atualizarDisplay();
}

// FUNÇÃO: Limpar tudo
// Conceito: Reset de variáveis
function limparTudo() {
    displayValue = '0';
    resetar();
    atualizarDisplay();
}

// FUNÇÃO: Resetar variáveis da operação
// Conceito: Função auxiliar para reutilização de código
function resetar() {
    primeiroNumero = null;
    operador = null;
    aguardandoSegundoNumero = false;
}

// Inicialização: Garante que o display está correto ao carregar
atualizarDisplay();


