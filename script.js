const restaurantes = [
    {
        nome: "Capincho",
        bairro: "Moinhos de Vento",
        preco: "R$70-130 por pessoa",
        estilo: "Sulista",
        endereco: "Praça Dr. Maurício Cardoso, 61",
        descricao: "Reinterpreta pratos e ingredientes do Rio Grande do Sul com influências argentinas e uruguaias. Tem uma proposta gastronômica autoral, com pratos preparados com bastante cuidado e apresentação diferenciada.",
        imagem: "imagens/restaurante1.jpg"
    },
    {
        nome: "Vivenda Portuguesa",
        bairro: "Floresta",
        preco: "R$200 por pessoa",
        estilo: "Portuguesa",
        endereco: "Rua Visconde do Rio Branco, 721",
        descricao: "Restaurante com ambiente inspirado nas casas portuguesas tradicionais. O cardápio tem bacalhau, frutos do mar e sobremesas típicas, como pastel de nata. É uma experiência mais sofisticada.",
        imagem: "imagens/restaurante2.jpg"
    },
    {
        nome: "Bottega del Mare",
        bairro: "Moinhos de Vento",
        preco: "R$80-200 por pessoa",
        estilo: "Mediterrâneo e frutos do mar",
        endereco: "R. Quintino Bocaiúva, 996",
        descricao: "Restaurante especializado em frutos do mar, com inspiração mediterrânea e uma proposta gastronômica sofisticada. O ambiente combina um salão acolhedor com um deck cercado de verde.",
        imagem: "imagens/restaurante3.jpg"
    },
    {
        nome: "Aora Cocina",
        bairro: "São Geraldo, 4º Distrito",
        preco: "R$100-200 por pessoa",
        estilo: "Italiana",
        endereco: "Av. Pátria, 272",
        descricao: "Instalado em um casarão da década de 1940, combina gastronomia italiana com um ambiente sofisticado. Possui jardim com parreira, pátio, mezanino e cozinha aberta.",
        imagem: "imagens/restaurante4.jpg"
    },
    {
        nome: "Ciao Pizzeria Napoletana",
        bairro: "Moinhos de Vento",
        preco: "R$50-100 por pessoa",
        estilo: "Pizzaria",
        endereco: "R. General João Telles, 294",
        descricao: "Pizzaria com proposta contemporânea, focada em pizzas de estilo napolitano, ingredientes selecionados e decoração moderna.",
        imagem: "imagens/restaurante5.jpg"
    },
    {
        nome: "Le Bateau Ivre",
        bairro: "Auxiliadora",
        preco: "R$100-200 por pessoa",
        estilo: "Francesa",
        endereco: "Rua Comendador Rheingantz, 575",
        descricao: "Restaurante com inspiração francesa, ambiente intimista e atmosfera elegante. A proposta gastronômica é marcada por pratos elaborados e uma experiência refinada.",
        imagem: "imagens/restaurante6.jpg"
    }
];


/* =========================================
   DADOS DOS BARES
========================================= */

