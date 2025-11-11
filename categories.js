// DOM Elements
const productsGrid = document.getElementById('products-grid');
const categoryButtons = document.querySelector('.category-buttons');
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// State
let products = [];
let filteredProducts = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentPage = 1;
let itemsPerPage = 12;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    fetchProducts();
    setupEventListeners();
    handleUrlParams();
});

// Sort Functionality
function sortProducts(products, sortBy) {
    const sortedProducts = [...products];
    switch (sortBy) {
        case 'price-low':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'name':
            return sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
        default:
            return sortedProducts;
    }
}

// Event Listeners
function setupEventListeners() {
    hamburger.addEventListener('click', toggleMobileMenu);
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);

    // Add sort event listener
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
}

// Mobile Menu
function toggleMobileMenu() {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Mock data as fallback - Now with tags and enhanced categories
let mockProducts = JSON.parse(localStorage.getItem('products')) || [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        price: 79.99,
        description: "High-quality wireless headphones with noise cancellation",
        category: "electronics",
        tags: ["audio", "wireless", "bluetooth", "headphones"],
        image: "https://picsum.photos/300/300?random=1",
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        title: "Smart Watch Series 5",
        price: 299.99,
        description: "Latest smartwatch with health monitoring features",
        category: "electronics",
        tags: ["wearable", "fitness", "smartwatch", "health"],
        image: "https://picsum.photos/300/300?random=2",
        rating: 4.7,
        reviews: 89
    },
    {
        id: 3,
        title: "Cotton T-Shirt",
        price: 19.99,
        description: "Comfortable cotton t-shirt in various colors",
        category: "clothing",
        tags: ["cotton", "casual", "t-shirt", "comfort"],
        image: "https://picsum.photos/300/300?random=3",
        rating: 4.2,
        reviews: 256
    },
    {
        id: 4,
        title: "Running Shoes",
        price: 129.99,
        description: "Professional running shoes with advanced cushioning",
        category: "shoes",
        tags: ["running", "sports", "cushioning", "athletic"],
        image: "https://picsum.photos/300/300?random=4",
        rating: 4.6,
        reviews: 167
    },
    {
        id: 5,
        title: "Coffee Maker",
        price: 89.99,
        description: "Automatic coffee maker with programmable timer",
        category: "home",
        tags: ["kitchen", "coffee", "automatic", "appliance"],
        image: "https://picsum.photos/300/300?random=5",
        rating: 4.3,
        reviews: 94
    },
    {
        id: 6,
        title: "Leather Wallet",
        price: 34.99,
        description: "Genuine leather wallet with multiple card slots",
        category: "accessories",
        tags: ["leather", "wallet", "genuine", "organizer"],
        image: "https://picsum.photos/300/300?random=6",
        rating: 4.4,
        reviews: 73
    },
    {
        id: 7,
        title: "Yoga Mat",
        price: 39.99,
        description: "Non-slip yoga mat perfect for all types of exercises",
        category: "sports",
        tags: ["yoga", "fitness", "non-slip", "exercise"],
        image: "https://picsum.photos/300/300?random=7",
        rating: 4.5,
        reviews: 142
    },
    {
        id: 8,
        title: "Digital Camera",
        price: 449.99,
        description: "High-resolution digital camera with 4K video recording",
        category: "electronics",
        tags: ["camera", "photography", "4k", "video"],
        image: "https://picsum.photos/300/300?random=8",
        rating: 4.8,
        reviews: 56
    },
    {
        id: 9,
        title: "AI Smart Assistant Hub",
        price: 199.99,
        description: "Voice-controlled smart home hub with AI capabilities",
        category: "gadgets",
        tags: ["ai", "smart", "voice", "home"],
        image: "https://picsum.photos/300/300?random=9",
        rating: 4.4,
        reviews: 203
    },
    {
        id: 10,
        title: "Quantum-Powered Laptop",
        price: 1499.99,
        description: "High-performance laptop with quantum computing features",
        category: "gadgets",
        tags: ["laptop", "quantum", "performance", "computing"],
        image: "https://picsum.photos/300/300?random=10",
        rating: 4.9,
        reviews: 67
    },
    {
        id: 11,
        title: "VR Reality Headset",
        price: 399.99,
        description: "Immersive virtual reality headset for gaming and experiences",
        category: "gadgets",
        tags: ["vr", "gaming", "immersive", "reality"],
        image: "https://picsum.photos/300/300?random=11",
        rating: 4.6,
        reviews: 134
    },
    {
        id: 12,
        title: "Smart Glass Display",
        price: 299.99,
        description: "Augmented reality smart glasses with display",
        category: "gadgets",
        tags: ["ar", "smart", "glasses", "display"],
        image: "https://picsum.photos/300/300?random=12",
        rating: 4.3,
        reviews: 89
    },
    {
        id: 13,
        title: "Neural Earbuds",
        price: 249.99,
        description: "AI-powered earbuds with neural interface",
        category: "gadgets",
        tags: ["ai", "earbuds", "neural", "interface"],
        image: "https://picsum.photos/300/300?random=13",
        rating: 4.5,
        reviews: 178
    },
    {
        id: 14,
        title: "DroneCam X Pro",
        price: 799.99,
        description: "Professional drone with 4K camera and AI stabilization",
        category: "gadgets",
        tags: ["drone", "camera", "4k", "ai"],
        image: "https://picsum.photos/300/300?random=14",
        rating: 4.7,
        reviews: 92
    }
];

