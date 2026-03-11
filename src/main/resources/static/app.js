const API_URL = 'http://localhost:8080/api';
const USER_ID = 'user123';

let products = [];
let cart = [];

async function loadProducts() {
    const response = await fetch(`${API_URL}/products`);
    products = await response.json();
    displayProducts();
}

function displayProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">$${product.price}</p>
            <p>Stock: ${product.stock}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

async function addToCart(productId) {
    await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1, userId: USER_ID })
    });
    await loadCart();
    alert('Added to cart!');
}

async function loadCart() {
    const response = await fetch(`${API_URL}/cart/${USER_ID}`);
    cart = await response.json();
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'block';
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('total-amount').textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.product.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p>$${item.product.price}</p>
            </div>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    document.getElementById('total-amount').textContent = total.toFixed(2);
}

async function removeFromCart(itemId) {
    await fetch(`${API_URL}/cart/${itemId}`, { method: 'DELETE' });
    await loadCart();
    displayCart();
}

async function checkout() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: USER_ID })
    });
    
    alert('Order placed successfully!');
    await loadCart();
    showProducts();
}

function showProducts() {
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'none';
    document.getElementById('products-section').style.display = 'block';
}

loadProducts();
loadCart();
