const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files

// Database setup
const dbPath = path.join(__dirname, 'feastia.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    // Menu Items Table
    db.run(`CREATE TABLE IF NOT EXISTS menu_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        category TEXT NOT NULL,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating menu_items table:', err.message);
        } else {
            // Insert default menu items if table is empty
            db.get('SELECT COUNT(*) as count FROM menu_items', (err, row) => {
                if (row.count === 0) {
                    insertDefaultMenuItems();
                }
            });
        }
    });

    // Orders Table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        address TEXT NOT NULL,
        payment_method TEXT NOT NULL,
        subtotal REAL NOT NULL,
        discount REAL NOT NULL,
        total REAL NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating orders table:', err.message);
        }
    });

    // Order Items Table
    db.run(`CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        menu_item_id INTEGER NOT NULL,
        item_name TEXT NOT NULL,
        price REAL NOT NULL,
        quantity INTEGER NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
    )`, (err) => {
        if (err) {
            console.error('Error creating order_items table:', err.message);
        }
    });

    // Admin Users Table
    db.run(`CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating admin_users table:', err.message);
        } else {
            // Insert default admin user
            db.get('SELECT COUNT(*) as count FROM admin_users', (err, row) => {
                if (row.count === 0) {
                    db.run(`INSERT INTO admin_users (username, password) VALUES (?, ?)`, 
                        ['dhanya', 'sds'], (err) => {
                            if (err) {
                                console.error('Error inserting admin user:', err.message);
                            }
                        });
                }
            });
        }
    });
}

// Insert default menu items
function insertDefaultMenuItems() {
    const menuItems = [
        // South Indian
        { name: 'Idli', description: 'Soft steamed rice cakes', price: 50, category: 'south-indian' },
        { name: 'Masala Dosa', description: 'Crispy crepe with spiced potato', price: 120, category: 'south-indian' },
        { name: 'Bisi Bele Bath', description: 'Spicy rice and lentil dish', price: 100, category: 'south-indian' },
        { name: 'Pongal', description: 'Savory rice and lentil porridge', price: 60, category: 'south-indian' },
        { name: 'Vada', description: 'Deep-fried lentil fritters', price: 55, category: 'south-indian' },
        { name: 'Upma', description: 'Semolina porridge with vegetables', price: 65, category: 'south-indian' },
        // North Indian
        { name: 'Naan', description: 'Soft leavened flatbread', price: 90, category: 'north-indian' },
        { name: 'Roti', description: 'Whole wheat flatbread', price: 70, category: 'north-indian' },
        { name: 'Paneer Butter Masala', description: 'Cottage cheese in rich tomato gravy', price: 150, category: 'north-indian' },
        { name: 'Chole Bhature', description: 'Chickpea curry with fried bread', price: 180, category: 'north-indian' },
        { name: 'Dal Makhani', description: 'Rich black lentil curry', price: 170, category: 'north-indian' },
        { name: 'Aloo Paratha', description: 'Stuffed potato flatbread', price: 95, category: 'north-indian' },
        // Desserts
        { name: 'Sweet Lassi', description: 'Sweet yogurt drink', price: 45, category: 'dessert' },
        { name: 'Salted Lassi', description: 'Savory yogurt drink', price: 50, category: 'dessert' },
        { name: 'Mango Lassi', description: 'Mango flavored yogurt drink', price: 60, category: 'dessert' },
        { name: 'Cold Coffee', description: 'Iced coffee with milk', price: 70, category: 'dessert' },
        { name: 'Gulab Jamun', description: 'Sweet milk dumplings in syrup', price: 75, category: 'dessert' }
    ];

    const stmt = db.prepare(`INSERT INTO menu_items (name, description, price, category) 
                            VALUES (?, ?, ?, ?)`);
    
    menuItems.forEach(item => {
        stmt.run(item.name, item.description, item.price, item.category);
    });
    
    stmt.finalize((err) => {
        if (err) {
            console.error('Error inserting menu items:', err.message);
        } else {
            console.log('Default menu items inserted successfully');
        }
    });
}

// API Routes

// Get all menu items
app.get('/api/menu', (req, res) => {
    const { category } = req.query;
    let query = 'SELECT * FROM menu_items';
    let params = [];

    if (category) {
        query += ' WHERE category = ?';
        params.push(category);
    }

    query += ' ORDER BY category, name';

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// Get menu item by ID
app.get('/api/menu/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM menu_items WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!row) {
            res.status(404).json({ error: 'Menu item not found' });
        } else {
            res.json(row);
        }
    });
});

