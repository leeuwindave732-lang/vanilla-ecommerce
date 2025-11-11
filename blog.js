// DOM Elements
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');
const blogSearchInput = document.getElementById('blog-search');
const blogSearchBtn = document.getElementById('blog-search-btn');

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    hamburger.addEventListener('click', toggleMobileMenu);
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);

    // Blog-specific event listeners
    if (blogSearchInput && blogSearchBtn) {
        blogSearchInput.addEventListener('input', handleBlogSearch);
        blogSearchBtn.addEventListener('click', handleBlogSearch);
    }

    // Category filter buttons
    document.querySelectorAll('.category-filter').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            filterPostsByCategory(category);

            // Update active state
            document.querySelectorAll('.category-filter').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });

    // Image click handlers for toggling content
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('blog-post-image')) {
            const card = e.target.closest('.blog-post-card');
            const content = card.querySelector('.blog-post-content');
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        }
    });

    // Tag click handlers
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('tag')) {
            const tag = e.target.textContent;
            filterPostsByTag(tag);
        }
    });

    // Remove featured category filter and API fetch button event listeners as they're no longer needed
}

// Mobile Menu
function toggleMobileMenu() {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Search Functionality (redirect to main page)
function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `index.html?search=${encodeURIComponent(query)}`;
    }
}

// Filter posts by category
function filterPostsByCategory(category) {
    const allPosts = document.querySelectorAll('.blog-post-card');
    if (category === 'all') {
        allPosts.forEach(post => post.style.display = 'block');
    } else {
        allPosts.forEach(post => {
            const postCategory = post.dataset.category.toLowerCase().trim().replace(/\s+/g, ' ');
            const normalizedCategory = category.toLowerCase().trim().replace(/\s+/g, ' ');
            post.style.display = postCategory === normalizedCategory ? 'block' : 'none';
        });
    }
}

// Filter posts by tag
function filterPostsByTag(tag) {
    const allPosts = document.querySelectorAll('.blog-post-card');
    allPosts.forEach(post => {
        const title = post.querySelector('.blog-post-title').textContent.toLowerCase();
        const content = post.querySelector('.blog-post-content').textContent.toLowerCase();
        const normalizedTag = tag.toLowerCase().trim();
        post.style.display = (title.includes(normalizedTag) || content.includes(normalizedTag)) ? 'block' : 'none';
    });
}

// Blog Search Functionality
function handleBlogSearch() {
    const query = blogSearchInput.value.trim().toLowerCase();
    const allPosts = document.querySelectorAll('.blog-post-card');

    if (!query) {
        allPosts.forEach(post => post.style.display = 'block');
        return;
    }

    allPosts.forEach(post => {
        const title = post.querySelector('.blog-post-title').textContent.toLowerCase();
        const content = post.querySelector('.blog-post-content').textContent.toLowerCase();
        const excerpt = post.querySelector('.blog-post-excerpt p').textContent.toLowerCase();
        const author = post.querySelector('.blog-author').textContent.toLowerCase();
        const tags = Array.from(post.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());

        const matches = title.includes(query) ||
                        content.includes(query) ||
                        excerpt.includes(query) ||
                        author.includes(query) ||
                        tags.some(tag => tag.includes(query));

        post.style.display = matches ? 'block' : 'none';
    });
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
