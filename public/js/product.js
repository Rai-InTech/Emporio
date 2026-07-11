// Single Product Page logic

document.addEventListener('DOMContentLoaded', async () => {
    const productContainer = document.getElementById('single-product-container');
    
    // Get product ID from URL query params
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        productContainer.innerHTML = '<h2 style="grid-column:1/-1; text-align:center;">Product not found. <a href="/products" style="color:var(--accent-color);">Back to Shop</a></h2>';
        return;
    }

    if (productContainer) {
        try {
            // Fetch single product
            const response = await fetch(`/api/products/${productId}`);
            const data = await response.json();
            
            if (data.success && data.data) {
                const product = data.data;
                
                const productHTML = `
                    <div class="product-gallery">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-details">
                        <span class="product-category" style="font-size:0.875rem; color:var(--text-light); text-transform:uppercase; letter-spacing:0.05em;">${product.category}</span>
                        <h1>${product.name}</h1>
                        <div class="price">${formatCurrency(product.price)}</div>
                        <p class="description">${product.description}</p>
                        <p style="margin-bottom: 24px; color: ${product.stock > 0 ? 'var(--success)' : 'var(--danger)'};">
                            ${product.stock > 0 ? 'In Stock (' + product.stock + ' available)' : 'Out of Stock'}
                        </p>
                        
                        <div class="add-to-cart-section">
                            <div class="quantity-selector">
                                <button class="qty-btn" id="qty-minus">-</button>
                                <input type="number" class="qty-input" id="qty-input" value="1" min="1" max="${product.stock}">
                                <button class="qty-btn" id="qty-plus">+</button>
                            </div>
                            <button class="btn add-to-cart-btn" id="single-add-btn" ${product.stock <= 0 ? 'disabled' : ''}>Add to Cart</button>
                        </div>
                    </div>
                `;
                
                productContainer.innerHTML = productHTML;

                // Setup interactions
                const qtyInput = document.getElementById('qty-input');
                const btnMinus = document.getElementById('qty-minus');
                const btnPlus = document.getElementById('qty-plus');
                const btnAdd = document.getElementById('single-add-btn');

                if(btnMinus && btnPlus && qtyInput && btnAdd) {
                    btnMinus.addEventListener('click', () => {
                        if (qtyInput.value > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
                    });

                    btnPlus.addEventListener('click', () => {
                        if (qtyInput.value < product.stock) qtyInput.value = parseInt(qtyInput.value) + 1;
                    });

                    btnAdd.addEventListener('click', () => {
                        CartManager.addToCart(product, parseInt(qtyInput.value));
                        alert(`${qtyInput.value} x ${product.name} added to cart!`);
                    });
                }
            } else {
                productContainer.innerHTML = '<h2 style="grid-column:1/-1; text-align:center;">Product not found. <a href="/products" style="color:var(--accent-color);">Back to Shop</a></h2>';
            }
        } catch (error) {
            console.error('Error fetching product:', error);
            productContainer.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:red;">Error connecting to server.</p>';
        }
    }
});
