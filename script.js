// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Product Data (GYM PRODUCTS with working Unsplash images)
const products = [
    {
        id: 1,
        name: "Adjustable Dumbbell Set",
        price: 199.99,
        description: "Compact, space-saving dumbbells adjustable up to 50lbs.",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2a9df3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Treadmill Pro 3000",
        price: 899.99,
        description: "High-performance treadmill with incline and heart-rate monitor.",
        image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Yoga Mat Deluxe",
        price: 39.99,
        description: "Non-slip, eco-friendly yoga mat for ultimate comfort and support.",
        image: "https://images.unsplash.com/photo-1615873968403-89e53a1fef77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Resistance Bands Set",
        price: 29.99,
        description: "Durable resistance bands for strength training and mobility exercises.",
        image: "https://images.unsplash.com/photo-1599058917212-d750089bc07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Kettlebell Pro 20kg",
        price: 79.99,
        description: "Cast iron kettlebell designed for functional fitness and strength training.",
        image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Vitaluxe Gym Shorts",
        price: 29.99,
        description: "Lightweight, breathable gym shorts for peak performance.",
        image: "https://images.unsplash.com/photo-1594634734947-1c1d42ebd1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Pull-up Bar",
        price: 59.99,
        description: "Sturdy door-frame pull-up bar for upper body training.",
        image: "https://images.unsplash.com/photo-1620188526357-ff08d49c992d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Foam Roller",
        price: 24.99,
        description: "High-density foam roller for muscle recovery and mobility.",
        image: "https://images.unsplash.com/photo-1599443015574-1e4cfe96d4b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// Display Products
const productsContainer = document.getElementById('products-container');

products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300';
    productCard.innerHTML = `
        <div class="product-image h-48 overflow-hidden">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
        </div>
        <div class="p-4">
            <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
            <div class="flex justify-between items-center">
                <span class="text-lg font-bold">$${product.price.toFixed(2)}</span>
                <button class="view-details-btn text-orange-500 font-medium" data-id="${product.id}">View Details</button>
            </div>
        </div>
    `;
    productsContainer.appendChild(productCard);
});

// Modal Functionality
const modal = document.getElementById('productModal');
const modalProductTitle = document.getElementById('modalProductTitle');
const modalProductImage = document.getElementById('modalProductImage');
const modalProductDescription = document.getElementById('modalProductDescription');
const modalProductPrice = document.getElementById('modalProductPrice');
const modalClose = document.querySelector('.modal-close');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const quantityInput = document.querySelector('.quantity-input');
const addToCartBtn = document.getElementById('addToCart');
const cartCount = document.querySelector('.cart-count');

let currentProduct = null;
let cartItems = 0;

// Delegate event listeners (fixes missing bindings after dynamic render)
productsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-details-btn')) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        currentProduct = products.find(p => p.id === productId);

        modalProductTitle.textContent = currentProduct.name;
        modalProductImage.src = currentProduct.image;
        modalProductDescription.textContent = currentProduct.description;
        modalProductPrice.textContent = `$${currentProduct.price.toFixed(2)}`;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
});

// Close Modal
modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});

// Quantity Controls
incrementBtn.addEventListener('click', () => {
    quantityInput.value = parseInt(quantityInput.value) + 1;
});

decrementBtn.addEventListener('click', () => {
    if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
});

// Add to Cart
addToCartBtn.addEventListener('click', () => {
    if (currentProduct) {
        const quantity = parseInt(quantityInput.value);
        cartItems += quantity;
        cartCount.textContent = cartItems;

        alert(`${quantity} ${currentProduct.name}(s) added to cart!`);

        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if (emailInput.value) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    }
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});
