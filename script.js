// Função tradicional
function saudacao(nome) {
    return `Olá, ${nome}!`;
}

// Função arrow (mesma coisa, forma moderna e enxuta)
const dobro = (numero) => numero * 2;

// Condicional
function verificarMaioridade(idade) {
    if (idade >= 18) {
        return "Você é maior de idade.";
    } else {
        return "Você é menor de idade.";
    }
}

console.log(saudacao("Rodrigo")); // Saída: Olá, Rodrigo!
console.log(dobro(10));
console.log(verificarMaioridade(30)); // Saída: Você é maior de idade.