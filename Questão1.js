/*
 * Arquivo: questao1.js
 * Autor: Emili Nicole
 * Pergunta: 1. Faça uma função Javascript, chamada “minhaSlice(arr,inicio,fim)”, que receba como parâmetros um arr de valores numéricos (você deve testar se são numéricos, caso contrário, a função deve retornar null); o valor de início (“inicio”) e de final (“fim”), ambos do tipo Number e inteiros. A função deve se comportar como a função “slice()” descrita anteriormente, inclusive, testando os valores diferentes de inteiro, retornando “[]”, para estes casos, e aceitando como parâmetro os valores inteiros negativos como parâmetro.
Faça um programa que teste essa função criada com valores válidos e inválidos, mostrando que seu código funciona conforme os requisitos da função (funcionalidades ou “coisas que se deseja que a função faça”), descritos aqui. 
 */

function minhaSlice(arr, inicio, fim) {
    // Testa se o parâmetro é array e se possui apenas valores numéricos
    if (!Array.isArray(arr) || !arr.every(v => typeof v === 'number')) {
        return null;
    }

    // Se for passado um valor diferente de Number, retorna [] ou ""
    if ((inicio !== undefined && typeof inicio !== 'number') || 
        (fim !== undefined && typeof fim !== 'number')) {
        
        // Retorna "" se for diferente de inteiro e [] se diferente de Number
        if (typeof inicio === 'string' || typeof fim === 'string') {
            return "";
        } else {
            return [];
        }
    }

    // Faz com que, se passar número real, use o valor inteiro menor mais próximo
    let i;
    if (inicio !== undefined) {
        i = Math.floor(inicio);
    } else {
        i = 0;
    }

    let f;
    if (fim !== undefined) {
        f = Math.floor(fim);
    } else {
        f = arr.length;
    }

    // Conversão dos índices negativos
    if (i < 0) {
        i = Math.max(0, arr.length + i);
    }
    
    if (f < 0) {
        f = Math.max(0, arr.length + f);
    }

    let resultado = [];
    // Loop que garante que o valor do índice final não seja incluído
    for (let idx = i; idx < f && idx < arr.length; idx++) {
        resultado.push(arr[idx]);
    }

    return resultado;
}

// TESTES 
console.log("--- TESTES QUESTÃO 1 ---");
let arr = [1, 2, 3, 4, 5];
console.log("Válido (0, 2) - Errata:", minhaSlice(arr, 0, 2)); // [1, 2]
console.log("Válido negativo (-2):", minhaSlice(arr, -2)); // [4, 5]
console.log("Válido real (1.5, 3.8):", minhaSlice(arr, 1.5, 3.8)); // [2, 3]
console.log("Inválido Array não numérico:", minhaSlice([1, "a", 3], 0, 2)); // null