/* ==========================================================================
   CONFIGURAÇÃO DE IMAGENS PERSONALIZADAS
   ========================================================================== */
const customImages = {
    products: {
        'Maçã Gala Orgânica': 'assets/maca-gala.jpg',
        'Banana Prata': 'assets/banana-prata.jpg',
        'Limão Taiti': 'assets/limao-taiti.jpg',
        'Mamão Papaia': 'assets/mamao-papaia.jpg',
        'Laranja': 'assets/laranja.jpg',
        'Morango Fresco Orgânico': 'assets/morango.jpg',
        'Alface Crespa Fresca': 'assets/alface-crespa.jpg',
        'Rúcula Orgânica': 'assets/rucula.jpg',
        'Couve Manteiga': 'assets/couve.jpg',
        'Alecrim Fresco': 'assets/alecrim.jpg',
        'Manjericão Orgânico': 'assets/manjeiricao.jpg',
        'Alho Roxo Orgânico': 'assets/alho.jpg',
        'Cogumelo Shimeji Preto': 'assets/shimeji.jpg',
        'Cogumelo Paris Fresco': 'assets/paris.jpg',
        'Tomate Italiano Orgânico': 'assets/tomate-italiano.jpg',
        'Cenoura Fresca': 'assets/cenoura.jpg',
        'Pimentão Verde': 'assets/pimentao-verde.jpg',
        'Doce de Leite Caseiro': 'assets/doce-de-leite.jpg',
        'Geleia de Morango': 'assets/geleia-de-morango.jpg',
        'Mel Silvestre Puro 500g': 'assets/mel.jpg',
        'Pastel de Carne': 'assets/pastel-de-carne.jpg',
        'Caldo de Cana 500ml': 'assets/caldo-de-carne.jpg',
        'Queijo Minas Frescal': 'assets/queijo-minas.jpg',
        'Queijo Colonial Curado': 'assets/queijo-colonial.jpg',
        'Requeijão Cremoso de Corte': 'assets/requeijao.jpg',
        'Pão de Milho Caseiro': 'assets/pao-milho.jpg',
        'Bolo de Fubá com Goiabada': 'assets/bolo-de-fuba.jpg',
        'Castanha-do-Pará Selecionada': 'assets/castanha.jpg',
        'Granola Artesanal sem Açúcar': 'assets/granola.jpg',
        'Suco de Laranja Integral 1L': 'assets/suco.jpg'
    },

    stalls: {
        'Tenda do Zé das Frutas': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Horta & Cia da Maria': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Legumes do Sítio': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda das Ervas & Temperos': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Cogumelos do Vale': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Laticínios Colonial': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Padaria Artesanal Seu João': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Empório dos Grãos': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Doces da Roça': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda do Mel & Geleias Natural': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda do Pastel & Salgados': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Peixaria Beira-Mar': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda Das Bebidas e Polpas': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' },
        'Tenda do Milho & Derivados': { avatar: 'assets/feira-perfil.jpg', banner: 'assets/feira-banner.jpg' }
    },

    fairs: {
        'Feira da Segunda Central': { banner: 'assets/feira-banner.jpg' },
        'Feira Terça das Hortaliças': { banner: 'assets/feira-banner.jpg' },
        'Feira Agroecológica de Quarta': { banner: 'assets/feira-banner.jpg' },
        'Feira Livre Quinta Produtiva': { banner: 'assets/feira-banner.jpg' },
        'Feira das Artes & Sabores (Sexta)': { banner: 'assets/feira-banner.jpg' },
        'Feira Agroecológica do Canteiro': { banner: 'assets/feira-banner.jpg' },
        'Feira Orgânica do Bairro': { banner: 'assets/feira-banner.jpg' },
        'Feira Livre São José': { banner: 'assets/feira-banner.jpg' }
    }
};

function renderProductMedia(productName, fallbackIcon) {
    const imgUrl = customImages.products[productName];
    if (imgUrl && imgUrl.trim() !== '') {
        return `<img src="${imgUrl}" alt="${productName}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.outerHTML='<i class=\\'fas ${fallbackIcon || 'fa-apple-alt'}\\'></i>'">`;
    }
    return `<i class="fas ${fallbackIcon || 'fa-apple-alt'}"></i>`;
}

function renderStallAvatarMedia(stallName, fallbackIcon) {
    const stallMedia = customImages.stalls[stallName];
    if (stallMedia && stallMedia.avatar && stallMedia.avatar.trim() !== '') {
        return `<img src="${stallMedia.avatar}" alt="${stallName}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.outerHTML='<i class=\\'fas ${fallbackIcon || 'fa-store'}\\'></i>'">`;
    }
    return `<i class="fas ${fallbackIcon || 'fa-store'}"></i>`;
}

let cart = [];
let reservedItems = [];
let activeCartSubtab = 'buy'; // 'buy' ou 'reservations'
let simulateAllOpen = false; // Permite simular abertura das tendas para testar reservas
let selectedProductForCart = null;
let currentFairName = 'Feira Agroecológica do Canteiro';
let activeCategoryFilter = 'Todos';
let globalCategoryFilter = 'Todos';

/* --- CONTROLE DE ENTREGA OU RETIRADA E ENDEREÇOS --- */
let deliveryMethod = 'delivery';
let pickupTime = '10:00';

let savedAddresses = [
    {
        id: 1,
        label: 'Casa (Principal)',
        street: 'Rua das Flores, 123 - Centro',
        complement: 'Próximo à praça'
    }
];
let selectedAddressId = 1;

/* --- VARIÁVEIS DE FILTRO DAS FEIRAS --- */
let selectedMaxDistance = null;
let selectedDay = null;

let userProfileData = {
    name: 'Usuário',
    email: 'usuario@email.com',
    phone: '(54) 99999-8888',
    address: 'Rua das Flores, 123 - Centro'
};

let notificationsList = [
    {
        id: 1,
        title: 'Pedido #1024 Entregue!',
        time: 'Há 20 min',
        desc: 'Seu pedido da Feira Agroecológica foi entregue com sucesso.',
        icon: 'fa-check-circle',
        color: '#2e7d32'
    },
    {
        id: 2,
        title: 'Pedido #1025 Aceito',
        time: 'Há 1 hora',
        desc: 'A Tenda do Zé das Frutas já separou seus produtos.',
        icon: 'fa-box-open',
        color: '#e65100'
    }
];

let unreadNotificationsCount = notificationsList.length;

let activeOrders = [];
let historyOrders = [
    {
        id: '#1024',
        date: 'Ontem às 10:15',
        total: 28.50,
        fulfillmentInfo: 'Entrega: Rua das Flores, 123 - Centro',
        items: [
            { name: 'Maçã Gala Orgânica', amount: 1, unit: 'kg', stallName: 'Tenda do Zé das Frutas', price: 7.90, icon: 'fa-apple-alt', type: 'Frutas' },
            { name: 'Queijo Minas Frescal', amount: 0.5, unit: 'kg', stallName: 'Tenda Laticínios Colonial', price: 14.00, icon: 'fa-cheese', type: 'Laticínios' }
        ]
    }
];

