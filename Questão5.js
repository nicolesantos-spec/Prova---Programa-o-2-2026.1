/*
 * Arquivo: questão5.js
 * Autor: Emili Nicole
 * Pergunta: escreva uma função em JavaScript que receba dois parâmetros: um texto base (string) e uma substring de busca (string).
A função deve localizar todas as ocorrências exatas da substring dentro do texto (a busca deve ser sensível a letras maiúsculas e minúsculas, ou seja, case-sensitive) e adicionar as tags HTML “<mark>” e “</mark>” imediatamente antes e depois de cada ocorrência encontrada.
Após a formatação, a função deve retornar à nova string resultante.
 */

function destacarTermo(texto, termo) {
    // Validação estrita de string
    if (typeof texto !== 'string' || typeof termo !== 'string') {
        return -1;
    }

    // Retorna null caso a substring não exista no texto
    if (!texto.includes(termo)) {
        return null;
    }

    // Destaca as ocorrências exatas com as tags HTML
    return texto.split(termo).join(`<mark>${termo}</mark>`);
}

//TESTES
console.log("--- TESTES QUESTÃO 5 ---");
const textoBase = "A prototipagem é essencial. Viva a prototipagem!";

console.log("Teste Múltiplo:", destacarTermo(textoBase, "prototipagem"));
console.log("Teste Não Encontrado:", destacarTermo(textoBase, "Javascript")); // null
console.log("Teste Inválido (Número):", destacarTermo(textoBase, 123)); // -1