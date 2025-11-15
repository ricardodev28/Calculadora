# Calculadora em JavaScript - Fundamentos de Lógica de Programação

Este projeto é uma calculadora funcional criada para demonstrar os conceitos fundamentais de lógica de programação usando JavaScript.

## 📚 Conceitos Aprendidos

### 1. **Variáveis**
Variáveis armazenam dados que podem ser usados e modificados durante a execução do programa.
```javascript
let displayValue = '0';        // Armazena o valor exibido
let primeiroNumero = null;     // Armazena o primeiro número da operação
let operador = null;           // Armazena o operador (+, -, *, /)
```

### 2. **Funções**
Funções são blocos de código reutilizáveis que executam uma tarefa específica.
```javascript
function inserirNumero(numero) {
    // Código aqui
}
```

### 3. **Condicionais (if/else)**
Permitem que o programa tome decisões baseadas em condições.
```javascript
if (displayValue === '0') {
    displayValue = numero;
} else {
    displayValue = displayValue + numero;
}
```

### 4. **Switch Case**
Útil para escolher entre múltiplas opções baseadas no valor de uma variável.
```javascript
switch (operador) {
    case '+':
        resultado = primeiroNumero + segundoNumero;
        break;
    case '-':
        resultado = primeiroNumero - segundoNumero;
        break;
}
```

### 5. **Operadores**
- **Aritméticos**: `+`, `-`, `*`, `/` (adição, subtração, multiplicação, divisão)
- **Comparação**: `===`, `!==` (igualdade estrita)
- **Lógicos**: `&&` (E), `||` (OU), `!` (NÃO)

### 6. **Manipulação de Strings**
```javascript
displayValue.slice(0, -1);  // Remove o último caractere
displayValue.indexOf('.');  // Procura um caractere na string
displayValue + numero;      // Concatena strings
```

### 7. **Conversão de Tipos**
```javascript
parseFloat(displayValue);  // Converte string para número decimal
String(resultado);         // Converte número para string
```

### 8. **Eventos**
Eventos permitem que o código responda a ações do usuário.
```html
<button onclick="inserirNumero('7')">7</button>
```

### 9. **DOM (Document Object Model)**
Manipulação de elementos HTML através do JavaScript.
```javascript
document.getElementById('display');  // Seleciona um elemento
display.value = displayValue;        // Modifica o valor
```

### 10. **Tratamento de Erros**
Prevenção de erros comuns (como divisão por zero).
```javascript
if (segundoNumero === 0) {
    displayValue = 'Erro';
    return;
}
```

## 🚀 Como Usar

1. Abra o arquivo `calculadora.html` em um navegador web
2. Use os botões para inserir números e operadores
3. Clique em `=` para calcular o resultado
4. Use `C` para apagar o último dígito
5. Use `CE` para limpar tudo

## 📁 Estrutura dos Arquivos

- **calculadora.html**: Estrutura HTML da calculadora
- **calculadora.js**: Lógica JavaScript da calculadora
- **style.css**: Estilos visuais da calculadora
- **README.md**: Este arquivo de documentação

## 🎯 Exercícios Sugeridos

1. Adicione um botão para calcular a raiz quadrada
2. Adicione um botão para calcular porcentagem
3. Adicione suporte para números negativos
4. Adicione histórico de cálculos
5. Adicione suporte para teclado (eventos de teclado)

## 💡 Dicas de Aprendizado

- Leia o código linha por linha e tente entender o que cada parte faz
- Experimente modificar valores e ver o que acontece
- Adicione `console.log()` para ver valores durante a execução
- Tente adicionar novas funcionalidades por conta própria

## 📖 Próximos Passos

Depois de entender este projeto, você pode:
- Aprender sobre arrays e loops
- Estudar objetos e classes
- Explorar funções avançadas (arrow functions, callbacks)
- Aprender sobre manipulação de eventos mais complexa

Bons estudos! 🎓


