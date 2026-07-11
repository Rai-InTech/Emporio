const db = require('../db/connection');

class Cart {
    // Get cart items for a session (extensible for user_id later)
    static async getCart(sessionId) {
        const query = `
            SELECT c.id as cart_id, c.quantity, p.* 
            FROM cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.session_id = ?
        `;
        const [rows] = await db.execute(query, [sessionId]);
        return rows;
    }

    // Add item to cart or update quantity if it exists
    static async addToCart(sessionId, productId, quantity) {
        // Check if item already exists in cart for this session
        const [existing] = await db.execute('SELECT * FROM cart WHERE session_id = ? AND product_id = ?', [sessionId, productId]);
        
        if (existing.length > 0) {
            // Update quantity
            const newQuantity = existing[0].quantity + quantity;
            const [result] = await db.execute('UPDATE cart SET quantity = ? WHERE id = ?', [newQuantity, existing[0].id]);
            return result;
        } else {
            // Insert new item
            const [result] = await db.execute('INSERT INTO cart (session_id, product_id, quantity) VALUES (?, ?, ?)', [sessionId, productId, quantity]);
            return result;
        }
    }
}

module.exports = Cart;
