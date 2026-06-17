// DESAFIO PRÁTICO - SIMULADOR DE CHECKOUT

// Função responsável por verificar se existe estoque
function verificarEstoque(produtoId) {

    // Retorna uma Promise
    return new Promise((resolve, reject) => {

        // Simula uma demora de 1 segundo para consultar o estoque
        setTimeout(() => {

            // Verifica se o ID do produto é maior que 0
            if (produtoId > 0) {

                // Resolve a Promise (sucesso)
                resolve(`Produto ${produtoId} disponível em estoque.`);

            } else {

                // Rejeita a Promise (erro)
                reject(new Error("Falta de estoque para o produto informado."));
            }

        }, 1000); // 1000 milissegundos = 1 segundo
    });
}


// Função responsável por processar o pagamento
function processarPagamento(valor) {

    // Retorna uma Promise
    return new Promise((resolve, reject) => {

        // Simula uma demora de 1,5 segundos para processar o pagamento
        setTimeout(() => {

            // Verifica se o valor é maior que zero
            if (valor > 0) {

                // Pagamento aprovado
                resolve(`Pagamento de R$ ${valor} aprovado.`);

            } else {

                // Pagamento recusado
                reject(new Error("Saldo insuficiente para concluir a compra."));
            }

        }, 1500); // 1500 milissegundos = 1,5 segundos
    });
}


// Função principal do sistema
// async permite utilizar await dentro dela
async function finalizarCompra(produtoId, valorTotal) {

    try {

        // Exibe mensagem inicial
        console.log("Iniciando checkout...\n");

        // Aguarda a verificação do estoque terminar
        const resultadoEstoque = await verificarEstoque(produtoId);

        // Mostra o resultado da verificação
        console.log(resultadoEstoque);

        // Aguarda o processamento do pagamento terminar
        const resultadoPagamento = await processarPagamento(valorTotal);

        // Mostra o resultado do pagamento
        console.log(resultadoPagamento);

        // Mensagem de sucesso
        console.log("\nCompra finalizada com sucesso!");

    } catch (erro) {

        // Captura qualquer erro ocorrido nas Promises
        console.error("\nFalha na operação:");

        // Mostra apenas a mensagem do erro
        console.error(erro.message);
    }
}
// TESTES



// TESTE 1 - Compra realizada com sucesso
// Produto existe e pagamento possui valor válido
finalizarCompra(5, 50000);


// TESTE 2 - Falha por falta de estoque
// Descomente para testar
// finalizarCompra(0, 100);


// TESTE 3 - Falha no pagamento
// Descomente para testar
// finalizarCompra(1, 0);