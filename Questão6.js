/*
 * Arquivo: questão6.js
 * Autor: Emili Nicole
 * Pergunta: Faça uma função em Javascript chamada "minhaFlat(arr)" que receba como parâmetro um Array que pode conter outros Arrays aninhados em múltiplos níveis (ex: [1, [2, [3, 4], 5], 6]). A sua função deve retornar um único Array unidimensional contendo todos os elementos originais (ex: [1, 2, 3, 4, 5, 6]), "achatando" a estrutura.
 */

function minhaFlat(arr) {
    // Valida se o parâmetro de entrada é um Array
    if (!Array.isArray(arr)) {
        return null;
    }

    let resultado = [];

    // Chamadas recursivas para percorrer múltiplos níveis de aninhamento
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            resultado = resultado.concat(minhaFlat(arr[i]));
        } else {
            resultado.push(arr[i]);
        }
    }

    return resultado;
}

//TESTES
console.log("--- TESTES QUESTÃO 6 ---");
let aninhado = [1, [2, [3, 4], 5], 6];

console.log("Válido (Níveis aninhados):", minhaFlat(aninhado)); // [1, 2, 3, 4, 5, 6]
console.log("Inválido (String invés de Array):", minhaFlat("Sistemas e Mídias")); // null