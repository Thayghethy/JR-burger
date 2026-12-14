# JR Burger

Site de delivery para uma hamburgueria, com cardápio, carrinho e acompanhamento de pedidos.

> **Site de demonstração:** endereço, telefone, e-mail e redes sociais são fictícios,
> e nenhum pedido é enviado de verdade. Tudo funciona no navegador, sem servidor.

## Funcionalidades
- Cardápio com filtro por categoria e descrição completa de cada item
- Carrinho salvo no navegador (`localStorage`), com contador no cabeçalho
- Finalização do pedido com dados de entrega e forma de pagamento
  (botão "Preencher com dados de teste" para demonstração)
- Confirmação com número do pedido e acompanhamento simulado do status
  (recebido → em preparo → saiu para entrega → entregue)
- Layout responsivo para celular, tablet e computador

## Tecnologias
HTML, CSS e JavaScript puro.

## Estrutura
- `js/dados.js`: produtos e dados (fictícios) da loja
- `js/app.js`: menu, carrinho e funções compartilhadas
- `js/pedidos.js`: página de pedido e acompanhamento
- `estilos/style.css`: estilos de todas as páginas
