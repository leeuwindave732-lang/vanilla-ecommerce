// DOM Elements
const productsGrid = document.getElementById('products-grid');
const categoryButtons = document.querySelector('.category-buttons');
const cartCount = document.querySelector('.cart-count');
const shopNowBtn = document.getElementById('shop-now');
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

// Log Element
const logElement = document.createElement('div');
logElement.className = 'log';
document.body.appendChild(logElement);

// State
let products = [];
let filteredProducts = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentPage = 1;
let itemsPerPage = 8;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    updateCartCount();
    await fetchProducts();
    setupEventListeners();
    handleUrlParams();
    await loadDynamicImages();
    // initializeAuth(); // Removed login functionality
});

// Event Listeners
function setupEventListeners() {
    shopNowBtn.addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    const viewCategoriesBtn = document.getElementById('view-categories');
    if (viewCategoriesBtn) {
        viewCategoriesBtn.addEventListener('click', () => {
            window.location.href = 'categories.html';
        });
    }
    const learnMoreBtn = document.getElementById('learn-more');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', () => {
            alert('Learn more about Novachronos: We offer a wide range of products with fast shipping and excellent customer service!');
        });
    }
    const ctaShopNowBtn = document.getElementById('cta-shop-now');
    if (ctaShopNowBtn) {
        ctaShopNowBtn.addEventListener('click', () => {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    }
    const ctaLearnMoreBtn = document.getElementById('cta-learn-more');
    if (ctaLearnMoreBtn) {
        ctaLearnMoreBtn.addEventListener('click', () => {
            document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        });
    }
    hamburger.addEventListener('click', toggleMobileMenu);
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);
}

// Mobile Menu
function toggleMobileMenu() {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Mock data as fallback
const mockProducts = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        price: 79.99,
        description: "High-quality wireless headphones with noise cancellation",
        category: "electronics",
        image: "https://picsum.photos/300/300?random=1"
    },
    {
        id: 2,
        title: "Smart Watch Series 5",
        price: 299.99,
        description: "Latest smartwatch with health monitoring features",
        category: "electronics",
        image: "https://picsum.photos/300/300?random=2"
    },
    {
        id: 3,
        title: "Cotton T-Shirt",
        price: 19.99,
        description: "Comfortable cotton t-shirt in various colors",
        category: "clothing",
        image: "https://picsum.photos/300/300?random=3"
    },
    {
        id: 4,
        title: "Running Shoes",
        price: 129.99,
        description: "Professional running shoes with advanced cushioning",
        category: "shoes",
        image: "https://picsum.photos/300/300?random=4"
    },
    {
        id: 5,
        title: "Coffee Maker",
        price: 89.99,
        description: "Automatic coffee maker with programmable timer",
        category: "home",
        image: "https://picsum.photos/300/300?random=5"
    },
    {
        id: 6,
        title: "Leather Wallet",
        price: 34.99,
        description: "Genuine leather wallet with multiple card slots",
        category: "accessories",
        image: "https://picsum.photos/300/300?random=6"
    },
    {
        id: 7,
        title: "Yoga Mat",
        price: 39.99,
        description: "Non-slip yoga mat perfect for all types of exercises",
        category: "sports",
        image: "https://picsum.photos/300/300?random=7"
    },
    {
        id: 8,
        title: "Digital Camera",
        price: 449.99,
        description: "High-resolution digital camera with 4K video recording",
        category: "electronics",
        image: "https://picsum.photos/300/300?random=8"
    }
];

// Fetch Products
async function fetchProducts() {
    console.log('Starting fetchProducts...');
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

    const featuredProducts = products.slice(0, 8);
    console.log('Featured products:', featuredProducts);
    renderProducts(featuredProducts);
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
    renderProducts(filteredProducts);
}

function setActiveCategory(activeBtn) {
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

// Render Products
function renderProducts(productsToRender) {
    console.log('Rendering products:', productsToRender.length, productsToRender);
    console.log('productsGrid element:', productsGrid);

    // Calculate pagination
    const totalPages = Math.ceil(productsToRender.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const productsToShow = productsToRender.slice(startIndex, endIndex);

    const productCards = productsToShow.map(product => {
        // Use API image if available, otherwise fallback to picsum
        const imageUrl = product.image || `https://picsum.photos/300/300?random=${product.id}`;
        return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <a href="product.html?id=${product.id}" class="product-link">
                    <img src="${imageUrl}" alt="${product.title}" class="product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Product+${product.id}'">
                </a>
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.title}</h4>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn-secondary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `}).join('');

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

    console.log('Generated HTML:', productCards.substring(0, 200) + '...');
    productsGrid.innerHTML = productCards + paginationHTML;
    console.log('Set innerHTML, productsGrid now contains:', productsGrid.innerHTML.substring(0, 200) + '...');

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });

    // Scroll to products section to show the rendered products
    console.log('Products rendered successfully, scrolling to view');
    setTimeout(() => {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
}

// Change Page Function
function changePage(page) {
    const totalPages = Math.ceil(products.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderProducts(products.slice(0, 8)); // Re-render featured products with pagination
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
        // Log the action
        logElement.textContent = `Added ${product.title} to cart. Total items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}`;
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
        // Show featured products if no search query
        productsToRender = products.slice(0, 8);
    } else {
        // Filter products by title or description
        productsToRender = products.filter(product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    }
    renderProducts(productsToRender);
}

// Handle URL Parameters for Search
function handleUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const search = urlParams.get('search');

    if (search) {
        searchInput.value = search;
        handleSearch();
    }
}

// Quick View Functionality
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Quick View: ${product.title}\nPrice: $${product.price}\nDescription: ${product.description}`);
        // In a real app, this would open a modal with full product details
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

// Scroll-triggered animations using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.feature-card, .testimonial-card, .about-content, .product-card, .news-card').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});

// Enhanced hover effects with micro-interactions
document.querySelectorAll('.product-card, .feature-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

// Loading animations and transitions
document.addEventListener('DOMContentLoaded', () => {
    // Add loading class to body
    document.body.classList.add('loading');

    // Remove loading class after content loads
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    });
});

// Counter/Statistics animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat h4');
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target.toLocaleString() + (counter.textContent.includes('%') ? '%' : '+');
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString() + (counter.textContent.includes('%') ? '%' : '+');
            }
        }, 20);
    });
}

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    aboutObserver.observe(aboutSection);
}

