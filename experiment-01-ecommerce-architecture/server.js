/**
 * Experiment 1 — E-Commerce Full-Stack Architecture
 * Express server with REST API, request logging, and in-memory database
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARE
// ============================================

// JSON parsing middleware
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Request Logging Middleware — Records method, URL, timestamp, status, response time
app.use((req, res, next) => {
    const start = Date.now();
    const timestamp = new Date().toISOString();

    // Capture the original end method to log after response
    const originalEnd = res.end;
    res.end = function (...args) {
        const responseTime = Date.now() - start;
        console.log(
            `[${timestamp}] ${req.method} ${req.url} — Status: ${res.statusCode} — ${responseTime}ms`
        );
        originalEnd.apply(this, args);
    };

    next();
});

// ============================================
// DATABASE (In-Memory Array)
// Note: This is only for demonstrating architecture.
// In a real application, you would use MongoDB, PostgreSQL, etc.
// ============================================
let products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 2499,
        category: 'Electronics',
        description: 'High-quality wireless headphones with noise cancellation.',
        image: '🎧',
        stock: 15
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 4999,
        category: 'Electronics',
        description: 'Fitness tracking smartwatch with heart rate monitor.',
        image: '⌚',
        stock: 8
    },
    {
        id: 3,
        name: 'Running Shoes',
        price: 3299,
        category: 'Footwear',
        description: 'Lightweight running shoes with cushioned sole.',
        image: '👟',
        stock: 20
    },
    {
        id: 4,
        name: 'Backpack',
        price: 1599,
        category: 'Accessories',
        description: 'Water-resistant laptop backpack with multiple compartments.',
        image: '🎒',
        stock: 12
    },
    {
        id: 5,
        name: 'Desk Lamp',
        price: 899,
        category: 'Home',
        description: 'LED desk lamp with adjustable brightness levels.',
        image: '💡',
        stock: 25
    },
    {
        id: 6,
        name: 'Mechanical Keyboard',
        price: 3499,
        category: 'Electronics',
        description: 'RGB mechanical keyboard with blue switches.',
        image: '⌨️',
        stock: 10
    }
];

let nextProductId = 7;

// ============================================
// REST API ENDPOINTS
// ============================================

// GET /api/products — Retrieve all products (Status: 200)
app.get('/api/products', (req, res) => {
    // Search functionality
    const { search } = req.query;
    let result = products;

    if (search) {
        const term = search.toLowerCase();
        result = products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term)
        );
    }

    res.status(200).json({
        success: true,
        count: result.length,
        data: result
    });
});

// GET /api/products/:id — Retrieve single product (Status: 200 or 404)
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid product ID. Must be a number.'
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: `Product with ID ${id} not found`
        });
    }

    res.status(200).json({
        success: true,
        data: product
    });
});

// POST /api/products — Create a new product (Status: 201 or 400)
app.post('/api/products', (req, res) => {
    const { name, price, category, description, image, stock } = req.body;

    // Validation — returns 400 for invalid request
    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            message: 'Name, price, and category are required fields'
        });
    }

    if (typeof price !== 'number' || price < 0) {
        return res.status(400).json({
            success: false,
            message: 'Price must be a positive number'
        });
    }

    const newProduct = {
        id: nextProductId++,
        name,
        price,
        category,
        description: description || '',
        image: image || '📦',
        stock: stock || 0
    };

    products.push(newProduct);

    // 201 — Created successfully
    res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
    });
});

// PUT /api/products/:id — Update a product (Status: 200, 400, or 404)
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid product ID'
        });
    }

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: `Product with ID ${id} not found`
        });
    }

    const { name, price, category, description, image, stock } = req.body;

    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
        return res.status(400).json({
            success: false,
            message: 'Price must be a positive number'
        });
    }

    // Update only provided fields
    products[index] = {
        ...products[index],
        name: name || products[index].name,
        price: price !== undefined ? price : products[index].price,
        category: category || products[index].category,
        description: description !== undefined ? description : products[index].description,
        image: image || products[index].image,
        stock: stock !== undefined ? stock : products[index].stock
    };

    res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: products[index]
    });
});

// DELETE /api/products/:id — Delete a product (Status: 200 or 404)
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid product ID'
        });
    }

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: `Product with ID ${id} not found`
        });
    }

    const deleted = products.splice(index, 1)[0];

    res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
        data: deleted
    });
});

// ============================================
// 404 Handler for unknown API routes
// ============================================
app.use('/api/*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

// ============================================
// 500 — Error handling middleware (Server Error)
// ============================================
app.use((err, req, res, next) => {
    console.error('Server Error:', err.message);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log(`\n🛒 E-Commerce Architecture Server`);
    console.log(`   Server running at: http://localhost:${PORT}`);
    console.log(`   API Base URL:      http://localhost:${PORT}/api/products`);
    console.log(`\n   Press Ctrl+C to stop the server.\n`);
});
