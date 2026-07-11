const Cart = require('../models/cartModel');

const cartController = {
    // Get cart items
    getCart: async (req, res) => {
        try {
            // In a real app, this would be a user ID or a secure session ID from a cookie.
            // We use a query parameter 'sessionId' to simulate it for extensible guest cart.
            const sessionId = req.query.sessionId || 'guest_default';
            const cartItems = await Cart.getCart(sessionId);
            res.status(200).json({ success: true, data: cartItems });
        } catch (error) {
            console.error('Error fetching cart:', error);
            res.status(500).json({ success: false, error: 'Server Error' });
        }
    },

    // Add item to cart
    addToCart: async (req, res) => {
        try {
            const { productId, quantity, sessionId } = req.body;
            
            if (!productId) {
                return res.status(400).json({ success: false, error: 'Please provide a product ID' });
            }

            const currentSession = sessionId || 'guest_default';
            const qty = quantity || 1;

            await Cart.addToCart(currentSession, productId, qty);
            res.status(201).json({ success: true, message: 'Item added to cart' });
        } catch (error) {
            console.error('Error adding to cart:', error);
            res.status(500).json({ success: false, error: 'Server Error' });
        }
    }
};

module.exports = cartController;
