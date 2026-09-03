/**
 * Experiment 1 — E-Commerce Frontend
 * Demonstrates fetch() communication with Express backend
 */

const API_URL = '/api/products';
let cart = [];

// DOM elements
const productGrid = document.getElementById('productGrid');
const loadingIndicator = document.getElementById('loadingIndicator');
const apiLog = document.getElementById('apiLog');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const cartToggle = document.getElementById('cartToggle');
const cartSection = document.getElementById('cartSection');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const addProductBtn = document.getElementById('addProductBtn');
const addProductModal = document.getElementById('addProductModal');
const addProductForm = document.getElementById('addProductForm');
const closeAddModal = document.getElementById('closeAddModal');
const cancelAdd = document.getElementById('cancelAdd');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');

// ============================================
// API LOG — Show HTTP requests in the UI
// ============================================
function logRequest(method, url, status, time, data) {
    const placeholder = apiLog.querySelector('.log-placeholder');
    if (placeholder) placeholder.remove();

    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `
        <span class="log-method log-${method.toLowerCase()}">${method}</span>
        ${url}
        → <span class="log-status">${status}</span>
        <span class="log-time">(${time}ms)</span>
    `;

    apiLog.prepend(entry);

    // Keep only last 20 entries
    while (apiLog.children.length > 20) {
        apiLog.removeChild(apiLog.lastChild);
    }
}

// ============================================
// FETCH WRAPPER — Logs every request
// ============================================
async function apiFetch(url, options = {}) {
    const method = options.method || 'GET';
    const start = performance.now();

    try {
        const response = await fetch(url, {
            ...options,
            headers: { 'Content-Type': 'application/json', ...options.headers }
        });

        const time = Math.round(performance.now() - start);
        const data = await response.json();

        logRequest(method, url, response.status, time, data);

        return { ok: response.ok, status: response.status, data };
    } catch (error) {
        const time = Math.round(performance.now() - start);
        logRequest(method, url, 'ERR', time, null);
        throw error;
    }
}

// ============================================
// LOAD PRODUCTS — GET /api/products
// ============================================
async function loadProducts(search = '') {
    loadingIndicator.style.display = 'block';
    productGrid.innerHTML = '';

    try {
        const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
        const { data } = await apiFetch(url);

        loadingIndicator.style.display = 'none';

        if (data.data.length === 0) {
            productGrid.innerHTML = '<p style="text-align:center;color:#64748b;grid-column:1/-1;padding:2rem;">No products found.</p>';
            return;
        }

        data.data.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-emoji">${product.image}</div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-category">${product.category}</p>
                    <p class="product-price">₹${product.price.toLocaleString()}</p>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
                        <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => viewProduct(product.id));
            productGrid.appendChild(card);
        });

    } catch (error) {
        loadingIndicator.textContent = 'Failed to load products. Is the server running?';
    }
}

// ============================================
// VIEW PRODUCT — GET /api/products/:id
// ============================================
async function viewProduct(id) {
    try {
        const { data } = await apiFetch(`${API_URL}/${id}`);
        const p = data.data;

        modalBody.innerHTML = `
            <div class="detail-emoji">${p.image}</div>
            <p class="detail-name">${p.name}</p>
            <p class="detail-category">${p.category}</p>
            <p class="detail-price">₹${p.price.toLocaleString()}</p>
            <p class="detail-desc">${p.description}</p>
            <p class="detail-stock">Stock: ${p.stock} units | ID: ${p.id}</p>
            <button class="btn btn-primary" onclick="addToCart(${p.id}, '${p.name}', ${p.price}); productModal.style.display='none';">Add to Cart</button>
        `;
        productModal.style.display = 'flex';
    } catch (error) {
        alert('Failed to load product details.');
    }
}

// ============================================
// ADD PRODUCT — POST /api/products
// ============================================
async function createProduct(e) {
    e.preventDefault();

    const body = {
        name: document.getElementById('prodName').value,
        price: Number(document.getElementById('prodPrice').value),
        category: document.getElementById('prodCategory').value,
        description: document.getElementById('prodDesc').value
    };

    try {
        const { ok, data } = await apiFetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(body)
        });

        if (ok) {
            addProductModal.style.display = 'none';
            addProductForm.reset();
            loadProducts();
        } else {
            alert(data.message || 'Failed to create product.');
        }
    } catch (error) {
        alert('Failed to create product. Is the server running?');
    }
}

// ============================================
// DELETE PRODUCT — DELETE /api/products/:id
// ============================================
async function deleteProduct(id) {
    if (!confirm('Delete this product?')) return;

    try {
        await apiFetch(`${API_URL}/${id}`, { method: 'DELETE' });
        loadProducts();
    } catch (error) {
        alert('Failed to delete product.');
    }
}

// ============================================
// CART (Client-Side)
// ============================================
function addToCart(id, name, price) {
    cart.push({ id, name, price });
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">₹${item.price.toLocaleString()}</span>
            <button class="btn-close" onclick="removeFromCart(${index})">&times;</button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.textContent = total.toLocaleString();
}

// ============================================
// EVENT LISTENERS
// ============================================
searchBtn.addEventListener('click', () => loadProducts(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') loadProducts(searchInput.value);
});

cartToggle.addEventListener('click', () => {
    cartSection.style.display = cartSection.style.display === 'none' ? 'flex' : 'none';
});
closeCart.addEventListener('click', () => { cartSection.style.display = 'none'; });

addProductBtn.addEventListener('click', () => { addProductModal.style.display = 'flex'; });
closeAddModal.addEventListener('click', () => { addProductModal.style.display = 'none'; });
cancelAdd.addEventListener('click', () => { addProductModal.style.display = 'none'; });
addProductForm.addEventListener('submit', createProduct);

closeModal.addEventListener('click', () => { productModal.style.display = 'none'; });

// Close modals on backdrop click
[productModal, addProductModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });
});

// ============================================
// INITIAL LOAD
// ============================================
loadProducts();
