const Product = require('../models/productModel');

const productController = {
    // Controller to fetch all products
    getAllProducts: async (req, res) => {
        try {
            const products = await Product.getAll();
            res.status(200).json({ success: true, count: products.length, data: products });
        } catch (error) {
            console.error('Error fetching products:', error);
            res.status(500).json({ success: false, error: 'Server Error' });
        }
    },

    // Controller to fetch a single product by ID
    getProductById: async (req, res) => {
        try {
            const product = await Product.getById(req.params.id);
            if (!product) {
                return res.status(404).json({ success: false, error: 'Product not found' });
            }
            res.status(200).json({ success: true, data: product });
        } catch (error) {
            console.error('Error fetching product:', error);
            res.status(500).json({ success: false, error: 'Server Error' });
        }
    }
};

module.exports = productController;
