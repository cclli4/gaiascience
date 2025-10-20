const products = [
    {
        id: 1,
        name: "Digital Microscope",
        category: "equipment",
        price: 1250.00,
        description: "High-resolution digital microscope with 4K imaging capability for detailed scientific analysis.",
        icon: "fas fa-microscope",
        image: "https://images.unsplash.com/photo-1582645798618-e5588fedd80c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 2,
        name: "Laboratory Centrifuge",
        category: "equipment",
        price: 3200.00,
        description: "High-speed centrifuge with temperature control for various laboratory applications.",
        icon: "fas fa-cog",
        image: "https://images.unsplash.com/photo-1578988247672-da7397b0b2d8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1995?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 3,
        name: "pH Meter",
        category: "equipment",
        price: 450.00,
        description: "Precision pH meter with automatic temperature compensation and data logging.",
        icon: "fas fa-thermometer-half",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 4,
        name: "Test Tubes Set",
        category: "consumables",
        price: 85.00,
        description: "Set of 50 borosilicate glass test tubes with various sizes for laboratory use.",
        icon: "fas fa-vial",
        image: "https://images.unsplash.com/photo-1601839215170-6ce5854968d6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2671?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 5,
        name: "Safety Goggles",
        category: "safety",
        price: 25.00,
        description: "ANSI Z87.1 certified safety goggles with anti-fog coating for laboratory protection.",
        icon: "fas fa-eye",
        image: "https://images.unsplash.com/photo-1593854519602-687eae339d57?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 6,
        name: "Lab Coat",
        category: "safety",
        price: 45.00,
        description: "White laboratory coat made from flame-resistant material with multiple pockets.",
        icon: "fas fa-user-md",
        image: "https://plus.unsplash.com/premium_photo-1663054203684-e5bdbdd61fe9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2671?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 7,
        name: "Digital Balance",
        category: "equipment",
        price: 850.00,
        description: "Precision analytical balance with 0.1mg readability for accurate measurements.",
        icon: "fas fa-weight",
        image: "https://images.unsplash.com/photo-1562687587-285955525175?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 8,
        name: "Petri Dishes",
        category: "consumables",
        price: 35.00,
        description: "Pack of 100 sterile petri dishes for microbiology and cell culture applications.",
        icon: "fas fa-circle",
        image: "https://images.unsplash.com/photo-1575468130797-aa950b68aeec?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 9,
        name: "Safety Gloves",
        category: "safety",
        price: 15.00,
        description: "Nitrile examination gloves, powder-free, for laboratory safety and hygiene.",
        icon: "fas fa-hand-paper",
        image: "https://images.unsplash.com/photo-1585417238564-fcdf0b69535f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2049?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 10,
        name: "Spectrophotometer",
        category: "equipment",
        price: 4500.00,
        description: "UV-Vis spectrophotometer with wavelength range 190-1100nm for quantitative analysis.",
        icon: "fas fa-chart-line",
        image: "https://images.unsplash.com/photo-1627704671340-0969d7dbac25?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 11,
        name: "Pipette Tips",
        category: "consumables",
        price: 28.00,
        description: "Sterile pipette tips, 200μL, pack of 1000, compatible with most pipettes.",
        icon: "fas fa-tint",
        image: "https://www.genfollower.com/wp-content/uploads/2024/12/pipette-tipswithout-filter.webp?w=400&h=300&fit=crop&crop=center"
    },
    {
        id: 12,
        name: "Emergency Shower",
        category: "safety",
        price: 1200.00,
        description: "Emergency safety shower with eye wash station for laboratory safety compliance.",
        icon: "fas fa-shower",
        image: "https://www.absorbentsonline.com/spill-containment-blog/wp-content/uploads/2022/04/What-Is-An-Emergency-Shower-1024x683.jpg?w=400&h=300&fit=crop&crop=center"
    }
];


let cart = [];
let cartCount = 0;

const productsGrid = document.getElementById('productsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const navCart = document.querySelector('.nav-cart');

document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
    updateCartCount();
    setupExploreButton();
});

function setupExploreButton() {
    const exploreButton = document.querySelector('.cta-button');
    if (exploreButton) {
        exploreButton.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToProducts();
        });
    }
}

function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="product-image-fallback" style="display: none;">
                <i class="${product.icon}"></i>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i>
                Add to Cart
            </button>
        </div>
    `;
    return card;
}

function setupEventListeners() {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
  
            filterButtons.forEach(btn => btn.classList.remove('active'));

            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            let filteredProducts = products;
            
            if (category !== 'all') {
                filteredProducts = products.filter(product => product.category === category);
            }
            
            displayProducts(filteredProducts);
        });
    });

    navCart.addEventListener('click', openCart);
    
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCart();
        }
    });

    document.querySelector('.close').addEventListener('click', closeCart);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    showAddToCartAnimation();
}

function updateCartCount() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = cartCount;
}

function showAddToCartAnimation() {
    const button = event.target.closest('.add-to-cart');
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.style.background = 'linear-gradient(45deg, #10b981, #059669)';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'linear-gradient(45deg, #3b82f6, #1d4ed8)';
    }, 1500);
}

function openCart() {
    cartModal.style.display = 'block';
    displayCartItems();
    calculateTotal();
}

function closeCart() {
    cartModal.style.display = 'none';
}

function displayCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #64748b; padding: 2rem;">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="background: #ef4444; color: white; margin-left: 10px;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    updateCartCount();
    displayCartItems();
    calculateTotal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCartItems();
    calculateTotal();
}

function calculateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`Thank you for your order!\n\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nThis is a demo - no actual payment was processed.`);
    
    cart = [];
    updateCartCount();
    closeCart();
}

function scrollToProducts() {
    console.log('Explore Products button clicked!');
    const productsSection = document.getElementById('products');
    if (productsSection) {
        console.log('Products section found, scrolling...');
        productsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        console.log('Products section not found!');
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, rgba(30, 58, 138, 0.95) 0%, rgba(59, 130, 246, 0.95) 100%)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)';
        header.style.backdropFilter = 'none';
    }
});

function showLoading() {
    const loading = document.createElement('div');
    loading.id = 'loading';
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    `;
    loading.innerHTML = '<div style="font-size: 2rem; color: #3b82f6;"><i class="fas fa-spinner fa-spin"></i></div>';
    document.body.appendChild(loading);
}

function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.remove();
    }
}

window.addEventListener('load', function() {
    hideLoading();
});

function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 400px;
        padding: 0.75rem 1rem;
        border: 2px solid #e2e8f0;
        border-radius: 50px;
        font-size: 1rem;
        margin: 0 auto 2rem;
        display: block;
        transition: border-color 0.3s ease;
    `;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        displayProducts(filteredProducts);
    });
    
    const productsSection = document.querySelector('.products .container');
    const filterButtons = document.querySelector('.filter-buttons');
    productsSection.insertBefore(searchInput, filterButtons);
}

document.addEventListener('DOMContentLoaded', function() {
    addSearchFunctionality();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder="Search products..."]');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            const productCards = document.querySelectorAll('.product-card');
            productCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }, 100);
    });
}

addScrollAnimations();
