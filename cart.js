// DOM Elements
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalContainer = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const continueShoppingBtn = document.getElementById('continue-shopping');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// Log Element
const logElement = document.createElement('div');
logElement.className = 'log';
document.body.appendChild(logElement);

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCart();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    checkoutBtn.addEventListener('click', handleCheckout);
    continueShoppingBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    cartBtn.addEventListener('click', () => {
        // Already on cart page, maybe scroll to top or something
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    hamburger.addEventListener('click', toggleMobileMenu);
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);
}

// Mobile Menu
function toggleMobileMenu() {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Render Cart
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="index.html">Start shopping</a> to add some items!</p>';
        cartTotalContainer.innerHTML = '';
        return;
    }

    const cartItems = cart.map(item => `
        <div class="cart-item" data-id="${item.cartKey}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/100x100?text=Product+${item.id}'">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                ${item.size ? `<p class="cart-item-size">Size: ${item.size}</p>` : ''}
                ${item.color ? `<p class="cart-item-color">Color: ${item.color}</p>` : ''}
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.cartKey}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.cartKey}">+</button>
                </div>
            </div>
            <div class="cart-item-total">
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
                <button class="remove-btn" data-id="${item.cartKey}">Remove</button>
            </div>
        </div>
    `).join('');

    cartItemsContainer.innerHTML = cartItems;

    // Calculate and display total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalContainer.innerHTML = `
        <div class="total-summary">
            <p><strong>Total: $${total.toFixed(2)}</strong></p>
        </div>
    `;

    // Add event listeners to quantity buttons and remove buttons
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', handleRemoveItem);
    });
}

// Handle Quantity Change
function handleQuantityChange(e) {
    const cartKey = e.target.dataset.id;
    const item = cart.find(item => item.cartKey == cartKey);
    if (e.target.classList.contains('increase')) {
        item.quantity += 1;
    } else if (e.target.classList.contains('decrease') && item.quantity > 1) {
        item.quantity -= 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    logElement.textContent = `Updated quantity of ${item.title} to ${item.quantity}`;
}

// Handle Remove Item
function handleRemoveItem(e) {
    const cartKey = e.target.dataset.id;
    const itemIndex = cart.findIndex(item => item.cartKey == cartKey);
    if (itemIndex > -1) {
        const removedItem = cart.splice(itemIndex, 1)[0];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        logElement.textContent = `Removed ${removedItem.title} from cart`;
    }
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Handle Checkout
function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some items before checking out.');
        return;
    }
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}

// Search Functionality (redirect to main page)
function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `index.html?search=${encodeURIComponent(query)}`;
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
