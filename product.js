// DOM Elements
const productDetailContent = document.getElementById('product-detail-content');
const similarProductsGrid = document.getElementById('similar-products-grid');
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// State
let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupEventListeners();
    loadProduct();
    updateBreadcrumb();
});

// Event Listeners
function setupEventListeners() {
    hamburger.addEventListener('click', toggleMobileMenu);
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);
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
        title: "Wireless Charging Pad",
        price: 24.99,
        description: "Fast wireless charging pad compatible with all Qi-enabled devices",
        category: "electronics",
        tags: ["charging", "wireless", "qi", "accessory"],
        image: "https://picsum.photos/300/300?random=9",
        rating: 4.1,
        reviews: 203
    },
    {
        id: 10,
        title: "Denim Jeans",
        price: 59.99,
        description: "Classic fit denim jeans made from sustainable materials",
        category: "clothing",
        tags: ["denim", "jeans", "sustainable", "classic"],
        image: "https://picsum.photos/300/300?random=10",
        rating: 4.3,
        reviews: 189
    }
];

// Save products to localStorage if not already there
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(mockProducts));
}

// Load Product
async function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId) {
        productDetailContent.innerHTML = '<p>Product not found.</p>';
        return;
    }

    try {
        console.log('Fetching product from API...');
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error(`API response not ok: ${response.status}`);
        }
        currentProduct = await response.json();
        console.log(currentProduct);
        if (!currentProduct) {
            throw new Error('API returned no product');
        }
    } catch (error) {
        console.error('Error fetching product from API, using mock data:', error);
        currentProduct = mockProducts.find(p => p.id === productId);
        console.log('Using mock data for product:', currentProduct);
        if (!currentProduct) {
            productDetailContent.innerHTML = '<p>Product not found.</p>';
            return;
        }
    }

    // Fetch similar products from the same category
    try {
        console.log('Fetching similar products from category...');
        const categoryResponse = await fetch(`https://fakestoreapi.com/products/category/${currentProduct.category}`);
        if (categoryResponse.ok) {
            products = await categoryResponse.json();
            console.log('Similar products fetched:', products.length);
        } else {
            throw new Error('Failed to fetch category products');
        }
    } catch (error) {
        console.error('Error fetching similar products, using mock data:', error);
        products = mockProducts.filter(p => p.category === currentProduct.category);
        console.log('Using mock data for similar products:', products.length);
    }

    renderProductDetail();
    renderSimilarProducts();
}

// Render Product Detail
function renderProductDetail() {
    const sizes = ['S', 'M', 'L', 'XL'];
    const colors = ['Red', 'Blue', 'Green', 'Black'];

    // Display tags if available
    const tagsHTML = currentProduct.tags ? `<div class="product-tags">${currentProduct.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : '';

    // Display rating if available
    const ratingHTML = currentProduct.rating ? `
        <div class="product-rating">
            <div class="stars">${'★'.repeat(Math.floor(currentProduct.rating))}${'☆'.repeat(5 - Math.floor(currentProduct.rating))}</div>
            <span class="rating-text">${currentProduct.rating} (${currentProduct.reviews || 0} reviews)</span>
        </div>
    ` : '';

    productDetailContent.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-image-section">
                <img src="${currentProduct.image}" alt="${currentProduct.title}" class="product-detail-image" onerror="this.src='https://via.placeholder.com/400x400?text=Product+${currentProduct.id}'">
            </div>
            <div class="product-info-section">
                <h2 class="product-detail-title">${currentProduct.title}</h2>
                ${ratingHTML}
                <p class="product-detail-price">$${currentProduct.price.toFixed(2)}</p>
                <p class="product-detail-description">${currentProduct.description}</p>
                ${tagsHTML}
                <div class="product-options">
                    <div class="option-group">
                        <label for="size-select">Size:</label>
                        <select id="size-select" class="option-select">
                            <option value="">Select Size</option>
                            ${sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                        </select>
                    </div>
                    <div class="option-group">
                        <label for="color-select">Color:</label>
                        <select id="color-select" class="option-select">
                            <option value="">Select Color</option>
                            ${colors.map(color => `<option value="${color}">${color}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <button class="btn-primary add-to-cart-detail" data-id="${currentProduct.id}">Add to Cart</button>
            </div>
        </div>
    `;

    // Add event listener to "Add to Cart" button
    document.querySelector('.add-to-cart-detail').addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.id);
        const size = document.getElementById('size-select').value;
        const color = document.getElementById('color-select').value;
        if (!size || !color) {
            alert('Please select both size and color.');
            return;
        }
        addToCart(productId, size, color);
    });
}

// Render Similar Products
function renderSimilarProducts() {
    const similarProducts = products.filter(p => p.category === currentProduct.category && p.id !== currentProduct.id).slice(0, 4);
    const productCards = similarProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <a href="product.html?id=${product.id}" class="product-link">
                    <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Product+${product.id}'">
                </a>
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.title}</h4>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn-secondary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
    similarProductsGrid.innerHTML = productCards;

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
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

// Update Breadcrumb
function updateBreadcrumb() {
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct && currentProduct) {
        breadcrumbProduct.textContent = currentProduct.title;
    }
}

// Search Functionality
function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (query) {
        window.location.href = `categories.html?search=${encodeURIComponent(query)}`;
    }
}

// Product management functions (for admin functionality)
function updateProduct(productId, updatedProduct) {
    const index = mockProducts.findIndex(p => p.id === productId);
    if (index !== -1) {
        mockProducts[index] = { ...mockProducts[index], ...updatedProduct };
        localStorage.setItem('products', JSON.stringify(mockProducts));
        // Re-render if on product page
        if (currentProduct && currentProduct.id === productId) {
            currentProduct = mockProducts[index];
            renderProductDetail();
        }
    }
}

function deleteProduct(productId) {
    mockProducts = mockProducts.filter(p => p.id !== productId);
    localStorage.setItem('products', JSON.stringify(mockProducts));
    // Redirect if current product was deleted
    if (currentProduct && currentProduct.id === productId) {
        window.location.href = 'categories.html';
    }
}

function addProduct(newProduct) {
    const product = {
        id: Math.max(...mockProducts.map(p => p.id)) + 1,
        ...newProduct,
        tags: newProduct.tags || [],
        rating: newProduct.rating || 0,
        reviews: newProduct.reviews || 0
    };
    mockProducts.push(product);
    localStorage.setItem('products', JSON.stringify(mockProducts));
}

// Filter products by category
function filterProductsByCategory(category) {
    if (category === 'all') {
        return mockProducts;
    }
    return mockProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

// Filter products by tag
function filterProductsByTag(tag) {
    return mockProducts.filter(p => p.tags && p.tags.includes(tag));
}

// Search products
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return mockProducts.filter(p =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
    );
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
