/*
 * Arquivo: questao3.js
 * Autor: Emili Nicole
 * Pergunta: 3. Faça um programa que leia dois Arrays de valores numéricos (Number) fornecido pelo usuário, no formato “[n,n,n]”, testando se os valores do Arrays digitados são realmente numéricos (Number), retornando uma mensagem de erro caso os valores não sejam válidos. Caso sejam válidos, você deverá executar uma operação de produto escalar dos Arrays fornecidos. Note que você deverá criar uma função de multiplicação de vetores (que pode chamar de “produtoEscalarVet(a,b)”).
 */

const readline = require('readline');

// Configuração do leitor de teclado
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function produtoEscalarVet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
        return "Erro: Parâmetros devem ser Arrays.";
    }
    
    // Testa se os valores são realmente numéricos
    if (!a.every(v => typeof v === 'number') || !b.every(v => typeof v === 'number')) {
        return "Erro: Os Arrays devem conter apenas valores numéricos.";
    }
    
    if (a.length !== b.length) {
        return "Erro: Os Arrays devem ter o mesmo tamanho.";
    }

    let produto = 0;
    for (let i = 0; i < a.length; i++) {
        produto += a[i] * b[i];
    }
    
    return produto;
}

function lerArrayDoUsuario(mensagem) {
    return new Promise((resolve) => {
        function ask() {
            rl.question(mensagem, (input) => {
                try {
                    const arr = JSON.parse(input);
                    
                    if (Array.isArray(arr)) {
                        resolve(arr);
                    } else {
                        console.log('Entrada inválida. Por favor, digite no formato de Array: [n,n,n]');
                        ask();
                    }
                } catch (error) {
                    console.log('Erro de formatação. Lembre-se de usar colchetes e separar por vírgulas: [n,n,n]');
                    ask();
                }
            });
        }
        ask(); 
    });
}

async function executar() {
    console.log("--- CÁLCULO DE PRODUTO ESCALAR ---");
    console.log("Atenção: Digite os arrays no formato [1,2,3]\n");
    
    const arrayA = await lerArrayDoUsuario("Digite o PRIMEIRO array numérico: ");
    const arrayB = await lerArrayDoUsuario("Digite o SEGUNDO array numérico: ");

    const resultado = produtoEscalarVet(arrayA, arrayB);
    
    console.log("\n--- RESULTADO ---");
    console.log(resultado);
    
    rl.close();
}

executar();