const bares = [
    {
        nome: "Tetto Rooftop Porto Alegre",
        bairro: "Centro Histórico",
        preco: "R$200",
        estilo: "Gastronômico",
        endereco: "R. Caldas Júnior, 11",
        descricao: "Localizado no alto do Cais Rooftop, combina vista do Rio Guaíba e do skyline, iluminação em LED sincronizada à música, coquetelaria e gastronomia.",
        imagem: "imagens/bar1.jpg"
    },
    {
        nome: "Vague Disco Bar",
        bairro: "Moinhos de Vento",
        preco: "R$35-120",
        estilo: "Musical",
        endereco: "R. Padre Chagas, 25",
        descricao: "Clima de luz baixa e sofisticação boêmia com drinques intensos e trilha dançante e eletrônica de lounge.",
        imagem: "imagens/bar2.jpg"
    },
    {
        nome: "Capone Drinkeria",
        bairro: "Independência",
        preco: "R$36-80",
        estilo: "Gastronômico",
        endereco: "R. Castro Alves, 447",
        descricao: "Espaço intimista e estiloso com foco em drinques autorais e carta de aperitivos.",
        imagem: "imagens/bar3.jpg"
    },
    {
        nome: "Quintal Lounge",
        bairro: "Farrapos",
        preco: "R$40-140",
        estilo: "Descontraído",
        endereco: "R. João Moreira Maciel, 9260",
        descricao: "Espaço amplo às margens do Guaíba com jardim, lounges e área de festa, ideal para o fim de tarde e início da noite.",
        imagem: "imagens/bar4.jpg"
    },
    {
        nome: "Spoiler Bar",
        bairro: "Cidade Baixa",
        preco: "R$40-140",
        estilo: "Temático",
        endereco: "R. Gen. Lima e Silva, 1058",
        descricao: "Visual moderno com iluminação em néon, paredes temáticas e drinks assinados com apresentações diferenciadas.",
        imagem: "imagens/bar5.jpg"
    },
    {
        nome: "Céu Bar + Arte",
        bairro: "Cidade Baixa",
        preco: "R$40-120",
        estilo: "Temático",
        endereco: "R. Gen. Lima e Silva, 1487",
        descricao: "Espaço vibrante com projeções visuais, arte urbana, iluminação colorida e clima descontraído para socializar.",
        imagem: "imagens/bar6.jpg"
    }
];


/* =========================================
   DADOS DOS EVENTOS
========================================= */

const eventos = [
    {
        nome: "Rap In Cena Festival",
        bairro: "Praia de Belas (Festival)",
        preco: "R$120-350+",
        estilo: "Festival",
        endereco: "Av. Loureiro da Silva, 255",
        descricao: "Megaevento ao ar livre com múltiplos palcos, cenografia, tirolesa, pista de skate e experiências de marcas.",
        imagem: "imagens/evento1.jpg"
    },
    {
        nome: "Warung Tour",
        bairro: "Região Metropolitana / Porto Alegre",
        preco: "R$149-350+",
        estilo: "Show",
        endereco: "Conforme edição",
        descricao: "Festa de grande porte com cenografia, sistema de som de alta definição, visuais imersivos e DJs internacionais e nacionais.",
        imagem: "imagens/evento2.jpg"
    },
    {
        nome: "Neue Boat (Festa no Barco pelo Guaíba)",
        bairro: "Centro Histórico (Embarque)",
        preco: "R$180-240",
        estilo: "Show",
        endereco: "Av. Pres. João Goulart, 551",
        descricao: "Evento que começa no pôr do sol e entra pela noite, com pista de dança aberta no convés e vista do Guaíba.",
        imagem: "imagens/evento3.jpg"
    },
    {
        nome: "Boiler Baile (Edições Especiais)",
        bairro: "Floresta",
        preco: "R$50-100",
        estilo: "Show",
        endereco: "Av. Voluntários da Pátria, 1387",
        descricao: "Experiência de alta energia onde o público cerca o DJ, com iluminação e uma pista intensa.",
        imagem: "imagens/evento4.jpg"
    },
    {
        nome: "Noites de Gala & Afters na Provocateur",
        bairro: "Mont'Serrat",
        preco: "R$120-250",
        estilo: "Show",
        endereco: "R. Silva Jardim, 331",
        descricao: "Produção de club com arquitetura moderna, painéis de LED, efeitos especiais e atendimento VIP.",
        imagem: "imagens/evento5.jpg"
    },
    {
        nome: "Planeta Atlântida (Edição 2027)",
        bairro: "Balneário de Atlântida — Xangri-Lá, RS",
        preco: "R$300+",
        estilo: "Festival",
        endereco: "Av. Interbalneários, 413 - Balneário de Atlântida, Xangri-Lá - RS",
        descricao: "Grande festival ao ar livre com múltiplos palcos, cenografia iluminada, roda-gigante, tirolesa e diversas atrações.",
        imagem: "imagens/evento6.jpg"
    }
];