// Save products to localStorage if not already there
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(mockProducts));
}

// Fetch Products
async function fetchProducts() {
    try {
        showLoadingSkeletons();
        console.log('Fetching from API...');
        const response = await fetch('https://fakestoreapi.com/products');
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error(`API response not ok: ${response.status}`);
        }
        products = await response.json();
        console.log('Products fetched from API:', products.length, products);
        if (!products || products.length === 0) {
            throw new Error('API returned empty products');
        }
    } catch (error) {
        console.error('Error fetching products from API, using mock data:', error);
        products = mockProducts;
        console.log('Using mock data:', products.length);
    }

    filteredProducts = [...products];
    renderCategories();
    renderProducts(filteredProducts);
}

// Loading Skeletons
function showLoadingSkeletons() {
    const skeletons = Array(8).fill().map(() => `
        <div class="product-card skeleton">
            <div class="skeleton-image"></div>
            <div class="skeleton-text">
                <div class="skeleton-title"></div>
                <div class="skeleton-price"></div>
                <div class="skeleton-button"></div>
            </div>
        </div>
    `).join('');
    productsGrid.innerHTML = skeletons;
}

// Render Categories
function renderCategories() {
    const categories = ['all', ...new Set(products.map(product => product.category))];
    const categoryBtns = categories.map(category => `
        <button class="category-btn ${category === 'all' ? 'active' : ''}" data-category="${category}">
            ${category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
        </button>
    `).join('');
    categoryButtons.innerHTML += categoryBtns;

    // Add event listeners to category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterProducts(category);
            setActiveCategory(e.target);
        });
    });
}

// Filter Products
function filterProducts(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    currentPage = 1; // Reset to first page when filtering
    renderProducts(filteredProducts);
}

function setActiveCategory(activeBtn) {
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

// Render Products
function renderProducts(productsToRender) {
    // Calculate pagination
    const totalPages = Math.ceil(productsToRender.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const productsToShow = productsToRender.slice(startIndex, endIndex);

    const productCards = productsToShow.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <a href="product.html?id=${product.id}" class="product-link">
                    <img src="${product.image || `https://picsum.photos/300/300?random=${product.id}`}" alt="${product.title}" class="product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Product+${product.id}'">
                </a>
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.title}</h4>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn-secondary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Add pagination controls
    let paginationHTML = '';
    if (totalPages > 1) {
        paginationHTML = `
            <div class="pagination">
                <button class="pagination-btn prev-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>
                <span class="pagination-info">Page ${currentPage} of ${totalPages}</span>
                <button class="pagination-btn next-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>
            </div>
        `;
    }

    productsGrid.innerHTML = productCards + paginationHTML;

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
}

// Change Page Function
function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderProducts(filteredProducts);
    }
}

// Cart Functionality
function addToCart(productId, size = null, color = null) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const cartKey = size && color ? `${productId}-${size}-${color}` : productId;
        const existingItem = cart.find(item => item.cartKey === cartKey);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, size, color, cartKey });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showAddToCartFeedback();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showAddToCartFeedback() {
    // Simple feedback - could be enhanced with toast notifications
    const feedback = document.createElement('div');
    feedback.textContent = 'Added to cart!';
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--highlight);
        color: white;
        padding: 10px 20px;
        border-radius: 4px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(feedback);
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Search Functionality
function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    let productsToRender;
    if (query === '') {
        // Show all products if no search query
        productsToRender = [...filteredProducts];
    } else {
        // Filter products by title, description, or tags
        productsToRender = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            (product.tags && product.tags.some(tag => tag.toLowerCase().includes(query)))
        );
    }
    currentPage = 1; // Reset to first page when searching
    renderProducts(productsToRender);
}

// Handle Sort
function handleSort() {
    const sortBy = document.getElementById('sort-select').value;
    const sortedProducts = sortProducts(filteredProducts, sortBy);
    currentPage = 1; // Reset to first page when sorting
    renderProducts(sortedProducts);
}

// Handle URL Parameters
function handleUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    if (category && category !== 'all') {
        filterProducts(category);
        const categoryBtn = document.querySelector(`[data-category="${category}"]`);
        if (categoryBtn) {
            setActiveCategory(categoryBtn);
        }
    }

    if (search) {
        searchInput.value = search;
        handleSearch();
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-list a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
        // Close mobile menu if open
        navList.classList.remove('active');
        hamburger.classList.remove('active');
    });
});
