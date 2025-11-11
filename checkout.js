// DOM Elements
const checkoutForm = document.getElementById('checkout-form');
const orderItemsContainer = document.getElementById('order-items');
const orderTotalContainer = document.getElementById('order-total');
const placeOrderBtn = document.getElementById('place-order-btn');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderOrderSummary();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    checkoutForm.addEventListener('submit', handleOrderSubmission);
    cartBtn.addEventListener('click', () => {
        window.location.href = 'cart.html';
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

// Render Order Summary
function renderOrderSummary() {
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p>Your cart is empty. <a href="index.html">Go back to shopping</a></p>';
        orderTotalContainer.innerHTML = '';
        placeOrderBtn.disabled = true;
        return;
    }

    const orderItems = cart.map(item => `
        <div class="order-item">
            <div class="order-item-image">
                <img src="https://picsum.photos/100/100?random=${item.id}" alt="${item.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/100x100?text=Product+${item.id}'">
            </div>
            <div class="order-item-details">
                <h5 class="order-item-title">${item.title}</h5>
                <p class="order-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                ${item.size ? `<p class="order-item-size">Size: ${item.size}</p>` : ''}
                ${item.color ? `<p class="order-item-color">Color: ${item.color}</p>` : ''}
            </div>
            <div class="order-item-total">
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        </div>
    `).join('');

    orderItemsContainer.innerHTML = orderItems;

    // Calculate and display total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    orderTotalContainer.innerHTML = `
        <div class="order-total-summary">
            <p><strong>Subtotal: $${total.toFixed(2)}</strong></p>
            <p>Shipping: Free</p>
            <p><strong>Total: $${total.toFixed(2)}</strong></p>
        </div>
    `;
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Handle Order Submission
function handleOrderSubmission(e) {
    e.preventDefault();

    // Basic validation (HTML5 validation handles most, but we can add more)
    const formData = new FormData(checkoutForm);
    const data = Object.fromEntries(formData);

    // Simple validation
    if (!data.firstName || !data.lastName || !data.email || !data.address || !data.city || !data.zip || !data.country) {
        alert('Please fill in all required shipping fields.');
        return;
    }

    if (!data.cardNumber || !data.expiry || !data.cvv || !data.cardName) {
        alert('Please fill in all required payment fields.');
        return;
    }

    // Mock payment processing
    placeOrderBtn.textContent = 'Processing...';
    placeOrderBtn.disabled = true;

    // Simulate processing delay
    setTimeout(() => {
        // Clear cart
        localStorage.removeItem('cart');
        cart = [];

        // Show success message
        alert('Order placed successfully! Thank you for shopping with Novachronos.');

        // Redirect to home
        window.location.href = 'index.html';
    }, 2000);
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