/* =========================================
   IDENTIFICAR A PÁGINA
========================================= */

const pagina = document.body.dataset.page;

let dados = [];
let nomeCategoria = "";

if (pagina === "restaurantes") {
    dados = restaurantes;
    nomeCategoria = "restaurantes";
}

if (pagina === "bares") {
    dados = bares;
    nomeCategoria = "bares";
}

if (pagina === "eventos") {
    dados = eventos;
    nomeCategoria = "eventos";
}


/* =========================================
   ELEMENTOS DO HTML
========================================= */

const listaLugares = document.getElementById("lista-lugares");
const pesquisa = document.getElementById("pesquisa");
const filtroBairro = document.getElementById("bairro");
const filtroPreco = document.getElementById("preco");
const filtroEstilo = document.getElementById("estilo");
const contador = document.getElementById("contador");
const botaoLimpar = document.getElementById("limpar");


/* =========================================
   FUNÇÕES AUXILIARES
========================================= */

// Remove acentos e facilita a comparação dos textos.
function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}


// Calcula uma faixa de preço usando o valor médio.
function obterFaixaPreco(preco) {

    const numeros = String(preco).match(/\d[\d.]*/g);

    if (!numeros) {
        return "";
    }

    const valores = numeros.map(function(numero) {
        return Number(numero.replace(/\./g, ""));
    });

    const media = valores.reduce(function(total, valor) {
        return total + valor;
    }, 0) / valores.length;

    if (media <= 50) {
        return "1";
    }

    if (media <= 100) {
        return "2";
    }

    return "3";
}

