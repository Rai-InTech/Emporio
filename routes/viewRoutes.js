const express = require('express');
const path = require('path');
const router = express.Router();

const viewsPath = path.join(__dirname, '..', 'views');

// Helper to send HTML files
const sendView = (res, fileName) => {
    res.sendFile(path.join(viewsPath, fileName));
};

// Route definitions for HTML views
router.get('/', (req, res) => sendView(res, 'index.html'));
router.get('/products', (req, res) => sendView(res, 'products.html'));
router.get('/product', (req, res) => sendView(res, 'product.html')); // Query param for ID
router.get('/cart', (req, res) => sendView(res, 'cart.html'));
router.get('/about', (req, res) => sendView(res, 'about.html'));
router.get('/contact', (req, res) => sendView(res, 'contact.html'));

module.exports = router;
