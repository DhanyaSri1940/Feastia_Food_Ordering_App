// API Configuration
const API_BASE_URL = 'http://localhost:3001/api';

// Global variables
let cart = [];
let orders = [];
let menuItems = [];
let menuItemsMap = {};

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

async function initializeApp() {
    // Load menu items from API
    await loadMenuItems();
    
    // Render menu items
    renderMenuItems();
    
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
    
    // Load saved cart from localStorage (for persistence across page reloads)
    loadSavedCart();
}

// Load menu items from API
async function loadMenuItems() {
    try {
        const response = await fetch(`${API_BASE_URL}/menu`);
        if (!response.ok) throw new Error('Failed to load menu items');
        
        menuItems = await response.json();
        
        // Create a map for quick lookup
        menuItemsMap = {};
        menuItems.forEach(item => {
            const key = item.name.toLowerCase().replace(/\s+/g, '-');
            menuItemsMap[key] = item;
        });
    } catch (error) {
        console.error('Error loading menu items:', error);
        showNotification('Failed to load menu. Using cached data.', 'error');
        // Fallback: keep existing static menu in HTML
    }
}

// Render menu items dynamically
function renderMenuItems() {
    if (menuItems.length === 0) return; // Keep static HTML if API fails
    
    const categories = {
        'south-indian': document.getElementById('south-indian-menu'),
        'north-indian': document.getElementById('north-indian-menu'),
        'dessert': document.getElementById('dessert-menu')
    };
    
    // Clear existing items
    Object.values(categories).forEach(container => {
        if (container) container.innerHTML = '';
    });
    
    // Render items by category
    menuItems.forEach(item => {
        const category = item.category.replace('_', '-');
        const container = categories[category];
        if (!container) return;
        
        const itemKey = item.name.toLowerCase().replace(/\s+/g, '-');
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.setAttribute('data-item', itemKey);
        menuItem.setAttribute('data-item-id', item.id);
        menuItem.setAttribute('data-price', item.price);
        
        menuItem.innerHTML = `
            <div class="item-image">
                <i class="fas fa-circle"></i>
            </div>
            <div class="item-info">
                <h3>${item.name}</h3>
                <p>${item.description || ''}</p>
                <div class="item-price">₹${item.price}</div>
            </div>
            <button class="add-to-cart-btn">
                <i class="fas fa-plus"></i>
            </button>
        `;
        
        container.appendChild(menuItem);
    });
    
    // Re-attach event listeners for new items
    setupCartFunctionality();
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
            const targetMenu = document.getElementById(`${category}-menu`);
            if (targetMenu) {
                targetMenu.classList.remove('hidden');
            }
        });
    });
}

// Cart functionality setup
function setupCartFunctionality() {
    // Remove old listeners by cloning elements
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        // Remove old listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        // Add new listener
        newBtn.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.getAttribute('data-item');
            const itemId = menuItem.getAttribute('data-item-id');
            const itemPrice = parseFloat(menuItem.getAttribute('data-price'));
            
            addToCart(itemName, itemPrice, itemId);
        });
    });
    
    // Cart modal events
    if (cartBtn) cartBtn.addEventListener('click', openCartModal);
    if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckoutModal);
    
    // Clear cart
    const clearCartBtn = document.getElementById('clearCart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
}

// Add item to cart
function addToCart(itemName, price, itemId = null) {
    const existingItem = cart.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    saveCartToLocalStorage();
    showNotification(`${formatItemName(itemName)} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    if (!cartCount) return;
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items in modal
    if (!cartItems) return;
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        if (checkoutBtn) checkoutBtn.disabled = false;
        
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
    saveCartToLocalStorage();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    saveCartToLocalStorage();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountPercent = 5; // 5% discount
    const discount = subtotal * (discountPercent / 100);
    const total = subtotal - discount;
    
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    if (discountEl) discountEl.textContent = `-₹${discount.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartDisplay();
    saveCartToLocalStorage();
    showNotification('Cart cleared!');
}

// Modal functionality setup
function setupModalFunctionality() {
    // Cart modal
    const closeCartBtn = document.getElementById('closeCart');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartModal);
    
    // Checkout modal
    const closeCheckoutBtn = document.getElementById('closeCheckout');
    const cancelCheckoutBtn = document.getElementById('cancelCheckout');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    
    if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    if (cancelCheckoutBtn) cancelCheckoutBtn.addEventListener('click', closeCheckoutModal);
    if (placeOrderBtn) placeOrderBtn.addEventListener('click', placeOrder);
    
    // Order confirmation modal
    const closeOrderConfirmBtn = document.getElementById('closeOrderConfirm');
    if (closeOrderConfirmBtn) closeOrderConfirmBtn.addEventListener('click', closeOrderConfirmModal);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

// Open cart modal
function openCartModal() {
    if (cartModal) cartModal.style.display = 'block';
    updateCartDisplay();
}

// Close cart modal
function closeCartModal() {
    if (cartModal) cartModal.style.display = 'none';
}

// Open checkout modal
function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    closeCartModal();
    if (checkoutModal) checkoutModal.style.display = 'block';
}

// Close checkout modal
function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.style.display = 'none';
}

