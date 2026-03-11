const API_URL = 'http://localhost:8080/api';
const USER_ID = 'user123';

let products = [];
let cart = [];
let allProducts = [];

async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        products = await response.json();
        allProducts = [...products];
        displayProducts();
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    products = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.description.toLowerCase().includes(searchTerm)
    );
    displayProducts();
}

function displayProducts() {
    const grid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your search</p></div>';
        return;
    }
    
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p class="description">${product.description}</p>
            <div class="product-info">
                <span class="price">$${product.price.toFixed(2)}</span>
                <span class="stock-badge ${product.stock > 10 ? 'in-stock' : 'low-stock'}">
                    ${product.stock > 10 ? '✓ In Stock' : '⚠ Low Stock'}
                </span>
            </div>
            <button onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? '❌ Out of Stock' : '🛒 Add to Cart'}
            </button>
        </div>
    `).join('');
}

async function addToCart(productId) {
    try {
        await fetch(`${API_URL}/cart`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity: 1, userId: USER_ID })
        });
        await loadCart();
        showNotification('✓ Added to cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('❌ Failed to add to cart', 'error');
    }
}

async function loadCart() {
    try {
        const response = await fetch(`${API_URL}/cart/${USER_ID}`);
        cart = await response.json();
        updateCartCount();
    } catch (error) {
        console.error('Error loading cart:', error);
    }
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
        cartItems.innerHTML = '<div class="empty-state"><h3>🛒 Your cart is empty</h3><p>Start shopping to add items to your cart</p></div>';
        document.getElementById('total-amount').textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.product.name}</h4>
                <p>Quantity: ${item.quantity} × $${item.product.price.toFixed(2)}</p>
                <p style="font-weight: 600; color: #667eea;">Subtotal: $${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
            <button onclick="removeFromCart(${item.id})">🗑️ Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    document.getElementById('total-amount').textContent = total.toFixed(2);
}

async function removeFromCart(itemId) {
    try {
        await fetch(`${API_URL}/cart/${itemId}`, { method: 'DELETE' });
        await loadCart();
        displayCart();
        showNotification('✓ Item removed from cart');
    } catch (error) {
        console.error('Error removing from cart:', error);
        showNotification('❌ Failed to remove item', 'error');
    }
}

async function checkout() {
    if (cart.length === 0) {
        showNotification('❌ Cart is empty!', 'error');
        return;
    }
    
    try {
        await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: USER_ID })
        });
        
        showNotification('✓ Order placed successfully!');
        await loadCart();
        await loadProducts();
        showProducts();
    } catch (error) {
        console.error('Error placing order:', error);
        showNotification('❌ Failed to place order', 'error');
    }
}

async function showOrders() {
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'block';
    
    try {
        const response = await fetch(`${API_URL}/orders/user/${USER_ID}`);
        const orders = await response.json();
        displayOrders(orders);
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayOrders(orders) {
    const ordersList = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<div class="empty-state"><h3>📦 No orders yet</h3><p>Your order history will appear here</p></div>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <h4>Order #${order.id}</h4>
                    <p style="color: #636e72; font-size: 0.9rem;">${new Date(order.orderDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}</p>
                </div>
                <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </div>
            <div class="order-items">
                <p style="font-weight: 600; margin-bottom: 0.5rem;">Items:</p>
                ${order.items.map(item => `
                    <p style="color: #636e72; font-size: 0.9rem;">• ${item.product.name} × ${item.quantity}</p>
                `).join('')}
            </div>
            <p style="font-size: 1.3rem; font-weight: 700; color: #667eea; margin-top: 1rem;">
                Total: $${order.totalAmount.toFixed(2)}
            </p>
        </div>
    `).join('');
}

function showProducts() {
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'none';
    document.getElementById('products-section').style.display = 'block';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ff4757'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize
loadProducts();
loadCart();