function criarModal() {

    const modal = document.createElement("div");
    modal.id = "modal-lugar";
    modal.className = "modal";

    modal.innerHTML = `
        <div class="modal-conteudo">

            <button class="modal-fechar">&times;</button>

            <div class="modal-imagem">
                <img id="modal-foto" src="" alt="">
                <span id="modal-categoria"></span>
            </div>

            <div class="modal-corpo">

                <h2 id="modal-titulo"></h2>

                <p id="modal-descricao"></p>

                <div class="modal-informacoes">

                    <div class="modal-item">
                        <small>📍 BAIRRO</small>
                        <p id="modal-bairro"></p>
                    </div>

                    <div class="modal-item">
                        <small>💰 PREÇO</small>
                        <p id="modal-preco"></p>
                    </div>

                    <div class="modal-item">
                        <small>📌 ENDEREÇO</small>
                        <p id="modal-endereco"></p>
                    </div>

                    <div class="modal-item">
                        <small>✨ ESTILO</small>
                        <p id="modal-estilo"></p>
                    </div>

                </div>

                <button class="modal-botao-fechar">
                    Fechar informações
                </button>

            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".modal-fechar")
        .addEventListener("click", fecharModal);

    modal.querySelector(".modal-botao-fechar")
        .addEventListener("click", fecharModal);

    modal.addEventListener("click", function(event) {
        if (event.target === modal) fecharModal();
    });
}


function abrirModal(lugar) {

    let modal = document.getElementById("modal-lugar");

    if (!modal) {
        criarModal();
        modal = document.getElementById("modal-lugar");
    }

    document.getElementById("modal-foto").src = lugar.imagem;
    document.getElementById("modal-foto").alt = lugar.nome;
    document.getElementById("modal-categoria").textContent = lugar.estilo;
    document.getElementById("modal-titulo").textContent = lugar.nome;
    document.getElementById("modal-descricao").textContent = lugar.descricao;
    document.getElementById("modal-bairro").textContent = lugar.bairro;
    document.getElementById("modal-preco").textContent = lugar.preco;
    document.getElementById("modal-endereco").textContent = lugar.endereco;
    document.getElementById("modal-estilo").textContent = lugar.estilo;

    modal.classList.add("modal-aberto");
    document.body.style.overflow = "hidden";
}


function fecharModal() {

    const modal = document.getElementById("modal-lugar");

    if (modal) {
        modal.classList.remove("modal-aberto");
    }

    document.body.style.overflow = "";
}


document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") fecharModal();
});

/* =========================================
   MOSTRAR OS LUGARES
========================================= */

function mostrarLugares(lista) {

    if (!listaLugares) {
        return;
    }

    listaLugares.innerHTML = "";

    if (lista.length === 0) {

        listaLugares.innerHTML = `
            <div class="sem-resultados">
                <h3>Nenhum resultado encontrado.</h3>
                <p>
                    Tenta mudar os filtros para encontrar
                    outras opções.
                </p>
            </div>
        `;

        return;
    }

    lista.forEach(function(lugar) {

        const card = document.createElement("article");
        card.classList.add("card-lugar");

        card.innerHTML = `
            <img src="${lugar.imagem}" alt="${lugar.nome}">

            <div class="card-info">

                <span class="card-tipo">
                    ${lugar.estilo}
                </span>

                <h3>${lugar.nome}</h3>

                <p>${lugar.descricao}</p>

                <div class="card-detalhes">
                    <span>${lugar.bairro}</span>
                    <span>${lugar.preco}</span>
                </div>

                <button class="botao-detalhes">
                    Ver informações
                </button>

            </div>
        `;

        listaLugares.appendChild(card);

        const botao = card.querySelector(".botao-detalhes");

        botao.addEventListener("click", function() {
        abrirModal(lugar);

        });

    });

}


/* =========================================
   FILTRAR OS LUGARES
========================================= */

function filtrarLugares() {

    if (!listaLugares) {
        return;
    }

    const textoPesquisa = normalizar(
        pesquisa ? pesquisa.value : ""
    );

    const bairroEscolhido = normalizar(
        filtroBairro ? filtroBairro.value : ""
    );

    const precoEscolhido = filtroPreco
        ? filtroPreco.value
        : "";

    const estiloEscolhido = normalizar(
        filtroEstilo ? filtroEstilo.value : ""
    );

    const resultado = dados.filter(function(lugar) {

        // Pesquisa pelo nome, endereço e descrição.
        const textoCompleto = normalizar(
            lugar.nome + " " +
            lugar.bairro + " " +
            lugar.endereco + " " +
            lugar.descricao
        );

        const nomeCombina =
            textoCompleto.includes(textoPesquisa);

        // Filtro de bairro.
        const bairroCombina =
            bairroEscolhido === "" ||
            normalizar(lugar.bairro) === bairroEscolhido;

        // Filtro de preço.
        const precoCombina =
            precoEscolhido === "" ||
            obterFaixaPreco(lugar.preco) === precoEscolhido;

        // Filtro de estilo.
        const estiloCombina =
            estiloEscolhido === "" ||
            normalizar(lugar.estilo) === estiloEscolhido;

        return (
            nomeCombina &&
            bairroCombina &&
            precoCombina &&
            estiloCombina
        );

    });

    if (contador) {
        contador.textContent =
            resultado.length + " " +
            nomeCategoria + " encontrados";
    }

    mostrarLugares(resultado);
}


/* =========================================
   EVENTOS DOS FILTROS
========================================= */

if (pesquisa) {
    pesquisa.addEventListener("input", filtrarLugares);
}

if (filtroBairro) {
    filtroBairro.addEventListener("change", filtrarLugares);
}

if (filtroPreco) {
    filtroPreco.addEventListener("change", filtrarLugares);
}

if (filtroEstilo) {
    filtroEstilo.addEventListener("change", filtrarLugares);
}


/* =========================================
   LIMPAR FILTROS
========================================= */

if (botaoLimpar) {

    botaoLimpar.addEventListener("click", function() {

        if (pesquisa) pesquisa.value = "";
        if (filtroBairro) filtroBairro.value = "";
        if (filtroPreco) filtroPreco.value = "";
        if (filtroEstilo) filtroEstilo.value = "";

        filtrarLugares();

    });

}


/* =========================================
   INICIALIZAÇÃO
========================================= */

if (listaLugares) {
    filtrarLugares();
}