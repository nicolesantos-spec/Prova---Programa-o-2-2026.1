/*
 * Arquivo: questão2.js
 * Autor: Emili Nicole
 * Pergunta: Crie uma função em Javascript, chamada “minhaIndexOf(arr,valor,inicio)” que se comporte conforme o método descrito.
Faça um programa que use esta função e que demonstre que ela se comporta como deveria, conforme receba parâmetros válidos ou inválidos.
 */

function minhaIndexOf(arr, valor, inicio) {
    // Caso o índice inicial seja omitido, considera 0
    let i;
    
    if (inicio !== undefined) {
        i = inicio;
    } else {
        i = 0;
    }
    
    // Suporte padrão para índices negativos
    if (i < 0) {
        i = Math.max(0, arr.length + i);
    }

    for (let idx = i; idx < arr.length; idx++) {
        if (arr[idx] === valor) {
            // Retorna estritamente o valor numérico do índice
            return idx;
        }
    }
    return -1;
}

//TESTES
console.log("--- TESTES QUESTÃO 2 ---");
let vetorBusca = ["pão", "chocolate", "torta", "farofa"];
console.log("Buscando 'torta':", minhaIndexOf(vetorBusca, "torta")); // 2
console.log("Buscando a partir do índice 2:", minhaIndexOf([10, 20, 30, 20], 20, 2)); // 3
console.log("Buscando elemento inexistente:", minhaIndexOf([1, 2, 3], 100)); // -1