/* ==================== BASE DE DADOS DE FEIRAS ==================== */
const fairsDatabase = {
    'Feira Agroecológica do Canteiro': {
        distanceKm: 1.2,
        freightCost: 4.80,
        address: 'Praça Central, Centro',
        days: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        dayIndexes: [0, 1, 2, 3, 4, 5, 6],
        dayBadge: '24h • Todos os dias',
        is24h: true,
        openTime: '00:00',
        closeTime: '23:59',
        stalls: [
            { name: 'Tenda do Zé das Frutas', desc: 'Frutas Orgânicas • Tenda nº 12' },
            { name: 'Tenda Horta & Cia da Maria', desc: 'Verduras e Folhas • Tenda nº 05' },
            { name: 'Tenda das Ervas & Temperos', desc: 'Temperos Frescos e Medicinais • Tenda nº 09' },
            { name: 'Tenda Cogumelos do Vale', desc: 'Cogumelos Frescos • Tenda nº 14' }
        ]
    },
    'Feira da Segunda Central': {
        distanceKm: 1.8,
        freightCost: 5.00,
        address: 'Rua Principal, 50 - Centro',
        days: ['Segunda', 'Seg'],
        dayIndexes: [1],
        dayBadge: 'Segunda',
        openTime: '07:00',
        closeTime: '13:00',
        stalls: [
            { name: 'Tenda do Zé das Frutas', desc: 'Frutas Orgânicas • Tenda nº 12' },
            { name: 'Tenda Horta & Cia da Maria', desc: 'Verduras e Folhas • Tenda nº 05' }
        ]
    },
    'Feira Terça das Hortaliças': {
        distanceKm: 4.2,
        freightCost: 7.50,
        address: 'Praça das Flores, Bairro Verde',
        days: ['Terça', 'Ter'],
        dayIndexes: [2],
        dayBadge: 'Terça',
        openTime: '07:00',
        closeTime: '13:30',
        stalls: [
            { name: 'Tenda Legumes do Sítio', desc: 'Legumes Diversos • Tenda nº 18' },
            { name: 'Tenda das Ervas & Temperos', desc: 'Temperos Frescos e Medicinais • Tenda nº 09' }
        ]
    },
    'Feira Agroecológica de Quarta': {
        distanceKm: 8.5,
        freightCost: 11.00,
        address: 'Av. Brasil, 2500 - Jardim América',
        days: ['Quarta', 'Qua'],
        dayIndexes: [3],
        dayBadge: 'Quarta',
        openTime: '07:00',
        closeTime: '13:00',
        stalls: [
            { name: 'Tenda Cogumelos do Vale', desc: 'Cogumelos Frescos • Tenda nº 14' },
            { name: 'Tenda Laticínios Colonial', desc: 'Queijos, Requeijão e Leite • Tenda nº 08' }
        ]
    },
    'Feira Livre Quinta Produtiva': {
        distanceKm: 14.8,
        freightCost: 16.50,
        address: 'Rodovia dos Agricultores, Km 5',
        days: ['Quinta', 'Qui'],
        dayIndexes: [4],
        dayBadge: 'Quinta',
        openTime: '06:30',
        closeTime: '13:30',
        stalls: [
            { name: 'Padaria Artesanal Seu João', desc: 'Pães, Cucas e Biscoitos • Tenda nº 03' },
            { name: 'Tenda Empório dos Grãos', desc: 'Grãos, Cereais e Castanhas • Tenda nº 11' }
        ]
    },
    'Feira das Artes & Sabores (Sexta)': {
        distanceKm: 3.5,
        freightCost: 6.00,
        address: 'Parque das Águas, Centro',
        days: ['Sexta', 'Sex'],
        dayIndexes: [5],
        dayBadge: 'Sexta',
        openTime: '08:00',
        closeTime: '14:00',
        stalls: [
            { name: 'Tenda Peixaria Beira-Mar', desc: 'Pescados e Frutos do Mar • Tenda nº 02' },
            { name: 'Tenda Das Bebidas e Polpas', desc: 'Sucos Naturais e Polpas • Tenda nº 15' }
        ]
    },
    'Feira Orgânica do Bairro': {
        distanceKm: 7.9,
        freightCost: 10.50,
        address: 'Av. das Flores, 1200',
        days: ['Sábado', 'Domingo', 'Sáb', 'Dom'],
        dayIndexes: [6, 0],
        dayBadge: 'Sáb e Dom',
        openTime: '07:00',
        closeTime: '13:30',
        stalls: [
            { name: 'Tenda Legumes do Sítio', desc: 'Legumes Diversos • Tenda nº 18' },
            { name: 'Tenda Doces da Roça', desc: 'Doces Caseiros e Compotas • Tenda nº 22' },
            { name: 'Tenda do Mel & Geleias Natural', desc: 'Produtos Naturais • Tenda nº 07' },
            { name: 'Tenda do Pastel & Salgados', desc: 'Pastéis e Salgados Assados • Tenda nº 01' }
        ]
    },
    'Feira Livre São José': {
        distanceKm: 18.5,
        freightCost: 19.80,
        address: 'Rua Dom Pedro II, Bairro Distante',
        days: ['Domingo', 'Dom'],
        dayIndexes: [0],
        dayBadge: 'Domingo',
        openTime: '07:00',
        closeTime: '12:30',
        stalls: [
            { name: 'Tenda Laticínios Colonial', desc: 'Queijos, Requeijão e Leite • Tenda nº 08' },
            { name: 'Padaria Artesanal Seu João', desc: 'Pães, Cucas e Biscoitos • Tenda nº 03' },
            { name: 'Tenda do Milho & Derivados', desc: 'Pamonha, Curau e Milho Verde • Tenda nº 20' }
        ]
    }
};

const stallToFairMap = {
    'Tenda do Zé das Frutas': 'Feira Agroecológica do Canteiro',
    'Tenda Horta & Cia da Maria': 'Feira Agroecológica do Canteiro',
    'Tenda das Ervas & Temperos': 'Feira Agroecológica do Canteiro',
    'Tenda Cogumelos do Vale': 'Feira Agroecológica do Canteiro',
    'Tenda Legumes do Sítio': 'Feira Orgânica do Bairro',
    'Tenda Doces da Roça': 'Feira Orgânica do Bairro',
    'Tenda do Mel & Geleias Natural': 'Feira Orgânica do Bairro',
    'Tenda do Pastel & Salgados': 'Feira Orgânica do Bairro',
    'Tenda Laticínios Colonial': 'Feira Livre São José',
    'Padaria Artesanal Seu João': 'Feira Livre São José',
    'Tenda Empório dos Grãos': 'Feira Livre São José',
    'Tenda Peixaria Beira-Mar': 'Feira das Artes & Sabores (Sexta)',
    'Tenda Das Bebidas e Polpas': 'Feira das Artes & Sabores (Sexta)',
    'Tenda do Milho & Derivados': 'Feira Livre São José'
};

const stallProductsDatabase = {
    'Tenda do Zé das Frutas': [
        { name: 'Maçã Gala Orgânica', price: 7.90, icon: 'fa-apple-alt', type: 'Frutas' },
        { name: 'Banana Prata', price: 5.50, icon: 'fa-apple-alt', type: 'Frutas' },
        { name: 'Limão Taiti', price: 4.20, icon: 'fa-lemon', type: 'Frutas' },
        { name: 'Mamão Papaia', price: 8.50, icon: 'fa-apple-alt', type: 'Frutas' },
        { name: 'Laranja', price: 4.80, icon: 'fa-apple-alt', type: 'Frutas' },
        { name: 'Morango Fresco Orgânico', price: 14.00, icon: 'fa-apple-alt', type: 'Frutas' }
    ],
    'Tenda Horta & Cia da Maria': [
        { name: 'Alface Crespa Fresca', price: 3.50, icon: 'fa-leaf', type: 'Verduras' },
        { name: 'Rúcula Orgânica', price: 4.00, icon: 'fa-leaf', type: 'Verduras' },
        { name: 'Couve Manteiga', price: 3.80, icon: 'fa-leaf', type: 'Verduras' }
    ],
    'Tenda das Ervas & Temperos': [
        { name: 'Alecrim Fresco', price: 3.00, icon: 'fa-seedling', type: 'Temperos' },
        { name: 'Manjericão Orgânico', price: 3.50, icon: 'fa-seedling', type: 'Temperos' },
        { name: 'Alho Roxo Orgânico', price: 22.00, icon: 'fa-pepper-hot', type: 'Temperos' }
    ],
    'Tenda Cogumelos do Vale': [
        { name: 'Cogumelo Shimeji Preto', price: 16.00, icon: 'fa-seedling', type: 'Legumes' },
        { name: 'Cogumelo Paris Fresco', price: 14.50, icon: 'fa-seedling', type: 'Legumes' }
    ],
    'Tenda Legumes do Sítio': [
        { name: 'Tomate Italiano Orgânico', price: 8.30, icon: 'fa-seedling', type: 'Legumes' },
        { name: 'Cenoura Fresca', price: 5.50, icon: 'fa-carrot', type: 'Legumes' },
        { name: 'Pimentão Verde', price: 6.80, icon: 'fa-pepper-hot', type: 'Legumes' }
    ],
    'Tenda Doces da Roça': [
        { name: 'Doce de Leite Caseiro', price: 18.00, icon: 'fa-cookie', type: 'Padaria' },
        { name: 'Geleia de Morango', price: 16.50, icon: 'fa-jar', type: 'Padaria' }
    ],
    'Tenda do Mel & Geleias Natural': [
        { name: 'Mel Silvestre Puro 500g', price: 24.00, icon: 'fa-jar', type: 'Padaria' }
    ],
    'Tenda do Pastel & Salgados': [
        { name: 'Pastel de Carne', price: 9.00, icon: 'fa-utensils', type: 'Padaria' },
        { name: 'Caldo de Cana 500ml', price: 7.00, icon: 'fa-wine-glass-alt', type: 'Padaria' }
    ],
    'Tenda Laticínios Colonial': [
        { name: 'Queijo Minas Frescal', price: 28.00, icon: 'fa-cheese', type: 'Laticínios' },
        { name: 'Queijo Colonial Curado', price: 34.00, icon: 'fa-cheese', type: 'Laticínios' },
        { name: 'Requeijão Cremoso de Corte', price: 18.50, icon: 'fa-cheese', type: 'Laticínios' }
    ],
    'Padaria Artesanal Seu João': [
        { name: 'Pão de Milho Caseiro', price: 12.00, icon: 'fa-bread-slice', type: 'Padaria' },
        { name: 'Bolo de Fubá com Goiabada', price: 15.00, icon: 'fa-birthday-cake', type: 'Padaria' }
    ],
    'Tenda Empório dos Grãos': [
        { name: 'Castanha-do-Pará Selecionada', price: 45.00, icon: 'fa-seedling', type: 'Grãos' },
        { name: 'Granola Artesanal sem Açúcar', price: 14.00, icon: 'fa-cookie', type: 'Grãos' }
    ],
    'Tenda Das Bebidas e Polpas': [
        { name: 'Suco de Laranja Integral 1L', price: 9.00, icon: 'fa-wine-bottle', type: 'Frutas' }
    ]
};

