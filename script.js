console.log("JavaScript funcionando!");

// ========== DADOS DOS PRODUTOS ==========
const products = [
    {
        id: 1,
        name: 'Croissant Clássico',
        category: 'pastries',
        price: 8.50,
        description: 'Croissant folhado e macio, feito com manteiga premium',
        image: '<img src="img/croissant.png" alt="Croissant Clássico">',
    },
    {
        id: 2,
        name: 'Pão Francês',
        category: 'breads',
        price: 1.20,
        description: 'Pão crocante por fora, macio por dentro',
        image: '<img src="img/pao_frances.jfif" alt="Pão Francês">',
    },
    {
        id: 3,
        name: 'Bolo de Chocolate',
        category: 'cakes',
        price: 45.00,
        description: 'Bolo de chocolate belga com cobertura de ganache',
        image: '<img src="img/bolo.jfif" alt="Bolo de Chocolate">',
    },
    {
        id: 4,
        name: 'Torta de Morango',
        category: 'cakes',
        price: 55.00,
        description: 'Torta fresca com morangos silvestres e chantilly',
        image: '<img src="img/torta_morango.jfif" alt="Torta de Morango">',
    },
    {
        id: 5,
        name: 'Brioches',
        category: 'pastries',
        price: 6.00,
        description: 'Brioches macios e doces, perfeitos para café da manhã',
        image: '<img src="img/brioche.jfif" alt="Brioche">',
    },
    {
        id: 6,
        name: 'Pão de Queijo',
        category: 'breads',
        price: 4.50,
        description: 'Pão de queijo crocante e saboroso',
        image: '<img src="img/pao_queijo.jfif" alt="Pão de Queijo">',
    },
    {
        id: 7,
        name: 'Cupcakes Variados',
        category: 'pastries',
        price: 5.00,
        description: 'Cupcakes decorados com coberturas variadas',
        image: '<img src="img/cupcake.jfif" alt="Cupcakes Variados">',
    },
    {
        id: 8,
        name: 'Bolo Red Velvet',
        category: 'cakes',
        price: 50.00,
        description: 'Clássico bolo red velvet com cream cheese',
        image: '<img src="img/red_velvet.jfif" alt="Bolo Red Velvet">',
    },
];

const categories = [
    { id: 'all', name: 'Todos', icon: '🍞' },
    { id: 'breads', name: 'Pães', icon: '🥖' },
    { id: 'pastries', name: 'Doces', icon: '🥐' },
    { id: 'cakes', name: 'Bolos', icon: '🎂' },
];

// ========== VARIÁVEIS GLOBAIS ==========
let selectedCategory = 'all';

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', function () {
    renderCategories();
    renderProducts();
    setupScrollListener();
    setupMobileMenu();
});

// ========== RENDERIZAR CATEGORIAS ==========
function renderCategories() {
    const container = document.getElementById('categoryFilters');
    container.innerHTML = categories.map(cat => `
                <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" onclick="filterProducts('${cat.id}')">
                    <span class="icon">${cat.icon}</span>
                    ${cat.name}
                </button>
            `).join('');
}

// ========== FILTRAR PRODUTOS ==========
function filterProducts(categoryId) {
    selectedCategory = categoryId;

    // Atualizar botões ativos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.filter-btn').classList.add('active');

    renderProducts();
}

// ========== RENDERIZAR PRODUTOS ==========
function renderProducts() {
    const container = document.getElementById('productsGrid');
    const filtered = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category === selectedCategory);

    container.innerHTML = filtered.map((product, index) => `
                <div class="product-card" style="animation-delay: ${index * 0.1}s">
                    <div class="product-image">
                        <div class="image-placeholder-product">${product.image}</div>
                        <div class="product-overlay">
                            <button class="add-to-cart">Adicionar ao Carrinho</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-footer">
                            <span class="price">R$ ${product.price.toFixed(2)}</span>
                            <button class="btn-details">Detalhes →</button>
                        </div>
                    </div>
                </div>
            `).join('');
}

// ========== SCROLL LISTENER ==========
function setupScrollListener() {
    const header = document.getElementById('header');
    const hero = document.querySelector('.hero');
    const productsSection = document.querySelector('.products-section');
    const novidadesSection = document.querySelector('.novidades-container');
    const aboutSection = document.querySelector('.about-section');
    const contactSection = document.querySelector('.contact-section');

    window.addEventListener('scroll', function () {
        // Header scroll effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Seções visibility
        checkElementVisibility(productsSection, 'products-section');
        checkElementVisibility(novidadesSection, 'novidades-container');
        checkElementVisibility(aboutSection, 'about-section');
        checkElementVisibility(contactSection, 'contact-section');
    });
}

// ========== VERIFICAR VISIBILIDADE ==========
function checkElementVisibility(element, className) {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
        element.classList.add('visible');
    }
}

// ========== MOBILE MENU ==========
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', function () {
        navMenu.classList.toggle('open');
    });

    // Fechar menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            navMenu.classList.remove('open');
        });
    });
}

// ========== FORM SUBMIT ==========
function handleFormSubmit(event) {
    event.preventDefault();
    alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
    event.target.reset();
}



// ========== NOVIDADES: SETAS FUNCIONANDO + PASSANDO SOZINHO ==========
let slideIndex = 0;
showSlide(slideIndex);

function showSlide(n) {
    const slides = document.querySelectorAll(".slide");

    slides.forEach(slide => slide.style.display = "none");
    slides[n].style.display = "flex";
}

function nextSlide() {
    const slides = document.querySelectorAll(".slide");
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    const slides = document.querySelectorAll(".slide");
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

/* Slide passa sozinho */
setInterval(() => {
    nextSlide();
}, 7000);