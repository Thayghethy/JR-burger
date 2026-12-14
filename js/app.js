// Funções compartilhadas por todas as páginas: menu, carrinho, avisos.

const CHAVE_CARRINHO = 'jrburger-carrinho';
const CHAVE_PEDIDOS = 'jrburger-pedidos';

const moeda = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const buscarProduto = (id) => PRODUTOS.find((p) => p.id === id);

// ---------- Carrinho (salvo no navegador) ----------
function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || {};
    } catch {
        return {};
    }
}

function salvarCarrinho(carrinho) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    atualizarContador();
    document.dispatchEvent(new CustomEvent('carrinho-atualizado'));
}

function adicionarAoCarrinho(id, quantidade = 1) {
    const carrinho = lerCarrinho();
    carrinho[id] = (carrinho[id] || 0) + quantidade;
    if (carrinho[id] <= 0) delete carrinho[id];
    salvarCarrinho(carrinho);
}

function definirQuantidade(id, quantidade) {
    const carrinho = lerCarrinho();
    if (quantidade <= 0) delete carrinho[id];
    else carrinho[id] = quantidade;
    salvarCarrinho(carrinho);
}

function itensDoCarrinho() {
    return Object.entries(lerCarrinho())
        .map(([id, qtd]) => ({ produto: buscarProduto(id), qtd }))
        .filter((item) => item.produto);
}

function atualizarContador() {
    const total = itensDoCarrinho().reduce((soma, item) => soma + item.qtd, 0);
    document.querySelectorAll('[data-contador-carrinho]').forEach((el) => {
        el.textContent = total;
        el.hidden = total === 0;
    });
}

// ---------- Aviso rápido (toast) ----------
function avisar(mensagem) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = mensagem;
    toast.classList.add('visivel');
    clearTimeout(avisar.timer);
    avisar.timer = setTimeout(() => toast.classList.remove('visivel'), 2600);
}

// ---------- Card de produto (usado na home e no cardápio) ----------
function cardProduto(produto) {
    const card = document.createElement('article');
    card.className = 'produto';
    card.dataset.categoria = produto.categoria;
    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" width="480" height="480">
        <div class="produto-info">
            <span class="produto-categoria">${produto.categoria}</span>
            <h3>${produto.nome}</h3>
            <p class="produto-resumo">${produto.resumo}</p>
            <details>
                <summary>Ver descrição completa</summary>
                <p>${produto.descricao}</p>
            </details>
            <div class="produto-rodape">
                <strong class="preco">${moeda(produto.preco)}</strong>
                <button type="button" class="btn btn-adicionar">Adicionar</button>
            </div>
        </div>`;
    card.querySelector('.btn-adicionar').addEventListener('click', () => {
        adicionarAoCarrinho(produto.id);
        avisar(`${produto.nome} adicionado ao pedido!`);
    });
    return card;
}

// ---------- Inicialização comum ----------
document.addEventListener('DOMContentLoaded', () => {
    // Menu mobile
    const botao = document.getElementById('menuBtn');
    const menu = document.getElementById('menu');
    if (botao && menu) {
        const alternar = (abrir) => {
            const aberto = abrir ?? !menu.classList.contains('aberto');
            menu.classList.toggle('aberto', aberto);
            botao.classList.toggle('aberto', aberto);
            botao.setAttribute('aria-expanded', aberto);
            botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        };
        botao.addEventListener('click', () => alternar());
        document.addEventListener('keydown', (e) => e.key === 'Escape' && alternar(false));
    }

    // Marca a página atual no menu
    const pagina = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu a').forEach((link) => {
        if (link.getAttribute('href') === pagina) link.setAttribute('aria-current', 'page');
    });

    // Preenche os dados fictícios da loja
    document.querySelectorAll('[data-loja]').forEach((el) => {
        el.textContent = LOJA[el.dataset.loja];
    });

    // Links de redes sociais são fictícios
    document.querySelectorAll('[data-demo]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            avisar('Link fictício: este é um site de demonstração.');
        });
    });

    atualizarContador();
});

// Mantém o contador igual entre abas abertas
window.addEventListener('storage', atualizarContador);
