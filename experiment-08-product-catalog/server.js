require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
    const start = Date.now();
    const originalEnd = res.end;
    res.end = function (...args) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} — ${res.statusCode} — ${Date.now() - start}ms`);
        originalEnd.apply(this, args);
    };
    next();
});

app.use('/products', productsRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'Product Catalog API',
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        endpoints: {
            'GET /products': 'Get all products',
            'GET /products/search?name=...': 'Search products',
            'GET /products/:id': 'Get product by ID',
            'POST /products': 'Create product',
            'PUT /products/:id': 'Update product',
            'DELETE /products/:id': 'Delete product'
        }
    });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Connect to MongoDB then start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`\n📦 Product Catalog API running at http://localhost:${PORT}\n`);
        });
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('\nMake sure:');
        console.log('1. Your .env file has a valid MONGODB_URI');
        console.log('2. Your MongoDB Atlas cluster is running');
        console.log('3. Your IP is whitelisted in Atlas Network Access\n');
        process.exit(1);
    });
