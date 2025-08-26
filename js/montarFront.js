import {
    produtos
} from "./objetos.js";


// confirmando que o html foi carregado

document.addEventListener('DOMContentLoaded', () => {
    //Recuperando os elementos do HTML - ássando para o JS
    const elMain = document.querySelector("#gridProdutos");
    const elSelectFiltro = document.querySelector("#filtroCategoria");
    const elBtnBuscar = document.querySelector("#btnBuscar");
    const elTextBuscar = document.querySelector("#txtBuscar");


    // função para exibir o grid de produtos

    function exibirProdutos(produtos) {
        produtos.forEach(produto => {
            elMain.innerHTML += `
                <div class="col-md-6 my-3">
                <div class="card mb-3 p-3">
                    <div class="row  d-flex align-items-center">
                        <div class="col-md-4 text-center">
                            <img src="${produto.imagem}" class="w-70 rounded-start" alt="imagem do ${produto.nome}">
                        </div>
                        <div class="col-md-8 text-center text-md-start">
                            <h6 class="">${produto.nome}</h6>
                            <h6>${produto.categoria}</h6>
                            <p>R$${produto.preco.toFixed(2)}</p>
                            <a href="" class="btn btn-success">Comprar agora!</a>
                        </div>
                    </div>
                </div>
            </div>
            `;
        });
    }
    function preencherCategoria() {
        const categorias = [...new Set(produtos.map(p => p.categoria))];
        console.log(categorias);

        // colocando o array em ordem alfabética 
        categorias.sort();

        // criar os options e colocar um select
        categorias.forEach(cat => {
            // criando o option do html
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            elSelectFiltro.appendChild(option);
        });
    }
    exibirProdutos(produtos);
    preencherCategoria();
});







