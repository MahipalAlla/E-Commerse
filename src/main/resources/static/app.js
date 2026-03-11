const API_URL = 'http://localhost:8080/api';
const USER_ID = 'user123';

let products = [];
let cart = [];
let allProducts = [];
let orderCalculation = null;
let currentSlideIndex = 0;

// Hero Slider Functions
function initSlider() {
    showSlide(currentSlideIndex);
    setInterval(() => {
        changeSlide(1);
    }, 5000); // Auto-advance every 5 seconds
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function currentSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    currentSlideIndex = index;
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}


// Location data
const locationData = {
    "United States": {
        states: ["California", "Texas", "Florida", "New York", "Illinois", "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan"],
        cities: {
            "California": ["Los Angeles", "San Francisco", "San Diego", "San Jose", "Sacramento"],
            "Texas": ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth"],
            "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale"],
            "New York": ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse"],
            "Illinois": ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford"]
        }
    },
    "Canada": {
        states: ["Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba"],
        cities: {
            "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton", "London"],
            "Quebec": ["Montreal", "Quebec City", "Laval", "Gatineau", "Longueuil"],
            "British Columbia": ["Vancouver", "Victoria", "Surrey", "Burnaby", "Richmond"]
        }
    },
    "United Kingdom": {
        states: ["England", "Scotland", "Wales", "Northern Ireland"],
        cities: {
            "England": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
            "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness"],
            "Wales": ["Cardiff", "Swansea", "Newport", "Wrexham", "Barry"]
        }
    },
    "India": {
        states: ["Maharashtra", "Karnataka", "Tamil Nadu", "Delhi", "Gujarat", "Telangana", "West Bengal"],
        cities: {
            "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik"],
            "Karnataka": ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
            "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
            "Delhi": ["New Delhi", "Delhi Cantonment", "Dwarka", "Rohini", "Karol Bagh"]
        }
    }
};

function setupLocationDropdowns() {
    const countrySelect = document.getElementById('user-country');
    const stateSelect = document.getElementById('user-state');
    const citySelect = document.getElementById('user-city');
    
    countrySelect.addEventListener('change', function() {
        const country = this.value;
        stateSelect.innerHTML = '<option value="">Select State/Province *</option>';
        citySelect.innerHTML = '<option value="">Select City *</option>';
        
        if (country && locationData[country]) {
            locationData[country].states.forEach(state => {
                const option = document.createElement('option');
                option.value = state;
                option.textContent = state;
                stateSelect.appendChild(option);
            });
        }
    });
    
    stateSelect.addEventListener('change', function() {
        const country = countrySelect.value;
        const state = this.value;
        citySelect.innerHTML = '<option value="">Select City *</option>';
        
        if (country && state && locationData[country] && locationData[country].cities[state]) {
            locationData[country].cities[state].forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    });
}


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
        await calculateOrder();
    } catch (error) {
        console.error('Error loading cart:', error);
    }
}

async function calculateOrder() {
    if (cart.length === 0) return;
    
    try {
        const response = await fetch(`${API_URL}/checkout/calculate/${USER_ID}`);
        orderCalculation = await response.json();
    } catch (error) {
        console.error('Error calculating order:', error);
    }
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'none';
    document.getElementById('checkout-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'block';
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-state"><h3>🛒 Your cart is empty</h3><p>Start shopping to add items to your cart</p></div>';
        document.getElementById('subtotal-amount').textContent = '$0.00';
        document.getElementById('tax-amount').textContent = '$0.00';
        document.getElementById('shipping-amount').textContent = '$0.00';
        document.getElementById('discount-amount').textContent = '-$0.00';
        document.getElementById('total-amount').textContent = '$0.00';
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
    
    if (orderCalculation) {
        document.getElementById('subtotal-amount').textContent = `$${orderCalculation.subtotal.toFixed(2)}`;
        document.getElementById('tax-amount').textContent = `$${orderCalculation.tax.toFixed(2)}`;
        document.getElementById('shipping-amount').textContent = orderCalculation.shipping === 0 ? 'FREE' : `$${orderCalculation.shipping.toFixed(2)}`;
        document.getElementById('discount-amount').textContent = `-$${orderCalculation.discount.toFixed(2)}`;
        document.getElementById('total-amount').textContent = `$${orderCalculation.total.toFixed(2)}`;
    }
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

function showCheckout() {
    if (cart.length === 0) {
        showNotification('❌ Cart is empty!', 'error');
        return;
    }
    
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('orders-section').style.display = 'none';
    document.getElementById('checkout-section').style.display = 'block';
    
    displayCheckoutSummary();
    formatCardInputs();
    setupLocationDropdowns();
}

function displayCheckoutSummary() {
    const checkoutItems = document.getElementById('checkout-items');
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.product.name} × ${item.quantity}</span>
            <span>$${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    if (orderCalculation) {
        document.getElementById('checkout-subtotal').textContent = `$${orderCalculation.subtotal.toFixed(2)}`;
        document.getElementById('checkout-tax').textContent = `$${orderCalculation.tax.toFixed(2)}`;
        document.getElementById('checkout-shipping').textContent = orderCalculation.shipping === 0 ? 'FREE' : `$${orderCalculation.shipping.toFixed(2)}`;
        document.getElementById('checkout-discount').textContent = `-$${orderCalculation.discount.toFixed(2)}`;
        document.getElementById('checkout-total').textContent = `$${orderCalculation.total.toFixed(2)}`;
    }
}

function formatCardInputs() {
    const cardNumber = document.getElementById('card-number');
    const cardExpiry = document.getElementById('card-expiry');
    
    cardNumber.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    cardExpiry.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}

async function placeOrder() {
    // Validate form
    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;
    const phone = document.getElementById('user-phone').value;
    const address = document.getElementById('user-address').value;
    const country = document.getElementById('user-country').value;
    const state = document.getElementById('user-state').value;
    const city = document.getElementById('user-city').value;
    const zip = document.getElementById('user-zip').value;
    
    const cardNumber = document.getElementById('card-number').value;
    const cardName = document.getElementById('card-name').value;
    const cardExpiry = document.getElementById('card-expiry').value;
    const cardCvv = document.getElementById('card-cvv').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    if (!name || !email || !phone || !address || !country || !state || !city || !zip) {
        showNotification('❌ Please fill in all shipping details', 'error');
        return;
    }
    
    if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
        showNotification('❌ Please fill in all payment details', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/checkout/process`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: USER_ID,
                userDetails: { name, email, phone, address, city, state, zipCode: zip, country },
                paymentDetails: { paymentMethod, cardNumber, cardName, expiryDate: cardExpiry, cvv: cardCvv }
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            document.getElementById('transaction-id').textContent = result.transactionId;
            document.getElementById('order-id').textContent = result.orderId;
            document.getElementById('order-amount').textContent = `$${result.amount.toFixed(2)}`;
            document.getElementById('success-modal').style.display = 'flex';
            
            await loadCart();
            await loadProducts();
        }
    } catch (error) {
        console.error('Error placing order:', error);
        showNotification('❌ Failed to place order', 'error');
    }
}

function closeModal() {
    document.getElementById('success-modal').style.display = 'none';
    showOrders();
}

async function showOrders() {
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('checkout-section').style.display = 'none';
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
    document.getElementById('checkout-section').style.display = 'none';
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
initSlider();
loadProducts();
loadCart();
