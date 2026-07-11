// Cart Page logic

document.addEventListener('DOMContentLoaded', () => {
    const cartLayout = document.getElementById('cart-layout');

    const renderCart = () => {
        const cart = CartManager.getCart();

        if (cart.length === 0) {
            cartLayout.innerHTML = `
                <div style="grid-column: 1/-1" class="empty-cart-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:20px;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    <h2>Your cart is empty</h2>
                    <p style="color: var(--text-light); margin: 16px 0 24px;">Looks like you haven't added anything to your cart yet.</p>
                    <a href="/products" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            return;
        }

        const cartItemsHTML = cart.map(item => `
            <tr class="cart-item" data-id="${item.id}">
                <td>
                    <div class="cart-product-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <div class="cart-product-category">${item.category}</div>
                            <div class="cart-product-title"><a href="/product?id=${item.id}">${item.name}</a></div>
                        </div>
                    </div>
                </td>
                <td>${formatCurrency(item.price)}</td>
                <td>
                    <div class="quantity-selector" style="height: 36px; max-width: 100px;">
                        <button class="qty-btn js-qty-minus" style="width:30px; font-size:1rem;">-</button>
                        <input type="number" class="qty-input js-qty-input" value="${item.quantity}" min="1" readonly style="width:40px;">
                        <button class="qty-btn js-qty-plus" style="width:30px; font-size:1rem;">+</button>
                    </div>
                </td>
                <td style="font-weight: 600;">${formatCurrency(item.price * item.quantity)}</td>
                <td>
                    <button class="remove-btn js-remove-item">Remove</button>
                </td>
            </tr>
        `).join('');

        const subtotal = CartManager.getCartTotal();
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + tax;

        cartLayout.innerHTML = `
            <div class="cart-items-container">
                <table class="cart-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${cartItemsHTML}
                    </tbody>
                </table>
            </div>
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>${formatCurrency(subtotal)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div class="summary-row">
                    <span>Tax (8%)</span>
                    <span>${formatCurrency(tax)}</span>
                </div>
                <div class="summary-row summary-total">
                    <span>Grand Total</span>
                    <span>${formatCurrency(total)}</span>
                </div>
                <button class="btn btn-primary checkout-btn" onclick="alert('Checkout feature coming soon!')">Proceed to Checkout</button>
            </div>
        `;

        attachEventListeners();
    };

    const attachEventListeners = () => {
        const rows = document.querySelectorAll('.cart-item');
        
        rows.forEach(row => {
            const id = parseInt(row.dataset.id);
            const btnMinus = row.querySelector('.js-qty-minus');
            const btnPlus = row.querySelector('.js-qty-plus');
            const btnRemove = row.querySelector('.js-remove-item');
            
            btnMinus.addEventListener('click', () => {
                const cart = CartManager.getCart();
                const item = cart.find(i => i.id === id);
                if (item && item.quantity > 1) {
                    CartManager.updateQuantity(id, item.quantity - 1);
                    renderCart();
                }
            });

            btnPlus.addEventListener('click', () => {
                const cart = CartManager.getCart();
                const item = cart.find(i => i.id === id);
                if (item) {
                    CartManager.updateQuantity(id, item.quantity + 1);
                    renderCart();
                }
            });

            btnRemove.addEventListener('click', () => {
                CartManager.removeFromCart(id);
                renderCart();
            });
        });
    };

    if (cartLayout) {
        renderCart();
    }
});