/* ==================== PERFIS DETALHADOS DAS TENDAS ==================== */
const stallProfilesDatabase = {
    'Tenda do Zé das Frutas': {
        tag: 'Frutas Orgânicas • Tenda nº 12',
        icon: 'fa-apple-alt',
        bannerGradient: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
        bio: 'Produção familiar de frutas orgânicas colhidas no dia, livres de agrotóxicos e selecionadas com carinho direto do pomar para a sua mesa.',
        days: 'Todos os dias (Feira 24h)',
        dayIndexes: [0, 1, 2, 3, 4, 5, 6],
        hours: '24 horas',
        openTime: '00:00',
        closeTime: '23:59'
    },
    'Tenda Horta & Cia da Maria': {
        tag: 'Verduras e Folhas • Tenda nº 05',
        icon: 'fa-leaf',
        bannerGradient: 'linear-gradient(135deg, #1b5e20 0%, #4caf50 100%)',
        bio: 'Hortaliças hidropônicas e orgânicas sempre fresquinhas, colhidas na madrugada da feira para garantir crocância e sabor.',
        days: 'Todos os dias (Feira 24h)',
        dayIndexes: [0, 1, 2, 3, 4, 5, 6],
        hours: '24 horas',
        openTime: '00:00',
        closeTime: '23:59'
    },
    'Tenda Legumes do Sítio': {
        tag: 'Legumes Diversos • Tenda nº 18',
        icon: 'fa-carrot',
        bannerGradient: 'linear-gradient(135deg, #2e7d32 0%, #81c784 100%)',
        bio: 'Legumes da estação cultivados em agricultura sustentável na serra, com qualidade e preço justo.',
        days: 'Terça, Sábado e Domingo',
        dayIndexes: [2, 6, 0],
        hours: '07:00 às 13:30',
        openTime: '07:00',
        closeTime: '13:30'
    },
    'Tenda das Ervas & Temperos': {
        tag: 'Temperos Frescos e Medicinais • Tenda nº 09',
        icon: 'fa-pepper-hot',
        bannerGradient: 'linear-gradient(135deg, #33691e 0%, #7cb342 100%)',
        bio: 'Ervas aromáticas, temperos naturais desidratados e mudas medicinais para deixar suas receitas mais saudáveis.',
        days: 'Todos os dias (Feira 24h)',
        dayIndexes: [0, 1, 2, 3, 4, 5, 6],
        hours: '24 horas',
        openTime: '00:00',
        closeTime: '23:59'
    },
    'Tenda Cogumelos do Vale': {
        tag: 'Cogumelos Frescos • Tenda nº 14',
        icon: 'fa-seedling',
        bannerGradient: 'linear-gradient(135deg, #2e7d32 0%, #558b2f 100%)',
        bio: 'Cultivo artesanal de cogumelos frescos (Shimeji, Paris e Shiitake) colhidos semanalmente.',
        days: 'Todos os dias (Feira 24h)',
        dayIndexes: [0, 1, 2, 3, 4, 5, 6],
        hours: '24 horas',
        openTime: '00:00',
        closeTime: '23:59'
    },
    'Tenda Laticínios Colonial': {
        tag: 'Queijos, Requeijão e Leite • Tenda nº 08',
        icon: 'fa-cheese',
        bannerGradient: 'linear-gradient(135deg, #388e3c 0%, #8bc34a 100%)',
        bio: 'Queijos coloniais curados, frescais e requeijão cremoso produzidos de forma artesanal na propriedade rural.',
        days: 'Quarta e Domingo',
        dayIndexes: [3, 0],
        hours: '07:00 às 13:00',
        openTime: '07:00',
        closeTime: '13:00'
    },
    'Padaria Artesanal Seu João': {
        tag: 'Pães, Cucas e Biscoitos • Tenda nº 03',
        icon: 'fa-bread-slice',
        bannerGradient: 'linear-gradient(135deg, #2e7d32 0%, #689f38 100%)',
        bio: 'Pães caseiros de fermentação natural, cucas tradicionais e bolos assados no forno a lenha na manhã da feira.',
        days: 'Quinta e Domingo',
        dayIndexes: [4, 0],
        hours: '06:30 às 12:30',
        openTime: '06:30',
        closeTime: '12:30'
    },
    'Tenda Empório dos Grãos': {
        tag: 'Grãos, Cereais e Castanhas • Tenda nº 11',
        icon: 'fa-seedling',
        bannerGradient: 'linear-gradient(135deg, #1b5e20 0%, #66bb6a 100%)',
        bio: 'Variedade de grãos integrais, sementes, oleaginosas e granolas artesanais vendidas a granel.',
        days: 'Quinta-feira',
        dayIndexes: [4],
        hours: '07:30 às 13:30',
        openTime: '07:30',
        closeTime: '13:30'
    }
};

/* ==========================================================================
   VERIFICAÇÃO DE HORÁRIO E DIA (ABERTO VS FECHADO)
   ========================================================================== */
const weekdayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

function getNextOpeningText(dayIndexes, openTime) {
    if (!dayIndexes || dayIndexes.length === 0) return `Abre às ${openTime}`;
    const now = new Date();
    const todayIdx = now.getDay();
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const [openH, openM] = openTime.split(':').map(Number);
    const openMins = openH * 60 + openM;

    if (dayIndexes.includes(todayIdx) && nowMins < openMins) {
        return `Abre hoje às ${openTime}`;
    }

    for (let offset = 1; offset <= 7; offset++) {
        const candidateIdx = (todayIdx + offset) % 7;
        if (dayIndexes.includes(candidateIdx)) {
            const label = offset === 1 ? 'Amanhã' : weekdayNames[candidateIdx];
            return `Abre ${label} às ${openTime}`;
        }
    }
    return `Abre às ${openTime}`;
}

function checkFairOpenStatus(fairName) {
    const fair = fairsDatabase[fairName];
    if (fair && fair.is24h) {
        return { isOpen: true, nextInfo: 'Aberta 24h • Todos os dias' };
    }

    if (simulateAllOpen) {
        return { isOpen: true, nextInfo: 'Aberta agora (Simulação)' };
    }

    if (!fair) return { isOpen: true, nextInfo: 'Aberta agora' };

    const now = new Date();
    const todayIdx = now.getDay();
    const nowMins = now.getHours() * 60 + now.getMinutes();

    const [openH, openM] = (fair.openTime || '07:00').split(':').map(Number);
    const [closeH, closeM] = (fair.closeTime || '13:00').split(':').map(Number);
    const openMins = openH * 60 + openM;
    const closeMins = closeH * 60 + closeM;

    const isToday = (fair.dayIndexes || []).includes(todayIdx);
    const isWithinHours = nowMins >= openMins && nowMins <= closeMins;

    if (isToday && isWithinHours) {
        return { isOpen: true, nextInfo: `Aberta até ${fair.closeTime}` };
    }

    return {
        isOpen: false,
        nextInfo: getNextOpeningText(fair.dayIndexes, fair.openTime || '07:00')
    };
}

function checkStallOpenStatus(stallName, specificFairName = null) {
    const fairName = specificFairName || stallToFairMap[stallName];
    const fair = fairName ? fairsDatabase[fairName] : null;

    if (fair && fair.is24h) {
        return { isOpen: true, nextInfo: 'Aberta 24h • Todos os dias' };
    }

    if (simulateAllOpen) {
        return { isOpen: true, nextInfo: 'Aberta agora (Simulação)' };
    }

    const profile = stallProfilesDatabase[stallName];

    const openTime = (profile && profile.openTime) || (fair && fair.openTime) || '07:00';
    const closeTime = (profile && profile.closeTime) || (fair && fair.closeTime) || '13:00';
    const dayIndexes = (profile && profile.dayIndexes) || (fair && fair.dayIndexes) || [];

    const now = new Date();
    const todayIdx = now.getDay();
    const nowMins = now.getHours() * 60 + now.getMinutes();

    const [openH, openM] = openTime.split(':').map(Number);
    const [closeH, closeM] = closeTime.split(':').map(Number);
    const openMins = openH * 60 + openM;
    const closeMins = closeH * 60 + closeM;

    const isToday = dayIndexes.includes(todayIdx);
    const isWithinHours = nowMins >= openMins && nowMins <= closeMins;

    if (isToday && isWithinHours) {
        return { isOpen: true, nextInfo: `Aberta até ${closeTime}` };
    }

    return {
        isOpen: false,
        nextInfo: getNextOpeningText(dayIndexes, openTime)
    };
}

