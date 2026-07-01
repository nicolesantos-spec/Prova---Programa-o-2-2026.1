/*
 * Arquivo: questao4.js
 * Autor: Emili Nicole
 * Pergunta: Faça um programa que leia duas matrizes numéricas de entrada e realize o dot product delas, testando se possuem, realmente, valores numéricos. Para entendermos melhor como funciona o produto de matrizes. Mostre que seu programa funciona para valores de matrizes válidos e inválidos. Lembre de fazer uma função que leia do usuário os valores das matrizes.
 */

const readline = require('readline');

// Função matemática desenvolvida por você
function produtoMatrizes(matrizA, matrizB) {
    if (!Array.isArray(matrizA) || !Array.isArray(matrizB)) return "Erro: Inválido.";
    if (matrizA[0].length !== matrizB.length) return "Erro: Dimensões incompatíveis.";

    let matrizC = [];
    
    for (let i = 0; i < matrizA.length; i++) {
        matrizC[i] = [];
        for (let j = 0; j < matrizB[0].length; j++) {
            let soma = 0;
            for (let k = 0; k < matrizA[0].length; k++) {
                // Trava de segurança para garantir que são apenas números
                if (typeof matrizA[i][k] !== 'number' || typeof matrizB[k][j] !== 'number') {
                    return "Erro: Matrizes devem conter apenas valores numéricos.";
                }
                soma += matrizA[i][k] * matrizB[k][j];
            }
            matrizC[i][j] = soma;
        }
    }
    
    return matrizC;
}

// Função para ler dados do usuário
function lerMatrizDoTerminal(mensagem) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise((resolve) => {
        function ask() {
            rl.question(mensagem, (input) => {
                try {
                    // Transforma o texto digitado (ex: "[[1,2],[3,4]]") em um Array
                    const matriz = JSON.parse(input);
                    if (Array.isArray(matriz)) {
                        rl.close();
                        resolve(matriz);
                    } else {
                        console.log('Entrada inválida. Certifique-se de digitar uma matriz estruturada em colchetes.');
                        ask();
                    }
                } catch (error) {
                    console.log('Formato incorreto! Digite a matriz no formato válido, ex: [[1,2],[3,4]]');
                    ask();
                }
            });
        }
        ask();
    });
}

// Função principal que executa os testes automáticos e a leitura
async function executarAvaliacao() {
    console.log("=========================================");
    console.log("--- TESTES AUTOMÁTICOS DA QUESTÃO 4 ---");
    console.log("=========================================\n");

    // 1. Caminho Feliz (Matrizes Válidas)
    let matrizA = [[1, 2], [3, 4]];
    let matrizB = [[5, 6], [7, 8]];
    console.log("Teste 1 - Válido (A x B):");
    console.table(produtoMatrizes(matrizA, matrizB)); 

    // 2. Caminho de Erro (Dimensões incompatíveis)
    console.log("\nTeste 2 - Inválido (Dimensões incompatíveis):");
    console.log(produtoMatrizes([[1, 2]], [[3, 4], [5, 6], [7, 8]])); 

    // 3. Caminho de Erro (Textos no lugar de números)
    console.log("\nTeste 3 - Inválido (Valores não-numéricos):");
    console.log(produtoMatrizes([[1, "dois"]], [[3, 4], [5, 6]])); 


    console.log("\n=========================================");
    console.log("--- TESTE INTERATIVO (DADOS DO USUÁRIO) ---");
    console.log("=========================================\n");
    console.log("Por favor, digite as matrizes utilizando colchetes.");
    console.log("Exemplo 2x2: [[1,2],[3,4]]\n");

    // Espera o usuário digitar a primeira e depois a segunda matriz
    const m1 = await lerMatrizDoTerminal("Digite a primeira matriz (A): ");
    const m2 = await lerMatrizDoTerminal("Digite a segunda matriz (B): ");

    console.log("\nResultado do Produto (A x B):");
    const resultado = produtoMatrizes(m1, m2);
    
    // Se o resultado for uma String (erro), imprime com log, se for o Array, imprime como tabela
    if (typeof resultado === 'string') {
        console.log(resultado);
    } else {
        console.table(resultado);
    }
}

// Inicia a execução do programa
executarAvaliacao();