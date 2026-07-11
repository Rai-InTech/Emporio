// Main Shared JavaScript

// Format Currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

// Mobile Navigation Toggle
const navSlide = () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            // Toggle Nav
            nav.classList.toggle('nav-active');
            // Burger Animation
            hamburger.classList.toggle('toggle');
        });
    }
};

// Cart Management using LocalStorage
const CartManager = {
    getCart: () => {
        const cart = localStorage.getItem('ecom_cart');
        return cart ? JSON.parse(cart) : [];
    },

    saveCart: (cart) => {
        localStorage.setItem('ecom_cart', JSON.stringify(cart));
        CartManager.updateCartCount();
    },

    addToCart: (product, quantity = 1) => {
        const cart = CartManager.getCart();
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += parseInt(quantity);
        } else {
            cart.push({ ...product, quantity: parseInt(quantity) });
        }

        CartManager.saveCart(cart);
        // We could also send this to the backend API here to sync session state, but local storage is faster for guests.
    },

    updateQuantity: (productId, quantity) => {
        const cart = CartManager.getCart();
        const itemIndex = cart.findIndex(item => item.id === productId);
        
        if (itemIndex > -1) {
            cart[itemIndex].quantity = parseInt(quantity);
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            CartManager.saveCart(cart);
        }
    },

    removeFromCart: (productId) => {
        let cart = CartManager.getCart();
        cart = cart.filter(item => item.id !== productId);
        CartManager.saveCart(cart);
    },

    clearCart: () => {
        localStorage.removeItem('ecom_cart');
        CartManager.updateCartCount();
    },

    updateCartCount: () => {
        const cartCountEls = document.querySelectorAll('.cart-count');
        const cart = CartManager.getCart();
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        cartCountEls.forEach(el => {
            el.textContent = totalItems;
        });
    },

    getCartTotal: () => {
        const cart = CartManager.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
};

// Generate Product Card HTML
const createProductCard = (product) => {
    return `
        <div class="product-card">
            <div class="product-img-wrapper" onclick="window.location.href='/product?id=${product.id}'">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title" onclick="window.location.href='/product?id=${product.id}'">${product.name}</h3>
                <span class="product-price">${formatCurrency(product.price)}</span>
                <button class="add-to-cart-btn" onclick='handleAddToCart(${JSON.stringify(product).replace(/'/g, "&#39;")})'>Add to Cart</button>
            </div>
        </div>
    `;
};

// Global Add to cart handler
window.handleAddToCart = (product) => {
    CartManager.addToCart(product, 1);
    alert(`${product.name} added to cart!`);
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    navSlide();
    CartManager.updateCartCount();
});