/* --- RENDERIZAÇÃO DA TELA INICIAL (DESTAQUES E FEIRAS PRÓXIMAS) --- */
function renderHomeScreen() {
    const featuredContainer = document.getElementById('home-featured-products');
    if (featuredContainer) {
        const featuredItems = [
            { name: 'Maçã Gala Orgânica', shortName: 'Maçã Gala', price: 7.90, unitLabel: '/kg', stallName: 'Tenda do Zé das Frutas', shortStall: 'Tenda do Zé', icon: 'fa-apple-alt', type: 'Frutas' },
            { name: 'Cenoura Fresca', shortName: 'Cenoura Orgânica', price: 5.50, unitLabel: '/kg', stallName: 'Tenda Legumes do Sítio', shortStall: 'Legumes do Sítio', icon: 'fa-carrot', type: 'Legumes' },
            { name: 'Pão de Milho Caseiro', shortName: 'Pão de Milho', price: 12.00, unitLabel: '/un', stallName: 'Padaria Artesanal Seu João', shortStall: 'Padaria Seu João', icon: 'fa-bread-slice', type: 'Padaria' },
            { name: 'Queijo Minas Frescal', shortName: 'Queijo Minas', price: 28.00, unitLabel: '/kg', stallName: 'Tenda Laticínios Colonial', shortStall: 'Laticínios Colonial', icon: 'fa-cheese', type: 'Laticínios' }
        ];

        featuredContainer.innerHTML = featuredItems.map(item => {
            const status = checkStallOpenStatus(item.stallName);
            return `
                <div class="product-card" onclick="openQuantityModal('${item.name}', ${item.price}, '${item.stallName}', '${item.icon}', '${item.type}')" style="cursor: pointer;">
                    <div class="product-image">
                        ${renderProductMedia(item.name, item.icon)}
                        ${!status.isOpen ? `<span class="card-reserve-ribbon"><i class="fas fa-bookmark"></i> Reservar</span>` : ''}
                    </div>
                    <span class="product-stall"><i class="fas fa-store"></i> ${item.shortStall}</span>
                    <span class="product-name">${item.shortName}</span>
                    <span class="product-price">R$ ${item.price.toFixed(2).replace('.', ',')} <small>${item.unitLabel}</small></span>
                </div>
            `;
        }).join('');
    }

    const nearbyFairsContainer = document.getElementById('home-nearby-fairs');
    if (nearbyFairsContainer) {
        const nearbyNames = ['Feira Agroecológica do Canteiro', 'Feira Orgânica do Bairro'];
        nearbyFairsContainer.innerHTML = nearbyNames.map(fairName => {
            const fair = fairsDatabase[fairName];
            const fairMedia = customImages.fairs[fairName];
            const hasCover = fairMedia && fairMedia.banner && fairMedia.banner.trim() !== '';
            const status = checkFairOpenStatus(fairName);

            return `
                <div class="fair-card fair-btn-card ${hasCover ? 'has-cover' : ''}" onclick="openFairDetailScreen('${fairName}')">
                    ${hasCover ? `<div class="fair-card-cover" style="background-image: url('${fairMedia.banner}');"></div>` : ''}
                    <div class="${hasCover ? 'fair-card-content' : ''}">
                        <div class="fair-card-header">
                            <h4 class="fair-title">${fairName}</h4>
                            <span class="day-badge">${fair.dayBadge}</span>
                        </div>
                        <div class="fair-card-body">
                            <p><i class="fas fa-map-marker-alt"></i> ${fair.address} • A ${fair.distanceKm} km</p>
                            <p><i class="fas fa-truck"></i> Entrega: R$ ${fair.freightCost.toFixed(2).replace('.', ',')}</p>
                            <p class="${status.isOpen ? 'text-status-open' : 'text-status-closed'}">
                                <i class="fas ${status.isOpen ? 'fa-door-open' : 'fa-clock'}"></i>
                                ${status.isOpen ? status.nextInfo : `Fechada • ${status.nextInfo}`}
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

/* ==========================================================================
   TELA GLOBAL DE PRODUTOS (SEM FILTRO POR FEIRA)
   ========================================================================== */
function getAllCatalogProducts() {
    const allProducts = [];

    Object.keys(stallProductsDatabase).forEach(stallName => {
        const products = stallProductsDatabase[stallName] || [];
        const fairName = stallToFairMap[stallName] || '';

        products.forEach(p => {
            allProducts.push({
                ...p,
                stallName,
                fairName
            });
        });
    });

    return allProducts;
}

function openAllProductsScreen(categoryName = 'Todos') {
    globalCategoryFilter = categoryName;

    const titleEl = document.getElementById('all-products-title');
    if (titleEl) {
        titleEl.textContent = categoryName === 'Todos' ? 'Todos os Produtos' : categoryName;
    }

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screenEl = document.getElementById('all-products-screen');
    if (screenEl) {
        screenEl.classList.add('active');
        screenEl.scrollTop = 0;
    }

    const allChips = document.querySelectorAll('.global-cat-chip');
    let targetBtn = null;

    allChips.forEach(chip => {
        chip.classList.remove('active');
        const chipText = chip.querySelector('span') ? chip.querySelector('span').textContent.trim() : '';
        if (chipText === categoryName) {
            targetBtn = chip;
        }
    });

    if (targetBtn) {
        targetBtn.classList.add('active');
        targetBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } else if (allChips[0]) {
        allChips[0].classList.add('active');
    }

    renderGlobalProductsList();
}

function filterGlobalProducts(category, btnElement) {
    const allChips = document.querySelectorAll('.global-cat-chip');

    if (globalCategoryFilter === category && category !== 'Todos') {
        globalCategoryFilter = 'Todos';
        allChips.forEach(chip => chip.classList.remove('active'));
        if (allChips[0]) allChips[0].classList.add('active');
    } else {
        globalCategoryFilter = category;
        allChips.forEach(chip => chip.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');
    }

    const titleEl = document.getElementById('all-products-title');
    if (titleEl) {
        titleEl.textContent = globalCategoryFilter === 'Todos' ? 'Todos os Produtos' : globalCategoryFilter;
    }

    renderGlobalProductsList();
}

function renderProductRowCard(p, stallName, fairName = '') {
    const status = checkStallOpenStatus(stallName, fairName || null);
    const btnClass = status.isOpen ? 'btn-add-cart-circle' : 'btn-reserve-pill';
    const btnContent = status.isOpen
        ? `<i class="fas fa-plus"></i>`
        : `<i class="fas fa-bookmark"></i> Reservar`;

    return `
        <div class="stall-product-card-page" data-type="${p.type || ''}">
            <div class="product-icon-box">
                ${renderProductMedia(p.name, p.icon)}
            </div>
            
            <div class="product-info-page">
                <span class="p-stall-tag"><i class="fas fa-store"></i> ${stallName}</span>
                ${fairName ? `<span class="p-fair-tag"><i class="fas fa-map-marker-alt"></i> ${fairName}</span>` : ''}
                <span class="p-name-page">${p.name}</span>
                <span class="p-price-page">R$ ${p.price.toFixed(2).replace('.', ',')} <small>/kg</small></span>
                ${!status.isOpen ? `<span class="p-closed-hint"><i class="fas fa-clock"></i> Fechada • ${status.nextInfo}</span>` : ''}
            </div>

            <button class="${btnClass}" onclick="openQuantityModal('${p.name}', ${p.price}, '${stallName}', '${p.icon || 'fa-apple-alt'}', '${p.type || 'Frutas'}', '${fairName}')">
                ${btnContent}
            </button>
        </div>
    `;
}

function renderGlobalProductsList() {
    const container = document.getElementById('global-products-container');
    if (!container) return;

    const allProducts = getAllCatalogProducts();
    const filteredProducts = allProducts.filter(p =>
        globalCategoryFilter === 'Todos' || p.type === globalCategoryFilter
    );

    if (filteredProducts.length === 0) {
        container.innerHTML = `<div class="empty-list"><p>Nenhum produto encontrado nesta categoria.</p></div>`;
        return;
    }

    container.innerHTML = filteredProducts.map(p =>
        renderProductRowCard(p, p.stallName, p.fairName)
    ).join('');
}

function backToHome() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('home-screen').classList.add('active');

    document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
    const homeNav = document.querySelector('.bottom-nav [data-target="home-screen"]');
    if (homeNav) homeNav.classList.add('active');
}

/* --- CÁLCULO DO HORÁRIO PERMITIDO PARA RETIRADA --- */
function getAllowedPickupWindow() {
    if (cart.length === 0) {
        return { openTime: '00:00', closeTime: '23:30' };
    }

    let latestOpen = '00:00';
    let earliestClose = '23:59';

    cart.forEach(item => {
        const fairData = fairsDatabase[item.fairName];
        if (fairData && fairData.is24h) return;

        const stallProfile = stallProfilesDatabase[item.stallName];

        const itemOpen = (stallProfile && stallProfile.openTime) || (fairData && fairData.openTime) || '07:00';
        const itemClose = (stallProfile && stallProfile.closeTime) || (fairData && fairData.closeTime) || '13:00';

        if (itemOpen > latestOpen) latestOpen = itemOpen;
        if (itemClose < earliestClose) earliestClose = itemClose;
    });

    if (latestOpen >= earliestClose) {
        return { openTime: '07:00', closeTime: '13:00' };
    }

    return { openTime: latestOpen, closeTime: earliestClose };
}

function updatePickupTimeBounds() {
    const timeSelect = document.getElementById('pickup-time-input');
    const hintEl = document.getElementById('pickup-hours-hint');
    if (!timeSelect || !hintEl) return;

    const { openTime, closeTime } = getAllowedPickupWindow();
    const previousValue = timeSelect.value;

    const [openH, openM] = openTime.split(':').map(Number);
    const [closeH, closeM] = closeTime.split(':').map(Number);
    const startMinutes = openH * 60 + openM;
    const endMinutes = closeH * 60 + closeM;

    const slots = [];
    for (let m = startMinutes; m <= endMinutes; m += 30) {
        const hh = String(Math.floor(m / 60)).padStart(2, '0');
        const mm = String(m % 60).padStart(2, '0');
        slots.push(`${hh}:${mm}`);
    }

    timeSelect.innerHTML = slots.map(slot => `<option value="${slot}">${slot}</option>`).join('');

    if (previousValue && slots.includes(previousValue)) {
        timeSelect.value = previousValue;
    } else if (slots.length > 0) {
        timeSelect.value = slots[0];
    }

    hintEl.textContent = openTime === '00:00' && closeTime === '23:59'
        ? 'Funcionamento 24h — todos os horários disponíveis.'
        : `Aberto das ${openTime} às ${closeTime} (horários fora do expediente não são exibidos).`;
}

/* --- LÓGICA DE FILTRAGEM DE FEIRAS --- */
function toggleDistanceFilter(distance, btnElement) {
    const chips = document.querySelectorAll('.distance-chip');
    
    if (selectedMaxDistance === distance) {
        selectedMaxDistance = null;
        btnElement.classList.remove('active');
    } else {
        selectedMaxDistance = distance;
        chips.forEach(c => c.classList.remove('active'));
        btnElement.classList.add('active');
    }
    
    filterFairsList();
}

function toggleDayFilter(day, btnElement) {
    const chips = document.querySelectorAll('.day-chip');
    
    if (selectedDay === day) {
        selectedDay = null;
        btnElement.classList.remove('active');
    } else {
        selectedDay = day;
        chips.forEach(c => c.classList.remove('active'));
        btnElement.classList.add('active');
    }
    
    filterFairsList();
}

function filterFairsList() {
    const searchInput = document.getElementById('fairs-search-input');
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const container = document.getElementById('fairs-full-list');

    if (!container) return;

    const filteredFairs = Object.keys(fairsDatabase).filter(fairName => {
        const fair = fairsDatabase[fairName];

        const matchesSearch = fairName.toLowerCase().includes(searchTerm) || 
                              fair.address.toLowerCase().includes(searchTerm);

        const matchesDistance = selectedMaxDistance === null || fair.distanceKm <= selectedMaxDistance;

        const matchesDay = selectedDay === null || fair.days.some(d => d.toLowerCase().includes(selectedDay.toLowerCase()));

        return matchesSearch && matchesDistance && matchesDay;
    });

    if (filteredFairs.length === 0) {
        container.innerHTML = `
            <div class="empty-list" style="padding: 30px 0;">
                <i class="fas fa-search-location"></i>
                <p>Nenhuma feira encontrada com esses filtros.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredFairs.map(fairName => {
        const fair = fairsDatabase[fairName];
        const fairMedia = customImages.fairs[fairName];
        const hasCover = fairMedia && fairMedia.banner && fairMedia.banner.trim() !== '';
        const status = checkFairOpenStatus(fairName);

        return `
            <div class="fair-detail-card fair-btn-card ${hasCover ? 'has-cover' : ''}" onclick="openFairDetailScreen('${fairName}')">
                ${hasCover ? `<div class="fair-card-cover" style="background-image: url('${fairMedia.banner}');"></div>` : ''}
                <div class="${hasCover ? 'fair-card-content' : ''}">
                    <div class="fair-card-header">
                        <h3 class="fair-title">${fairName}</h3>
                        <span class="day-badge">${fair.dayBadge}</span>
                    </div>
                    <div class="fair-card-body">
                        <p><i class="fas fa-map-marker-alt"></i> ${fair.address} • <strong>${fair.distanceKm} km</strong></p>
                        <p><i class="fas fa-truck"></i> Entrega: <strong>R$ ${fair.freightCost.toFixed(2).replace('.', ',')}</strong></p>
                        <p class="${status.isOpen ? 'text-status-open' : 'text-status-closed'}">
                            <i class="fas ${status.isOpen ? 'fa-door-open' : 'fa-clock'}"></i>
                            ${status.isOpen ? status.nextInfo : `Fechada (${status.nextInfo}) — Modo Reserva`}
                        </p>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* --- FUNÇÕES DE PERFIL DE USUÁRIO --- */
function openProfileScreen() {
    document.getElementById('user-name-input').value = userProfileData.name;
    document.getElementById('user-email-input').value = userProfileData.email;
    document.getElementById('user-phone-input').value = userProfileData.phone;
    document.getElementById('user-address-input').value = userProfileData.address;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('profile-screen').classList.add('active');
}

function closeProfileScreen() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('home-screen').classList.add('active');
    document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
    document.querySelector('.bottom-nav [data-target="home-screen"]').classList.add('active');
}

function saveUserProfile(event) {
    event.preventDefault();
    userProfileData.name = document.getElementById('user-name-input').value;
    userProfileData.email = document.getElementById('user-email-input').value;
    userProfileData.phone = document.getElementById('user-phone-input').value;
    userProfileData.address = document.getElementById('user-address-input').value;

    if (savedAddresses.length > 0) {
        savedAddresses[0].street = userProfileData.address;
    }

    document.getElementById('header-user-name').textContent = `Olá, ${userProfileData.name}!`;
    document.getElementById('profile-display-name').textContent = userProfileData.name;
    document.getElementById('profile-display-email').textContent = userProfileData.email;

    showToast("Perfil atualizado com sucesso!");
}

/* --- FUNÇÕES DO POP-UP DE NOTIFICAÇÕES --- */
function toggleNotificationsModal() {
    const modal = document.getElementById('notifications-modal');
    if (modal.classList.contains('hidden')) {
        unreadNotificationsCount = 0;
        renderNotificationsUI();
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
    }
}

function closeNotificationsModalOnOutside(e) {
    if (e.target.id === 'notifications-modal') {
        document.getElementById('notifications-modal').classList.add('hidden');
    }
}

function renderNotificationsUI() {
    const container = document.getElementById('notifications-list');
    const badge = document.getElementById('notification-badge');

    if (badge) {
        if (unreadNotificationsCount <= 0) {
            badge.textContent = '';
            badge.classList.add('hidden');
        } else {
            badge.textContent = unreadNotificationsCount;
            badge.classList.remove('hidden');
        }
    }

    if (notificationsList.length === 0) {
        container.innerHTML = `<div class="empty-list" style="padding: 20px 0;"><p>Nenhuma notificação por enquanto.</p></div>`;
        return;
    }

    container.innerHTML = notificationsList.map(n => `
        <div class="notification-item">
            <div class="notification-icon" style="background-color: ${n.color}15; color: ${n.color};">
                <i class="fas ${n.icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-header-row">
                    <strong>${n.title}</strong>
                    <span class="notification-time">${n.time}</span>
                </div>
                <p>${n.desc}</p>
            </div>
        </div>
    `).join('');
}

/* --- FUNÇÃO DE TOAST CUSTOMIZADO --- */
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    
    if (toast && toastMsg) {
        toastMsg.textContent = message;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    const screens = document.querySelectorAll('.screen');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetScreenId = item.getAttribute('data-target');
            if (!targetScreenId) return;

            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            screens.forEach(screen => {
                screen.id === targetScreenId ? screen.classList.add('active') : screen.classList.remove('active');
            });

            if (targetScreenId === 'cart-screen') {
                updateCartUI();
                updateReservationsUI();
            }
        });
    });

    const toggleFairsFilterBtn = document.getElementById('toggle-fairs-filter-btn');
    const fairsDropdownFilter = document.getElementById('fairs-dropdown-filter');
    if (toggleFairsFilterBtn && fairsDropdownFilter) {
        toggleFairsFilterBtn.addEventListener('click', () => {
            fairsDropdownFilter.classList.toggle('hidden');
        });
    }

    const qtyModal = document.getElementById('quantity-modal');
    const closeQtyModalBtn = document.getElementById('close-qty-modal-btn');
    const cancelQtyModalBtn = document.getElementById('cancel-qty-modal-btn');
    const quantityForm = document.getElementById('quantity-form');

    const closeQuantityModal = () => {
        qtyModal.classList.add('hidden');
        selectedProductForCart = null;
    };

    if (closeQtyModalBtn) closeQtyModalBtn.addEventListener('click', closeQuantityModal);
    if (cancelQtyModalBtn) cancelQtyModalBtn.addEventListener('click', closeQuantityModal);

    if (quantityForm) {
        quantityForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amountInput = document.getElementById('qty-amount-input');
            const unitSelect = document.getElementById('qty-unit-select');

            const amount = parseFloat(amountInput.value);
            const unit = unitSelect ? unitSelect.value : 'kg';

            if (selectedProductForCart && amount > 0) {
                let finalPrice = selectedProductForCart.price * amount;
                if (unit === 'g') {
                    finalPrice = selectedProductForCart.price * (amount / 1000);
                }

                const itemPayload = {
                    name: selectedProductForCart.name,
                    stallName: selectedProductForCart.stallName,
                    fairName: selectedProductForCart.fairName,
                    icon: selectedProductForCart.icon,
                    price: finalPrice,
                    unitPrice: selectedProductForCart.price,
                    amount: amount,
                    unit: unit,
                    type: selectedProductForCart.type
                };

                if (selectedProductForCart.isReservation) {
                    reservedItems.push(itemPayload);
                    updateReservationsUI();
                    closeQuantityModal();
                    showToast(`${amount}${unit} de "${itemPayload.name}" salvo em Reservas!`);
                } else {
                    cart.push(itemPayload);
                    updateCartUI();
                    closeQuantityModal();
                    showToast(`${amount}${unit} de "${itemPayload.name}" adicionado ao carrinho!`);
                }
            }
        });
    }

    renderHomeScreen();
    renderNotificationsUI();
    renderOrdersUI();
    filterFairsList();
    updateCartUI();
    updateReservationsUI();
});

function openFairDetailScreen(fairName) {
    currentFairName = fairName;
    activeCategoryFilter = 'Todos';
    document.getElementById('selected-fair-title').textContent = fairName;

    const bannerEl = document.getElementById('fair-detail-banner');
    const fairMedia = customImages.fairs[fairName];
    if (bannerEl) {
        if (fairMedia && fairMedia.banner && fairMedia.banner.trim() !== '') {
            bannerEl.style.backgroundImage = `url('${fairMedia.banner}')`;
            bannerEl.classList.remove('hidden');
        } else {
            bannerEl.classList.add('hidden');
        }
    }

    // Banner informando se a feira está fechada (modo reserva)
    const closedNotice = document.getElementById('fair-closed-notice');
    const status = checkFairOpenStatus(fairName);
    if (closedNotice) {
        if (!status.isOpen) {
            closedNotice.innerHTML = `<i class="fas fa-clock"></i> <span>Feira fechada no momento (${status.nextInfo}). Você pode <strong>reservar</strong> os produtos para finalizar quando abrir!</span>`;
            closedNotice.classList.remove('hidden');
        } else {
            closedNotice.classList.add('hidden');
        }
    }

    switchFairSubtab('products');

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('fair-detail-screen').classList.add('active');
}

function backToFairs() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('fairs-screen').classList.add('active');
}

function switchFairSubtab(tab) {
    const btnProducts = document.getElementById('tab-btn-products');
    const btnStalls = document.getElementById('tab-btn-stalls');
    const productsContainer = document.getElementById('fair-products-container');
    const stallsContainer = document.getElementById('fair-stalls-container');
    const categoriesFilter = document.getElementById('fair-categories-filter');

    if (tab === 'products') {
        btnProducts.classList.add('active');
        btnStalls.classList.remove('active');
        productsContainer.classList.remove('hidden');
        stallsContainer.classList.add('hidden');
        if (categoriesFilter) categoriesFilter.classList.remove('hidden');

        renderFairProducts(currentFairName);
    } else {
        btnStalls.classList.add('active');
        btnProducts.classList.remove('active');
        stallsContainer.classList.remove('hidden');
        productsContainer.classList.add('hidden');
        if (categoriesFilter) categoriesFilter.classList.add('hidden');

        renderFairStalls(currentFairName);
    }
}

function filterProductsByCategory(category, btnElement) {
    const allChips = document.querySelectorAll('.fair-cat-chip');
    
    if (activeCategoryFilter === category && category !== 'Todos') {
        activeCategoryFilter = 'Todos';
        allChips.forEach(chip => chip.classList.remove('active'));
        if (allChips[0]) allChips[0].classList.add('active');
    } else {
        activeCategoryFilter = category;
        allChips.forEach(chip => chip.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');
    }

    const productCards = document.querySelectorAll('#fair-products-container .stall-product-card-page');
    
    productCards.forEach(card => {
        const cardType = card.getAttribute('data-type');
        if (activeCategoryFilter === 'Todos' || cardType === activeCategoryFilter) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function renderFairProducts(fairName) {
    const productsContainer = document.getElementById('fair-products-container');
    const fairData = fairsDatabase[fairName];

    let allProducts = [];

    if (fairData && fairData.stalls) {
        fairData.stalls.forEach(stall => {
            const products = stallProductsDatabase[stall.name] || [];
            products.forEach(p => {
                allProducts.push({ ...p, stallName: stall.name });
            });
        });
    }

    if (allProducts.length === 0) {
        productsContainer.innerHTML = `<div class="empty-list"><p>Nenhum produto cadastrado para esta feira.</p></div>`;
        return;
    }

    productsContainer.innerHTML = allProducts.map(p =>
        renderProductRowCard(p, p.stallName, fairName)
    ).join('');

    const allChips = document.querySelectorAll('.fair-cat-chip');
    let activeBtn = null;
    allChips.forEach(chip => {
        const chipText = chip.querySelector('span') ? chip.querySelector('span').textContent.trim() : '';
        if (chipText === activeCategoryFilter) activeBtn = chip;
    });
    filterProductsByCategory(activeCategoryFilter, activeBtn);
}

function renderFairStalls(fairName) {
    const stallsContainer = document.getElementById('fair-stalls-container');
    const fairData = fairsDatabase[fairName];

    if (!fairData || !fairData.stalls || fairData.stalls.length === 0) {
        stallsContainer.innerHTML = `<div class="empty-list"><p>Nenhuma tenda encontrada nesta feira.</p></div>`;
        return;
    }

    stallsContainer.innerHTML = fairData.stalls.map(stall => {
        const profile = stallProfilesDatabase[stall.name];
        const fallbackIcon = profile ? profile.icon : 'fa-store';
        const status = checkStallOpenStatus(stall.name, fairName);

        return `
            <div class="stall-card" onclick="openStallProfile('${stall.name}', '${stall.desc}')">
                <div class="stall-icon">${renderStallAvatarMedia(stall.name, fallbackIcon)}</div>
                <div class="stall-info">
                    <h3>${stall.name}</h3>
                    <p>${stall.desc}</p>
                    <span class="stall-mini-status ${status.isOpen ? 'open' : 'closed'}">
                        <i class="fas ${status.isOpen ? 'fa-circle' : 'fa-clock'}"></i>
                        ${status.isOpen ? status.nextInfo : `Fechada • ${status.nextInfo}`}
                    </span>
                </div>
                <i class="fas fa-chevron-right arrow-icon"></i>
            </div>
        `;
    }).join('');
}

function openStallProfile(stallName, fallbackDesc) {
    const fairData = fairsDatabase[currentFairName];
    const profile = stallProfilesDatabase[stallName] || {
        tag: fallbackDesc || 'Tenda Parceira',
        icon: 'fa-store',
        bannerGradient: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
        bio: 'Produtos frescos e selecionados diretamente do produtor local para você.',
        days: fairData ? fairData.dayBadge : 'Sábado',
        hours: '07:00 às 13:00'
    };

    const status = checkStallOpenStatus(stallName, currentFairName);

    document.getElementById('stall-profile-name').textContent = stallName;
    document.getElementById('stall-profile-tag').textContent = profile.tag;
    document.getElementById('stall-profile-bio').textContent = profile.bio;
    document.getElementById('stall-profile-days').textContent = fairData && fairData.is24h ? 'Todos os dias (Feira 24h)' : profile.days;
    document.getElementById('stall-profile-hours').textContent = fairData && fairData.is24h ? '24 horas' : profile.hours;

    const pillEl = document.getElementById('stall-profile-status-pill');
    if (pillEl) {
        if (status.isOpen) {
            pillEl.className = 'status-pill status-open';
            pillEl.innerHTML = `<i class="fas fa-door-open"></i> ${status.nextInfo}`;
        } else {
            pillEl.className = 'status-pill status-closed';
            pillEl.innerHTML = `<i class="fas fa-clock"></i> Fechada • ${status.nextInfo}`;
        }
    }

    const bannerEl = document.getElementById('stall-profile-banner');
    const stallMedia = customImages.stalls[stallName];
    if (stallMedia && stallMedia.banner && stallMedia.banner.trim() !== '') {
        bannerEl.style.background = `url('${stallMedia.banner}') center/cover no-repeat`;
    } else {
        bannerEl.style.background = profile.bannerGradient;
    }

    const avatarEl = document.getElementById('stall-profile-avatar');
    avatarEl.innerHTML = renderStallAvatarMedia(stallName, profile.icon);

    const productsListEl = document.getElementById('stall-profile-products-list');
    const products = stallProductsDatabase[stallName] || [];

    if (products.length === 0) {
        productsListEl.innerHTML = `<div class="empty-list"><p>Nenhum produto cadastrado nesta tenda.</p></div>`;
    } else {
        productsListEl.innerHTML = products.map(p =>
            renderProductRowCard(p, stallName, currentFairName)
        ).join('');
    }

    const profileScreen = document.getElementById('stall-profile-screen');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    profileScreen.classList.add('active');
    profileScreen.scrollTop = 0;
}

function backToFairDetail() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('fair-detail-screen').classList.add('active');
}

/* --- FUNÇÃO PARA ABRIR O MODAL DE ADICIONAR AO CARRINHO OU RESERVAR --- */
function openQuantityModal(name, price, stallName, icon, type, explicitFairName = '') {
    const fairName = explicitFairName || stallToFairMap[stallName] || currentFairName;
    const status = checkStallOpenStatus(stallName, fairName);
    const isReservation = !status.isOpen;

    selectedProductForCart = {
        name,
        price,
        stallName,
        fairName,
        icon,
        type,
        isReservation
    };

    document.getElementById('qty-modal-product-name').textContent = name;
    document.getElementById('qty-modal-stall-name').innerHTML = `<i class="fas fa-store"></i> ${stallName}`;
    document.getElementById('qty-modal-product-price').textContent = `R$ ${price.toFixed(2).replace('.', ',')} /kg`;
    document.getElementById('qty-amount-input').value = '1';

    const unitSelect = document.getElementById('qty-unit-select');
    if (unitSelect) unitSelect.value = 'kg';

    const closedAlert = document.getElementById('qty-modal-closed-alert');
    const closedText = document.getElementById('qty-modal-closed-text');
    const submitBtn = document.getElementById('qty-modal-submit-btn');

    if (isReservation) {
        closedAlert.classList.remove('hidden');
        closedText.textContent = `Tenda fechada (${status.nextInfo}). O produto ficará na aba Reservas do carrinho para finalizar quando abrir.`;
        submitBtn.innerHTML = `<i class="fas fa-bookmark"></i> Reservar Produto`;
        submitBtn.classList.add('btn-reserve-action');
    } else {
        closedAlert.classList.add('hidden');
        submitBtn.textContent = 'Adicionar ao Carrinho';
        submitBtn.classList.remove('btn-reserve-action');
    }

    document.getElementById('quantity-modal').classList.remove('hidden');
}

/* ==========================================================================
   ABAS DO CARRINHO: CARRINHO VS RESERVAS
   ========================================================================== */
function switchCartSubtab(tab) {
    activeCartSubtab = tab;

    const btnBuy = document.getElementById('cart-tab-btn-buy');
    const btnRes = document.getElementById('cart-tab-btn-reservations');
    const buySection = document.getElementById('cart-buy-section');
    const resSection = document.getElementById('cart-reservations-section');

    if (tab === 'buy') {
        btnBuy.classList.add('active');
        btnRes.classList.remove('active');
        buySection.classList.remove('hidden');
        resSection.classList.add('hidden');
    } else {
        btnRes.classList.add('active');
        btnBuy.classList.remove('active');
        resSection.classList.remove('hidden');
        buySection.classList.add('hidden');
        updateReservationsUI();
    }
}

function clearCurrentCartTab() {
    if (activeCartSubtab === 'reservations') {
        reservedItems = [];
        updateReservationsUI();
        showToast("Lista de reservas limpa.");
    } else {
        clearCart();
    }
}

function toggleSimulateAllOpen() {
    simulateAllOpen = !simulateAllOpen;
    const btn = document.getElementById('btn-simulate-open');

    if (btn) {
        if (simulateAllOpen) {
            btn.classList.add('active');
            btn.innerHTML = `<i class="fas fa-clock"></i> Voltar ao Horário Real`;
            showToast("Tendas abertas! Agora você pode finalizar suas reservas.");
        } else {
            btn.classList.remove('active');
            btn.innerHTML = `<i class="fas fa-door-open"></i> Simular Abertura`;
            showToast("Horário real restaurado.");
        }
    }

    updateReservationsUI();
    renderHomeScreen();
    filterFairsList();
}

function updateReservationsUI() {
    const container = document.getElementById('reservations-items-container');
    const emptyMsg = document.getElementById('empty-reservations-msg');
    const pill = document.getElementById('reservations-count-pill');

    if (pill) {
        pill.textContent = reservedItems.length;
    }

    if (!container || !emptyMsg) return;

    if (reservedItems.length === 0) {
        container.innerHTML = '';
        emptyMsg.classList.remove('hidden');
        return;
    }

    emptyMsg.classList.add('hidden');

    container.innerHTML = reservedItems.map((item, index) => {
        const status = checkStallOpenStatus(item.stallName, item.fairName);

        return `
            <div class="reservation-card ${status.isOpen ? 'is-ready' : ''}">
                <div class="reservation-card-top">
                    <div class="cart-item-icon-box">
                        ${renderProductMedia(item.name, item.icon)}
                    </div>

                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-stall"><i class="fas fa-store"></i> ${item.stallName}</span>
                        <span class="p-fair-tag" style="display:block;"><i class="fas fa-map-marker-alt"></i> ${item.fairName}</span>
                        <p>${item.amount}${item.unit} • R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>

                    <button class="action-btn delete-btn" onclick="removeFromReservations(${index})" title="Cancelar reserva">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <div class="reservation-card-footer">
                    ${status.isOpen
                        ? `<span class="res-status-badge open"><i class="fas fa-check-circle"></i> Tenda aberta! Disponível para compra</span>
                           <button type="button" class="btn-finalize-reservation" onclick="finalizeReservedItem(${index})">
                               <i class="fas fa-shopping-bag"></i> Finalizar Compra
                           </button>`
                        : `<span class="res-status-badge closed"><i class="fas fa-clock"></i> Aguardando abertura (${status.nextInfo})</span>`
                    }
                </div>
            </div>
        `;
    }).join('');
}

function removeFromReservations(index) {
    reservedItems.splice(index, 1);
    updateReservationsUI();
    showToast("Reserva cancelada.");
}

function finalizeReservedItem(index) {
    const item = reservedItems[index];
    if (!item) return;

    const status = checkStallOpenStatus(item.stallName, item.fairName);
    if (!status.isOpen) {
        showToast(`Esta tenda ainda está fechada (${status.nextInfo}).`);
        return;
    }

    // Move o item reservado para o carrinho ativo e leva o usuário para o checkout
    reservedItems.splice(index, 1);
    cart.push({ ...item });

    updateReservationsUI();
    updateCartUI();
    switchCartSubtab('buy');
    showToast(`"${item.name}" movido para o carrinho!`);
}

/* --- ALTERNAR ENTRE ENTREGA E RETIRADA NO CARRINHO --- */
function setDeliveryMethod(method) {
    deliveryMethod = method;

    const btnDelivery = document.getElementById('btn-mode-delivery');
    const btnPickup = document.getElementById('btn-mode-pickup');
    const pickupBox = document.getElementById('pickup-time-box');

    if (method === 'delivery') {
        btnDelivery.classList.add('active');
        btnPickup.classList.remove('active');
        pickupBox.classList.add('hidden');
    } else {
        btnPickup.classList.add('active');
        btnDelivery.classList.remove('active');
        pickupBox.classList.remove('hidden');
        updatePickupTimeBounds();
    }

    updateCartUI();
}

function calculateCartTotals() {
    let subtotal = 0;
    const uniqueFairs = new Set();

    cart.forEach(item => {
        subtotal += item.price;
        uniqueFairs.add(item.fairName);
    });

    let totalFreight = 0;
    if (deliveryMethod === 'delivery') {
        uniqueFairs.forEach(fairName => {
            const fairData = fairsDatabase[fairName] || { distanceKm: 2.0, freightCost: 6.00 };
            totalFreight += fairData.freightCost;
        });
    }

    return {
        subtotal,
        totalFreight,
        total: subtotal + totalFreight,
        uniqueFairs
    };
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const summary = document.getElementById('cart-summary');
    const freightDetailsContainer = document.getElementById('freight-details-container');
    const pill = document.getElementById('cart-count-pill');

    if (pill) {
        pill.textContent = cart.length;
    }

    if (cart.length === 0) {
        container.innerHTML = '';
        emptyMsg.classList.remove('hidden');
        summary.classList.add('hidden');
        return;
    }

    emptyMsg.classList.add('hidden');
    summary.classList.remove('hidden');

    if (deliveryMethod === 'pickup') {
        updatePickupTimeBounds();
    }

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-icon-box">
                ${renderProductMedia(item.name, item.icon)}
            </div>

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-stall"><i class="fas fa-store"></i> ${item.stallName}</span>
                <p>${item.amount}${item.unit} • R$ ${item.price.toFixed(2).replace('.', ',')}</p>
            </div>

            <button class="action-btn delete-btn" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const { subtotal, totalFreight, total, uniqueFairs } = calculateCartTotals();

    if (deliveryMethod === 'delivery') {
        let freightBreakdownHTML = '';
        uniqueFairs.forEach(fairName => {
            const fairData = fairsDatabase[fairName] || { distanceKm: 2.0, freightCost: 6.00 };
            freightBreakdownHTML += `
                <div class="freight-item">
                    <span><i class="fas fa-map-marker-alt"></i> ${fairName} (${fairData.distanceKm} km)</span>
                    <span>R$ ${fairData.freightCost.toFixed(2).replace('.', ',')}</span>
                </div>
            `;
        });
        freightDetailsContainer.innerHTML = freightBreakdownHTML;
        document.getElementById('freight-total-val').textContent = `R$ ${totalFreight.toFixed(2).replace('.', ',')}`;
    } else {
        freightDetailsContainer.innerHTML = `
            <div class="freight-item">
                <span><i class="fas fa-store"></i> Retirada presencial na feira</span>
                <span style="color: #2e7d32; font-weight: 600;">Grátis</span>
            </div>
        `;
        document.getElementById('freight-total-val').textContent = 'R$ 0,00';
    }

    document.getElementById('subtotal-val').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('total-val').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    showToast("Item removido do carrinho.");
}

function clearCart() {
    cart = [];
    updateCartUI();
    showToast("Carrinho limpo com sucesso.");
}

/* --- AVANÇAR DO CARRINHO --- */
function proceedFromCart() {
    if (cart.length === 0) return;

    if (deliveryMethod === 'pickup') {
        const timeInput = document.getElementById('pickup-time-input');
        pickupTime = timeInput ? timeInput.value : '';

        if (!pickupTime) {
            showToast("Por favor, informe o horário escolhido para retirada.");
            if (timeInput) timeInput.focus();
            return;
        }

        const { openTime, closeTime } = getAllowedPickupWindow();
        if (pickupTime < openTime || pickupTime > closeTime) {
            showToast(`Retirada permitida apenas entre ${openTime} e ${closeTime}.`);
            if (timeInput) timeInput.focus();
            return;
        }

        goToPaymentScreen();
    } else {
        openAddressScreen();
    }
}

/* --- TELA DE ENDEREÇOS DE ENTREGA --- */
function openAddressScreen() {
    renderSavedAddresses();
    document.getElementById('new-address-form').classList.add('hidden');
    document.getElementById('btn-show-new-address').classList.remove('hidden');

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('address-screen').classList.add('active');
}

function renderSavedAddresses() {
    const listEl = document.getElementById('saved-addresses-list');
    if (!listEl) return;

    listEl.innerHTML = savedAddresses.map(addr => {
        const isSelected = addr.id === selectedAddressId;
        return `
            <div class="address-option-card ${isSelected ? 'selected' : ''}" onclick="selectDeliveryAddress(${addr.id})">
                <div class="address-radio-circle">
                    <div class="address-radio-dot"></div>
                </div>
                <div class="address-option-details">
                    <strong><i class="fas fa-map-marker-alt" style="color: #2e7d32;"></i> ${addr.label}</strong>
                    <p>${addr.street}</p>
                    ${addr.complement ? `<small>${addr.complement}</small>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function selectDeliveryAddress(id) {
    selectedAddressId = id;
    renderSavedAddresses();
}

function toggleNewAddressForm() {
    const form = document.getElementById('new-address-form');
    const btn = document.getElementById('btn-show-new-address');

    if (form.classList.contains('hidden')) {
        form.classList.remove('hidden');
        btn.classList.add('hidden');
    } else {
        form.classList.add('hidden');
        btn.classList.remove('hidden');
    }
}

function saveNewAddress(event) {
    event.preventDefault();
    const label = document.getElementById('new-addr-label').value.trim();
    const street = document.getElementById('new-addr-street').value.trim();
    const complement = document.getElementById('new-addr-comp').value.trim();

    if (!label || !street) return;

    const newId = Date.now();
    savedAddresses.push({
        id: newId,
        label,
        street,
        complement
    });

    selectedAddressId = newId;

    document.getElementById('new-addr-label').value = '';
    document.getElementById('new-addr-street').value = '';
    document.getElementById('new-addr-comp').value = '';

    toggleNewAddressForm();
    renderSavedAddresses();
    showToast("Novo endereço adicionado!");
}

/* --- FLUXO DE CHECKOUT E SELEÇÃO DE PAGAMENTO --- */
function goToPaymentScreen() {
    const { total } = calculateCartTotals();
    document.getElementById('checkout-total-val').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    const summaryBox = document.getElementById('checkout-fulfillment-summary');
    if (deliveryMethod === 'delivery') {
        const chosenAddr = savedAddresses.find(a => a.id === selectedAddressId) || savedAddresses[0];
        summaryBox.innerHTML = `
            <i class="fas fa-truck"></i>
            <div>
                <strong>Entrega em: ${chosenAddr.label}</strong>
                <span>${chosenAddr.street}${chosenAddr.complement ? ` (${chosenAddr.complement})` : ''}</span>
            </div>
        `;
    } else {
        summaryBox.innerHTML = `
            <i class="fas fa-walking"></i>
            <div>
                <strong>Retirada na Feira</strong>
                <span>Horário agendado: <strong>${pickupTime}</strong></span>
            </div>
        `;
    }

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('payment-screen').classList.add('active');
}

function backToCart() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('cart-screen').classList.add('active');
}

function backFromPayment() {
    if (deliveryMethod === 'delivery') {
        openAddressScreen();
    } else {
        backToCart();
    }
}

function confirmPaymentAndOrder() {
    const { total } = calculateCartTotals();
    const orderId = `#${Math.floor(1000 + Math.random() * 9000)}`;

    let fulfillmentInfo = '';
    if (deliveryMethod === 'delivery') {
        const chosenAddr = savedAddresses.find(a => a.id === selectedAddressId) || savedAddresses[0];
        fulfillmentInfo = `Entrega: ${chosenAddr.street}`;
    } else {
        fulfillmentInfo = `Retirada na feira às ${pickupTime}`;
    }

    const newOrder = {
        id: orderId,
        date: 'Hoje às ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        total: total,
        fulfillmentInfo: fulfillmentInfo,
        items: [...cart]
    };

    activeOrders.unshift(newOrder);

    notificationsList.unshift({
        id: Date.now(),
        title: `Pedido ${orderId} Realizado!`,
        time: 'Agora',
        desc: `${fulfillmentInfo}. Seu pedido já está com os feirantes.`,
        icon: 'fa-shopping-basket',
        color: '#2e7d32'
    });

    unreadNotificationsCount += 1;

    cart = [];
    updateCartUI();
    renderNotificationsUI();

    document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
    document.querySelector('.bottom-nav [data-target="orders-screen"]').classList.add('active');

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('orders-screen').classList.add('active');

    renderOrdersUI();
    showToast("Pedido realizado com sucesso!");
}

function switchOrderTab(tab) {
    const activeBtn = document.querySelectorAll('.order-tab-btn')[0];
    const historyBtn = document.querySelectorAll('.order-tab-btn')[1];
    const activeContainer = document.getElementById('active-orders-container');
    const historyContainer = document.getElementById('history-orders-container');

    if (tab === 'active') {
        activeBtn.classList.add('active');
        historyBtn.classList.remove('active');
        activeContainer.classList.remove('hidden');
        historyContainer.classList.add('hidden');
    } else {
        historyBtn.classList.add('active');
        activeBtn.classList.remove('active');
        historyContainer.classList.remove('hidden');
        activeContainer.classList.add('hidden');
    }
}

function renderOrdersUI() {
    const activeContainer = document.getElementById('active-orders-container');
    const historyContainer = document.getElementById('history-orders-container');

    if (activeOrders.length === 0) {
        activeContainer.innerHTML = `<div class="empty-list"><i class="fas fa-box-open"></i><p>Nenhum pedido em andamento.</p></div>`;
    } else {
        activeContainer.innerHTML = activeOrders.map(order => `
            <div class="order-card">
                <div class="order-card-header">
                    <div>
                        <span class="order-id">${order.id}</span>
                        <div class="order-date">${order.date}</div>
                    </div>
                    <span class="order-status-badge badge-prep"><i class="fas fa-spinner fa-spin"></i> Em Preparação</span>
                </div>

                ${order.fulfillmentInfo ? `<div class="order-fulfillment-tag"><i class="fas fa-info-circle"></i> ${order.fulfillmentInfo}</div>` : ''}

                <div class="order-items-preview">
                    ${order.items.map(i => `• ${i.amount}${i.unit} ${i.name} (${i.stallName})`).join('<br>')}
                </div>

                <div class="order-card-footer">
                    <span>Total</span>
                    <span class="order-total-price">R$ ${order.total.toFixed(2).replace('.', ',')}</span>
                </div>
            </div>
        `).join('');
    }

    if (historyOrders.length === 0) {
        historyContainer.innerHTML = `<div class="empty-list"><i class="fas fa-history"></i><p>Nenhum histórico disponível.</p></div>`;
    } else {
        historyContainer.innerHTML = historyOrders.map((order, idx) => `
            <div class="order-card">
                <div class="order-card-header">
                    <div>
                        <span class="order-id">${order.id}</span>
                        <div class="order-date">${order.date}</div>
                    </div>
                    <span class="order-status-badge badge-done"><i class="fas fa-check-circle"></i> Entregue</span>
                </div>

                ${order.fulfillmentInfo ? `<div class="order-fulfillment-tag"><i class="fas fa-info-circle"></i> ${order.fulfillmentInfo}</div>` : ''}

                <div class="order-items-preview">
                    ${order.items.map(i => `• ${i.amount}${i.unit} ${i.name} (${i.stallName})`).join('<br>')}
                </div>

                <div class="order-card-footer">
                    <span class="order-total-price">R$ ${order.total.toFixed(2).replace('.', ',')}</span>
                    <button class="btn-reorder" onclick="reorderItems(${idx})">
                        <i class="fas fa-redo"></i> Pedir Novamente
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function reorderItems(index) {
    const historyOrder = historyOrders[index];
    if (historyOrder) {
        historyOrder.items.forEach(item => cart.push({ ...item }));
        updateCartUI();
        showToast("Itens adicionados ao seu carrinho!");

        document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
        document.querySelector('.bottom-nav [data-target="cart-screen"]').classList.add('active');

        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('cart-screen').classList.add('active');
    }
}