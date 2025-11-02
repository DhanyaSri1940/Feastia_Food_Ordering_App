// Global variables
let cart = [];
let orders = [];
let isFirstOrder = true;
const ADMIN_USERNAME = "dhanya";
const ADMIN_PASSWORD = "sds";

// DOM elements
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const orderConfirmModal = document.getElementById('orderConfirmModal');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Event listeners for navigation
    setupNavigation();
    
    // Event listeners for menu categories
    setupMenuCategories();
    
    // Event listeners for cart functionality
    setupCartFunctionality();
    
    // Event listeners for modals
    setupModalFunctionality();
    
    // Event listeners for admin functionality
    setupAdminFunctionality();
    
    // Load saved data
    loadSavedData();
}

// Navigation setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Menu categories setup
function setupMenuCategories() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuGrids = document.querySelectorAll('.menu-grid');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding menu
            menuGrids.forEach(grid => {
                grid.classList.add('hidden');
            });
            document.getElementById(`${category}-menu`).classList.remove('hidden');
        });
    });
}

// Cart functionality setup
function setupCartFunctionality() {
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.getAttribute('data-item');
            const itemPrice = parseFloat(menuItem.getAttribute('data-price'));
            
            addToCart(itemName, itemPrice);
        });
    });
    
    // Cart modal events
    cartBtn.addEventListener('click', openCartModal);
    checkoutBtn.addEventListener('click', openCheckoutModal);
    
    // Clear cart
    document.getElementById('clearCart').addEventListener('click', clearCart);
}

// Add item to cart
function addToCart(itemName, price) {
    const existingItem = cart.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${itemName} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items in modal
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${formatItemName(item.name)}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update cart summary
    updateCartSummary();
}

// Update item quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCartDisplay();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountPercent = 5; // 5% discount
    const discount = subtotal * (discountPercent / 100);
    const total = subtotal - discount;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('discount').textContent = `-₹${discount.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartDisplay();
    showNotification('Cart cleared!');
}

// Modal functionality setup
function setupModalFunctionality() {
    // Cart modal
    document.getElementById('closeCart').addEventListener('click', closeCartModal);
    
    // Checkout modal
    document.getElementById('closeCheckout').addEventListener('click', closeCheckoutModal);
    document.getElementById('cancelCheckout').addEventListener('click', closeCheckoutModal);
    document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);
    
    // Order confirmation modal
    document.getElementById('closeOrderConfirm').addEventListener('click', closeOrderConfirmModal);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

// Open cart modal
function openCartModal() {
    cartModal.style.display = 'block';
    updateCartDisplay();
}

// Close cart modal
function closeCartModal() {
    cartModal.style.display = 'none';
}

// Open checkout modal
function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    closeCartModal();
    checkoutModal.style.display = 'block';
}

// Close checkout modal
function closeCheckoutModal() {
    checkoutModal.style.display = 'none';
}

// Place order
function placeOrder() {
    const form = document.getElementById('checkoutForm');
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Create order
    const order = {
        id: Date.now(),
        customerName: formData.get('customerName'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        paymentMethod: formData.get('payment'),
        items: [...cart],
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        discount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.05,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.95,
        status: 'pending',
        timestamp: new Date().toISOString()
    };
    
    // Add to orders
    orders.push(order);
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    // Close checkout modal
    closeCheckoutModal();
    
    // Show order confirmation
    showOrderConfirmation(order);
    
    // Save data
    saveData();
}

// Show order confirmation
function showOrderConfirmation(order) {
    const orderDetails = document.getElementById('orderDetails');
    orderDetails.innerHTML = `
        <h4>Order #${order.id}</h4>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Payment:</strong> ${order.paymentMethod.toUpperCase()}</p>
        <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
        <p><strong>Status:</strong> ${order.status}</p>
    `;
    
    orderConfirmModal.style.display = 'block';
}

// Close order confirmation modal
function closeOrderConfirmModal() {
    orderConfirmModal.style.display = 'none';
}

// Admin functionality setup
function setupAdminFunctionality() {
    adminBtn.addEventListener('click', openAdminModal);
    document.getElementById('closeAdmin').addEventListener('click', closeAdminModal);
    
    // Admin form submission
    document.getElementById('adminForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const username = formData.get('username');
        const password = formData.get('password');
        
        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            closeAdminModal();
            showAdminPanel();
        } else {
            showNotification('Invalid credentials!', 'error');
        }
    });
}

// Open admin modal
function openAdminModal() {
    adminModal.style.display = 'block';
}

// Close admin modal
function closeAdminModal() {
    adminModal.style.display = 'none';
}

// Show admin panel
function showAdminPanel() {
    const adminPanel = createAdminPanel();
    document.body.appendChild(adminPanel);
}

// Create admin panel
function createAdminPanel() {
    const panel = document.createElement('div');
    panel.className = 'admin-panel';
    panel.innerHTML = `
        <div class="admin-panel-content">
            <div class="admin-header">
                <h2>Admin Panel</h2>
                <button class="close-admin-btn" onclick="closeAdminPanel()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="admin-body">
                <div class="admin-stats">
                    <div class="stat-card">
                        <h3>${orders.length}</h3>
                        <p>Total Orders</p>
                    </div>
                    <div class="stat-card">
                        <h3>₹${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}</h3>
                        <p>Total Revenue</p>
                    </div>
                    <div class="stat-card">
                        <h3>${orders.filter(order => order.status === 'pending').length}</h3>
                        <p>Pending Orders</p>
                    </div>
                </div>
                <div class="orders-list">
                    <h3>Recent Orders</h3>
                    <div class="orders-container" id="ordersContainer">
                        ${renderOrdersList()}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add admin panel styles
    const style = document.createElement('style');
    style.textContent = `
        .admin-panel {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 3000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .admin-panel-content {
            background: white;
            border-radius: 15px;
            width: 90%;
            max-width: 1000px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        .admin-header {
            background: linear-gradient(45deg, #ff6b35, #f7931e);
            color: white;
            padding: 1.5rem;
            border-radius: 15px 15px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .admin-body {
            padding: 2rem;
        }
        .admin-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        .stat-card {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 10px;
            text-align: center;
        }
        .stat-card h3 {
            font-size: 2rem;
            color: #ff6b35;
            margin-bottom: 0.5rem;
        }
        .orders-list h3 {
            margin-bottom: 1rem;
            color: #333;
        }
        .order-item {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            border-left: 4px solid #ff6b35;
        }
        .order-item h4 {
            color: #333;
            margin-bottom: 0.5rem;
        }
        .order-item p {
            margin: 0.25rem 0;
            color: #666;
        }
        .close-admin-btn {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        .close-admin-btn:hover {
            background: rgba(255,255,255,0.2);
        }
    `;
    document.head.appendChild(style);
    
    return panel;
}

