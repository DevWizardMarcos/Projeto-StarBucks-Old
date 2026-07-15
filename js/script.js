const miniaturas = document.querySelectorAll(".miniatura");

const imagemProduto = document.querySelector("#imagem-produto");
const nomeProduto = document.querySelector("#nome-produto");
const descricaoProduto = document.querySelector("#descricao-produto");
const circulo = document.querySelector("#circulo");

const botaoSaibaMais = document.querySelector("#botao-saiba-mais");

const botaoMenu = document.querySelector("#botao-menu");
const menu = document.querySelector("#menu");
const linksMenu = document.querySelectorAll(".menu a");

miniaturas.forEach((miniatura) => {
    miniatura.addEventListener("click", () => {
        const novaImagem = miniatura.dataset.imagem;
        const novaCor = miniatura.dataset.cor;
        const novoNome = miniatura.dataset.nome;
        const novaDescricao = miniatura.dataset.descricao;

        miniaturas.forEach((item) => {
            item.classList.remove("ativa");
        });

        miniatura.classList.add("ativa");

        imagemProduto.classList.remove("trocando");

        void imagemProduto.offsetWidth;

        imagemProduto.src = novaImagem;
        imagemProduto.alt = `Bebida Starbucks ${novoNome}`;

        nomeProduto.textContent = novoNome;
        descricaoProduto.textContent = novaDescricao;

        nomeProduto.style.color = novaCor;
        circulo.style.backgroundColor = novaCor;

        botaoSaibaMais.style.backgroundColor = novaCor;
        botaoSaibaMais.style.borderColor = novaCor;

        miniatura.style.borderColor = novaCor;

        imagemProduto.classList.add("trocando");
    });
});

botaoSaibaMais.addEventListener("click", () => {
    const produtoAtual = nomeProduto.textContent;

    alert(
        `Você selecionou a bebida ${produtoAtual}. Em breve teremos mais informações!`
    );
});

botaoMenu.addEventListener("click", () => {
    menu.classList.toggle("aberto");

    const menuEstaAberto = menu.classList.contains("aberto");

    if (menuEstaAberto) {
        botaoMenu.textContent = "✕";
        botaoMenu.setAttribute("aria-label", "Fechar menu");
    } else {
        botaoMenu.textContent = "☰";
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }
});

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");

        botaoMenu.textContent = "☰";
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        menu.classList.remove("aberto");

        botaoMenu.textContent = "☰";
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }
});