// Create new order
app.post('/api/orders', (req, res) => {
    const { customerName, phone, address, paymentMethod, items } = req.body;

    if (!customerName || !phone || !address || !paymentMethod || !items || items.length === 0) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * 0.05; // 5% discount
    const total = subtotal - discount;

    // Insert order
    db.run(`INSERT INTO orders (customer_name, phone, address, payment_method, subtotal, discount, total)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [customerName, phone, address, paymentMethod, subtotal, discount, total],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                const orderId = this.lastID;

                // Insert order items
                const stmt = db.prepare(`INSERT INTO order_items (order_id, menu_item_id, item_name, price, quantity)
                                        VALUES (?, ?, ?, ?, ?)`);
                
                items.forEach(item => {
                    stmt.run(orderId, item.id || null, item.name, item.price, item.quantity);
                });

                stmt.finalize((err) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                    } else {
                        // Get complete order details
                        db.get(`SELECT * FROM orders WHERE id = ?`, [orderId], (err, order) => {
                            if (err) {
                                res.status(500).json({ error: err.message });
                            } else {
                                db.all(`SELECT * FROM order_items WHERE order_id = ?`, [orderId], (err, orderItems) => {
                                    if (err) {
                                        res.status(500).json({ error: err.message });
                                    } else {
                                        res.status(201).json({
                                            ...order,
                                            items: orderItems
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
});

// Get all orders (for admin)
app.get('/api/orders', (req, res) => {
    const { status } = req.query;
    let query = `SELECT o.*, 
                 GROUP_CONCAT(oi.item_name || ' x' || oi.quantity) as items_summary
                 FROM orders o
                 LEFT JOIN order_items oi ON o.id = oi.order_id
                 GROUP BY o.id`;
    let params = [];

    if (status) {
        query = `SELECT o.*, 
                 GROUP_CONCAT(oi.item_name || ' x' || oi.quantity) as items_summary
                 FROM orders o
                 LEFT JOIN order_items oi ON o.id = oi.order_id
                 WHERE o.status = ?
                 GROUP BY o.id`;
        params.push(status);
    }

    query += ' ORDER BY o.created_at DESC';

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            // Get full order items for each order
            const orderPromises = rows.map(row => {
                return new Promise((resolve, reject) => {
                    db.all('SELECT * FROM order_items WHERE order_id = ?', [row.id], (err, items) => {
                        if (err) {
                            reject(err);
                        } else {
                            resolve({ ...row, items });
                        }
                    });
                });
            });

            Promise.all(orderPromises)
                .then(orders => res.json(orders))
                .catch(err => res.status(500).json({ error: err.message }));
        }
    });
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    
    db.get('SELECT * FROM orders WHERE id = ?', [id], (err, order) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!order) {
            res.status(404).json({ error: 'Order not found' });
        } else {
            db.all('SELECT * FROM order_items WHERE order_id = ?', [id], (err, items) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                } else {
                    res.json({ ...order, items });
                }
            });
        }
    });
});

// Update order status (for admin)
app.patch('/api/orders/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['pending', 'preparing', 'ready', 'delivered', 'cancelled'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
    }

    db.run('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [status, id], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (this.changes === 0) {
                res.status(404).json({ error: 'Order not found' });
            } else {
                db.get('SELECT * FROM orders WHERE id = ?', [id], (err, order) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                    } else {
                        res.json(order);
                    }
                });
            }
        });
});

// Admin authentication
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password required' });
    }

    db.get('SELECT * FROM admin_users WHERE username = ? AND password = ?',
        [username, password], (err, user) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (!user) {
                res.status(401).json({ error: 'Invalid credentials' });
            } else {
                res.json({ message: 'Login successful', user: { id: user.id, username: user.username } });
            }
        });
});

// Get statistics (for admin)
app.get('/api/admin/stats', (req, res) => {
    db.get(`SELECT 
                COUNT(*) as total_orders,
                SUM(total) as total_revenue,
                COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
                COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders
            FROM orders`, (err, stats) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(stats);
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Feastia Food Ordering App Server is running!`);
    console.log(`📡 Server: http://localhost:${PORT}`);
    console.log(`🌐 Frontend: http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('\nDatabase connection closed');
        }
        process.exit(0);
    });
});

