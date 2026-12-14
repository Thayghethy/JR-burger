// ============================================================
// DADOS FICTÍCIOS - SOMENTE PARA DEMONSTRAÇÃO DO SISTEMA
// Endereço, telefone, e-mail e redes sociais não são reais.
// ============================================================

const LOJA = {
    nome: 'JR Burger',
    endereco: 'Rua das Hamburguerias, 123 - Centro, Curitiba - PR',
    telefone: '(41) 90000-0000',
    whatsapp: '(41) 90000-0000',
    email: 'contato@jrburger.exemplo',
    instagram: '@jrburger.demo',
    horario: [
        ['Terça a quinta', '18h às 23h'],
        ['Sexta e sábado', '18h às 00h'],
        ['Domingo', '18h às 23h'],
        ['Segunda', 'Fechado'],
    ],
    taxaEntrega: 5.0,
    tempoEntrega: '40 a 60 min',
};

const CATEGORIAS = ['Lanches', 'Combos', 'Acompanhamentos', 'Bebidas'];

const PRODUTOS = [
    {
        id: 'smash-salad',
        nome: 'Smash Salad',
        categoria: 'Lanches',
        preco: 20.0,
        imagem: 'images/icon_burger/smash_salad_icon.jpg',
        resumo: 'Blend bovino de 90g, cheddar, alface, tomate, cebola e molho da casa.',
        descricao: 'Experimente a combinação perfeita de frescor e sabor! Carne de blend bovino de 90g, coberta com queijo cheddar derretido, tomate suculento, alface crocante e cebola. Tudo em um pão de brioche macio e levemente tostado, finalizado com o nosso molho especial da casa.',
    },
    {
        id: 'smash-duplo-jr',
        nome: 'Smash Duplo JR',
        categoria: 'Lanches',
        preco: 29.99,
        destaque: true,
        imagem: 'images/icon_burger/smash_duplo_icon.jpg',
        resumo: 'Duas carnes smash de 100g, cheddar em dobro, cebola roxa e picles.',
        descricao: 'Duas carnes smash de 100g cada, com o dobro de queijo cheddar derretido, cebola roxa crocante e picles para um contraste perfeito de texturas. Envolvido em pão de brioche macio com o nosso molho especial da casa.',
    },
    {
        id: 'smash-duplo-bacon',
        nome: 'Smash Duplo Bacon',
        categoria: 'Lanches',
        preco: 32.9,
        imagem: 'images/icon_burger/smash_duplo_bacon_icon.jpg',
        resumo: 'Dois blends de 100g, cheddar em dobro e bacon crocante.',
        descricao: 'Dois blends bovinos de 100g, queijo cheddar em dobro derretido e bacon crocante em cada mordida. Tudo em um pão de brioche macio, finalizado com o nosso molho especial da casa. O favorito da galera!',
    },
    {
        id: 'jr-burger-doritos',
        nome: 'JR Burger Doritos',
        categoria: 'Lanches',
        preco: 35.9,
        destaque: true,
        imagem: 'images/icon_burger/doritos_icon.jpg',
        resumo: 'Blend de 180g, cheddar cremoso, Doritos e maionese verde.',
        descricao: 'Um generoso blend bovino de 180g, suculento e cheio de sabor, com cheddar cremoso derretido e Doritos crocantes. Servido em pão de brioche levemente tostado e finalizado com a nossa maionese verde exclusiva.',
    },
    {
        id: 'smash-triplo-bacon',
        nome: 'Smash Triplo Bacon',
        categoria: 'Lanches',
        preco: 39.9,
        destaque: true,
        imagem: 'images/icon_burger/smash_triplo_icon.jpg',
        resumo: 'Três carnes de 90g, cheddar e bacon crocante em cada camada.',
        descricao: 'Três hambúrgueres de 90g feitos com blend bovino premium, cobertos com queijo cheddar derretido e bacon crocante em cada camada. Em pão de brioche macio e com o nosso molho especial da casa.',
    },
    {
        id: 'combo-smash-salad',
        nome: 'Combo Smash Salad',
        categoria: 'Combos',
        preco: 36.9,
        imagem: 'images/icon_burger/combo_salad.jpg',
        resumo: 'Smash Salad + batata frita 100g + Coca-Cola lata grátis.',
        descricao: 'Smash Salad (blend bovino de 90g, cheddar, alface, tomate, cebola e molho da casa), porção de batata frita crocante de 100g e uma Coca-Cola lata geladinha por nossa conta!',
    },
    {
        id: 'promo-inauguracao',
        nome: 'Promo Inauguração',
        categoria: 'Combos',
        preco: 84.9,
        imagem: 'images/icon_burger/promo_icon.jpg',
        resumo: '2x Smash Duplo JR + batata crinkle com cheddar e bacon + 2x Coca-Cola.',
        descricao: 'Dois Smash Duplo JR, uma generosa porção de batata crinkle coberta com bacon e cheddar derretido e duas latas de Coca-Cola 310ml. Um combo perfeito para compartilhar!',
    },
    {
        id: 'batata-crinkle',
        nome: 'Batata Crinkle 300g',
        categoria: 'Acompanhamentos',
        preco: 25.9,
        imagem: 'images/icon_burger/batata_icon.jpg',
        resumo: 'Batata crinkle crocante com cheddar cremoso e bacon.',
        descricao: 'Batatas crinkle com textura ondulada e crocante, cobertas com uma generosa camada de cheddar cremoso e bacon. Perfeita para acompanhar o seu lanche ou dividir como petisco.',
    },
    {
        id: 'coca-cola-310',
        nome: 'Coca-Cola 310ml',
        categoria: 'Bebidas',
        preco: 5.0,
        imagem: 'images/icon_burger/coca_icon.jpg',
        resumo: 'Coca-Cola sabor original, lata de 310ml.',
        descricao: 'Coca-Cola sabor original, lata de 310ml, bem gelada.',
    },
];