// Render orders list
function renderOrdersList() {
    if (orders.length === 0) {
        return '<p style="text-align: center; color: #666; padding: 2rem;">No orders yet</p>';
    }
    
    return orders.map(order => `
        <div class="order-item">
            <h4>Order #${order.id}</h4>
            <p><strong>Customer:</strong> ${order.customerName}</p>
            <p><strong>Phone:</strong> ${order.phone}</p>
            <p><strong>Items:</strong> ${order.items.map(item => `${item.name} (${item.quantity})`).join(', ')}</p>
            <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Time:</strong> ${new Date(order.timestamp).toLocaleString()}</p>
        </div>
    `).join('');
}

// Close admin panel
function closeAdminPanel() {
    const adminPanel = document.querySelector('.admin-panel');
    if (adminPanel) {
        adminPanel.remove();
    }
}

// Utility functions
function formatItemName(itemName) {
    return itemName.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 4000;
            animation: slideIn 0.3s ease;
        }
        .notification.success {
            background: #28a745;
        }
        .notification.error {
            background: #dc3545;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Data persistence
function saveData() {
    localStorage.setItem('foodOrderingCart', JSON.stringify(cart));
    localStorage.setItem('foodOrderingOrders', JSON.stringify(orders));
    localStorage.setItem('foodOrderingFirstOrder', JSON.stringify(isFirstOrder));
}

function loadSavedData() {
    const savedCart = localStorage.getItem('foodOrderingCart');
    const savedOrders = localStorage.getItem('foodOrderingOrders');
    const savedFirstOrder = localStorage.getItem('foodOrderingFirstOrder');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
    
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
    
    if (savedFirstOrder) {
        isFirstOrder = JSON.parse(savedFirstOrder);
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Initialize cart display on page load
window.addEventListener('load', function() {
    updateCartDisplay();
});