// Place order - Now uses API
async function placeOrder() {
    const form = document.getElementById('checkoutForm');
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Show loading state
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const originalText = placeOrderBtn.textContent;
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = 'Placing Order...';
    
    try {
        // Prepare order data
        const orderData = {
            customerName: formData.get('customerName'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            paymentMethod: formData.get('payment'),
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            }))
        };
        
        // Send order to API
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to place order');
        }
        
        const order = await response.json();
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        saveCartToLocalStorage();
        
        // Close checkout modal
        closeCheckoutModal();
        
        // Show order confirmation
        showOrderConfirmation(order);
        
        // Reset form
        form.reset();
        
        showNotification('Order placed successfully!', 'success');
    } catch (error) {
        console.error('Error placing order:', error);
        showNotification('Failed to place order. Please try again.', 'error');
    } finally {
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = originalText;
    }
}

// Show order confirmation
function showOrderConfirmation(order) {
    const orderDetails = document.getElementById('orderDetails');
    if (!orderDetails) return;
    
    const orderDate = new Date(order.created_at || order.timestamp || Date.now());
    
    orderDetails.innerHTML = `
        <h4>Order #${order.id}</h4>
        <p><strong>Customer:</strong> ${order.customer_name || order.customerName}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Payment:</strong> ${(order.payment_method || order.paymentMethod).toUpperCase()}</p>
        <p><strong>Items:</strong> ${(order.items || []).map(item => `${formatItemName(item.item_name || item.name)} x${item.quantity}`).join(', ')}</p>
        <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <p><strong>Time:</strong> ${orderDate.toLocaleString()}</p>
    `;
    
    if (orderConfirmModal) orderConfirmModal.style.display = 'block';
}

// Close order confirmation modal
function closeOrderConfirmModal() {
    if (orderConfirmModal) orderConfirmModal.style.display = 'none';
}

// Admin functionality setup
function setupAdminFunctionality() {
    if (adminBtn) adminBtn.addEventListener('click', openAdminModal);
    
    const closeAdminBtn = document.getElementById('closeAdmin');
    if (closeAdminBtn) closeAdminBtn.addEventListener('click', closeAdminModal);
    
    // Admin form submission - Now uses API
    const adminForm = document.getElementById('adminForm');
    if (adminForm) {
        adminForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const username = formData.get('username');
            const password = formData.get('password');
            
            try {
                const response = await fetch(`${API_BASE_URL}/admin/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });
                
                if (!response.ok) {
                    throw new Error('Invalid credentials');
                }
                
                closeAdminModal();
                await showAdminPanel();
                showNotification('Admin login successful!', 'success');
            } catch (error) {
                showNotification('Invalid credentials!', 'error');
            }
        });
    }
}

// Open admin modal
function openAdminModal() {
    if (adminModal) adminModal.style.display = 'block';
}

// Close admin modal
function closeAdminModal() {
    if (adminModal) adminModal.style.display = 'none';
}

// Show admin panel - Now loads data from API
async function showAdminPanel() {
    try {
        // Fetch statistics and orders
        const [statsResponse, ordersResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/admin/stats`),
            fetch(`${API_BASE_URL}/orders`)
        ]);
        
        if (!statsResponse.ok || !ordersResponse.ok) {
            throw new Error('Failed to load admin data');
        }
        
        const stats = await statsResponse.json();
        const allOrders = await ordersResponse.json();
        
        const adminPanel = createAdminPanel(stats, allOrders);
        document.body.appendChild(adminPanel);
    } catch (error) {
        console.error('Error loading admin data:', error);
        showNotification('Failed to load admin panel', 'error');
    }
}

// Create admin panel
function createAdminPanel(stats, orders) {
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
                        <h3>${stats.total_orders || 0}</h3>
                        <p>Total Orders</p>
                    </div>
                    <div class="stat-card">
                        <h3>₹${(stats.total_revenue || 0).toFixed(2)}</h3>
                        <p>Total Revenue</p>
                    </div>
                    <div class="stat-card">
                        <h3>${stats.pending_orders || 0}</h3>
                        <p>Pending Orders</p>
                    </div>
                    <div class="stat-card">
                        <h3>${stats.delivered_orders || 0}</h3>
                        <p>Delivered Orders</p>
                    </div>
                </div>
                <div class="orders-list">
                    <h3>Recent Orders</h3>
                    <div class="orders-container" id="ordersContainer">
                        ${renderOrdersList(orders)}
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
function renderOrdersList(orders) {
    if (!orders || orders.length === 0) {
        return '<p style="text-align: center; color: #666; padding: 2rem;">No orders yet</p>';
    }
    
    return orders.map(order => {
        const orderDate = new Date(order.created_at || order.timestamp || Date.now());
        const itemsList = (order.items || []).map(item => 
            `${formatItemName(item.item_name || item.name)} (${item.quantity})`
        ).join(', ');
        
        return `
            <div class="order-item">
                <h4>Order #${order.id}</h4>
                <p><strong>Customer:</strong> ${order.customer_name || order.customerName}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Items:</strong> ${itemsList}</p>
                <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <p><strong>Time:</strong> ${orderDate.toLocaleString()}</p>
            </div>
        `;
    }).join('');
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
    const menuSection = document.getElementById('menu');
    if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Cart persistence (localStorage for cart only)
function saveCartToLocalStorage() {
    localStorage.setItem('feastiaCart', JSON.stringify(cart));
}

function loadSavedCart() {
    const savedCart = localStorage.getItem('feastiaCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartDisplay();
        } catch (e) {
            console.error('Error loading cart:', e);
        }
    }
}

// Initialize cart display on page load
window.addEventListener('load', function() {
    updateCartDisplay();
});
