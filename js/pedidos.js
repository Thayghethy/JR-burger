// Página "Meu pedido": carrinho, finalização e acompanhamento simulado.
// Tudo fica salvo apenas no navegador (localStorage): nada é enviado.

const el = (id) => document.getElementById(id);
const form = el('formPedido');

// ---------- Carrinho ----------
function renderizarCarrinho() {
    const itens = itensDoCarrinho();
    const lista = el('itens');
    lista.innerHTML = '';

    itens.forEach(({ produto, qtd }) => {
        const li = document.createElement('li');
        li.className = 'item';
        li.innerHTML = `
            <img src="${produto.imagem}" alt="" width="64" height="64">
            <div class="item-nome">
                <strong>${produto.nome}</strong>
                <span>${moeda(produto.preco)}</span>
            </div>
            <div class="quantidade" role="group" aria-label="Quantidade de ${produto.nome}">
                <button type="button" aria-label="Diminuir">−</button>
                <span aria-live="polite">${qtd}</span>
                <button type="button" aria-label="Aumentar">+</button>
            </div>
            <strong class="item-total">${moeda(produto.preco * qtd)}</strong>
            <button type="button" class="remover" aria-label="Remover ${produto.nome}">✕</button>`;
        const [menos, mais] = li.querySelectorAll('.quantidade button');
        menos.addEventListener('click', () => definirQuantidade(produto.id, qtd - 1));
        mais.addEventListener('click', () => definirQuantidade(produto.id, qtd + 1));
        li.querySelector('.remover').addEventListener('click', () => definirQuantidade(produto.id, 0));
        lista.appendChild(li);
    });

    const subtotal = itens.reduce((s, i) => s + i.produto.preco * i.qtd, 0);
    const vazio = itens.length === 0;
    el('vazio').hidden = !vazio;
    el('resumo').hidden = vazio;
    el('subtotal').textContent = moeda(subtotal);
    el('taxa').textContent = moeda(LOJA.taxaEntrega);
    el('total').textContent = moeda(subtotal + LOJA.taxaEntrega);
    el('finalizar').disabled = vazio;
}

document.addEventListener('carrinho-atualizado', renderizarCarrinho);

// ---------- Formulário ----------
form.querySelectorAll('input[name="pagamento"]').forEach((opcao) =>
    opcao.addEventListener('change', () => {
        el('campoTroco').hidden = form.pagamento.value !== 'Dinheiro';
    })
);

el('dadosTeste').addEventListener('click', () => {
    form.nome.value = 'Cliente Teste';
    form.telefone.value = '(41) 90000-0000';
    form.endereco.value = 'Rua Fictícia, 456';
    form.bairro.value = 'Centro';
    form.complemento.value = 'Apto 12';
    form.obs.value = 'Pedido de demonstração';
    avisar('Dados de teste preenchidos.');
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const itens = itensDoCarrinho();
    if (itens.length === 0) {
        avisar('Adicione algum item ao pedido!');
        return;
    }
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const subtotal = itens.reduce((s, i) => s + i.produto.preco * i.qtd, 0);
    const pedido = {
        numero: '#' + Math.floor(1000 + Math.random() * 9000),
        criadoEm: Date.now(),
        cliente: form.nome.value.trim(),
        endereco: `${form.endereco.value.trim()} - ${form.bairro.value.trim()}`,
        pagamento: form.pagamento.value,
        itens: itens.map(({ produto, qtd }) => ({ nome: produto.nome, qtd, preco: produto.preco })),
        total: subtotal + LOJA.taxaEntrega,
    };

    const pedidos = lerPedidos();
    pedidos.unshift(pedido);
    localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidos.slice(0, 10)));

    salvarCarrinho({});
    form.reset();
    el('campoTroco').hidden = true;

    el('confNumero').textContent = pedido.numero;
    el('confNome').textContent = pedido.cliente;
    el('confTotal').textContent = moeda(pedido.total);
    el('confirmacao').hidden = false;
    el('confirmacao').focus();
    renderizarHistorico();
});

// ---------- Acompanhamento simulado ----------
const ETAPAS = [
    { nome: 'Recebido', ate: 30 },
    { nome: 'Em preparo', ate: 90 },
    { nome: 'Saiu para entrega', ate: 180 },
    { nome: 'Entregue', ate: Infinity },
];

function lerPedidos() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_PEDIDOS)) || [];
    } catch {
        return [];
    }
}

function etapaAtual(pedido) {
    const segundos = (Date.now() - pedido.criadoEm) / 1000;
    return ETAPAS.findIndex((etapa) => segundos < etapa.ate);
}

function renderizarHistorico() {
    const pedidos = lerPedidos();
    el('historico').hidden = pedidos.length === 0;
    el('listaPedidos').innerHTML = pedidos
        .map((pedido) => {
            const etapa = etapaAtual(pedido);
            const hora = new Date(pedido.criadoEm).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            const itens = pedido.itens.map((i) => `${i.qtd}x ${i.nome}`).join(', ');
            const passos = ETAPAS.map(
                (e, i) => `<li class="${i < etapa ? 'feito' : i === etapa ? 'atual' : ''}">${e.nome}</li>`
            ).join('');
            return `
                <li class="pedido">
                    <div class="pedido-topo">
                        <strong>Pedido ${pedido.numero}</strong>
                        <span>${hora} · ${moeda(pedido.total)} · ${pedido.pagamento}</span>
                    </div>
                    <p>${itens}</p>
                    <ol class="status" aria-label="Status: ${ETAPAS[etapa].nome}">${passos}</ol>
                </li>`;
        })
        .join('');
}

el('limparHistorico').addEventListener('click', () => {
    localStorage.removeItem(CHAVE_PEDIDOS);
    el('confirmacao').hidden = true;
    renderizarHistorico();
});

renderizarCarrinho();
renderizarHistorico();
setInterval(renderizarHistorico, 5000);