// Testimonial carousel
class TestimonialCarousel {
    constructor() {
        this.carousel = document.querySelector('.testimonials-grid');
        this.slides = document.querySelectorAll('.testimonial-card');
        this.currentIndex = 0;
        this.interval = null;

        if (this.carousel && this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.createControls();
        this.startAutoPlay();
        this.addTouchSupport();
    }

    createControls() {
        const controls = document.createElement('div');
        controls.className = 'carousel-controls';
        controls.innerHTML = `
            <button class="carousel-btn prev-btn">‹</button>
            <div class="carousel-indicators"></div>
            <button class="carousel-btn next-btn">›</button>
        `;

        // Add indicators
        const indicators = controls.querySelector('.carousel-indicators');
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicators.appendChild(indicator);
        });

        // Add event listeners
        controls.querySelector('.prev-btn').addEventListener('click', () => this.prevSlide());
        controls.querySelector('.next-btn').addEventListener('click', () => this.nextSlide());

        this.carousel.parentNode.insertBefore(controls, this.carousel.nextSibling);
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updateCarousel();
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updateCarousel();
    }

    updateCarousel() {
        this.slides.forEach((slide, index) => {
            slide.style.transform = `translateX(${(index - this.currentIndex) * 100}%)`;
        });

        // Update indicators
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
    }

    startAutoPlay() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    stopAutoPlay() {
        clearInterval(this.interval);
    }

    addTouchSupport() {
        let startX = 0;
        let endX = 0;

        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this.stopAutoPlay();
        });

        this.carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }

            this.startAutoPlay();
        });
    }
}

// Initialize testimonial carousel
new TestimonialCarousel();

// Progress bars for skills/features
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.dataset.width || '0%';
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Load Dynamic Images using Image API
async function loadDynamicImages() {
    try {
        console.log('Loading dynamic images...');

        // Load hero background image
        const heroImage = await imageAPI.getHeroImage();
        const heroSection = document.querySelector('.hero');
        if (heroSection && heroImage) {
            heroSection.style.backgroundImage = `url(${heroImage.url})`;
            heroSection.style.backgroundSize = 'cover';
            heroSection.style.backgroundPosition = 'center';
            heroSection.style.backgroundAttachment = 'fixed';
        }

        // Load gallery images
        const galleryItems = document.querySelectorAll('.gallery-item img');
        const categories = ['electronics', 'fashion', 'jewelry', 'home'];

        for (let i = 0; i < galleryItems.length && i < categories.length; i++) {
            try {
                const imageData = await imageAPI.getCategoryImage(categories[i], 600, 400);
                if (imageData) {
                    galleryItems[i].src = imageData.url;
                    galleryItems[i].alt = imageData.alt;
                }
            } catch (error) {
                console.warn(`Failed to load gallery image for ${categories[i]}:`, error);
            }
        }

        // Load team images
        const teamImages = document.querySelectorAll('.team-image img');
        const teamQueries = ['business professional', 'technology professional', 'operations manager', 'marketing executive'];

        for (let i = 0; i < teamImages.length && i < teamQueries.length; i++) {
            try {
                const imageData = await imageAPI.getCategoryImage(teamQueries[i], 300, 300);
                if (imageData) {
                    teamImages[i].src = imageData.url;
                    teamImages[i].alt = teamImages[i].alt;
                }
            } catch (error) {
                console.warn(`Failed to load team image ${i}:`, error);
            }
        }

        // Load blog images
        const blogImages = document.querySelectorAll('.blog-image img');
        const blogQueries = ['ecommerce trends', 'sustainable shopping', 'online security'];

        for (let i = 0; i < blogImages.length && i < blogQueries.length; i++) {
            try {
                const imageData = await imageAPI.getCategoryImage(blogQueries[i], 400, 250);
                if (imageData) {
                    blogImages[i].src = imageData.url;
                    blogImages[i].alt = blogImages[i].alt;
                }
            } catch (error) {
                console.warn(`Failed to load blog image ${i}:`, error);
            }
        }

        console.log('Dynamic images loaded successfully');
    } catch (error) {
        console.error('Error loading dynamic images:', error);
    }
}



// Enhanced micro-interactions
document.querySelectorAll('button, .btn-primary, .btn-secondary, .btn-outline, .btn-gradient, .btn-ghost').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});
// FAQ Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current FAQ item
            item.classList.toggle('active');
        });
    });
});

// Contact form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic form validation
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();

            if (!firstName || !lastName || !email || !subject || !message) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Simulate form submission
            alert('Thank you for your message! We will get back to you within 24 hours.');
            contactForm.reset();
        });
    }
});
