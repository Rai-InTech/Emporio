const db = require('../db/connection');

class Product {
    // Get all products
    static async getAll() {
        const [rows] = await db.execute('SELECT * FROM products ORDER BY created_at DESC');
        return rows;
    }

    // Get product by ID
    static async getById(id) {
        const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = Product;
