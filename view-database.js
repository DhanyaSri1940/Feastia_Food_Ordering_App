// Database Viewer Script
// Run this to view all data in the database: node view-database.js

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'feastia.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err.message);
        console.log('\n💡 Make sure the server has run at least once to create the database.');
        process.exit(1);
    } else {
        console.log('✅ Connected to database: feastia.db\n');
        viewDatabase();
    }
});

function viewDatabase() {
    console.log('='.repeat(60));
    console.log('📊 FEASTIA DATABASE VIEWER');
    console.log('='.repeat(60));
    console.log();

    // View Menu Items
    console.log('🍽️  MENU ITEMS:');
    console.log('-'.repeat(60));
    db.all('SELECT * FROM menu_items ORDER BY category, name', (err, rows) => {
        if (err) {
            console.error('Error:', err.message);
        } else {
            if (rows.length === 0) {
                console.log('No menu items found.');
            } else {
                rows.forEach((item, index) => {
                    console.log(`${index + 1}. ${item.name.padEnd(25)} ₹${item.price.toString().padStart(6)} [${item.category}]`);
                    console.log(`   ${item.description || 'No description'}`);
                });
            }
        }
        console.log();
        
        // View Orders
        console.log('📦 ORDERS:');
        console.log('-'.repeat(60));
        db.all('SELECT * FROM orders ORDER BY created_at DESC LIMIT 10', (err, orders) => {
            if (err) {
                console.error('Error:', err.message);
            } else {
                if (orders.length === 0) {
                    console.log('No orders found.');
                } else {
                    orders.forEach((order, index) => {
                        console.log(`\nOrder #${order.id}:`);
                        console.log(`  Customer: ${order.customer_name}`);
                        console.log(`  Phone: ${order.phone}`);
                        console.log(`  Total: ₹${order.total.toFixed(2)}`);
                        console.log(`  Status: ${order.status}`);
                        console.log(`  Date: ${order.created_at}`);
                        
                        // Get order items
                        db.all('SELECT * FROM order_items WHERE order_id = ?', [order.id], (err, items) => {
                            if (!err && items.length > 0) {
                                console.log(`  Items:`);
                                items.forEach(item => {
                                    console.log(`    - ${item.item_name} x${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`);
                                });
                            }
                        });
                    });
                }
            }
            console.log();
            
            // View Statistics
            console.log('📊 STATISTICS:');
            console.log('-'.repeat(60));
            db.get(`SELECT 
                COUNT(*) as total_orders,
                SUM(total) as total_revenue,
                COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
                COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders
            FROM orders`, (err, stats) => {
                if (err) {
                    console.error('Error:', err.message);
                } else {
                    console.log(`Total Orders:     ${stats.total_orders || 0}`);
                    console.log(`Total Revenue:    ₹${(stats.total_revenue || 0).toFixed(2)}`);
                    console.log(`Pending Orders:   ${stats.pending_orders || 0}`);
                    console.log(`Delivered:       ${stats.delivered_orders || 0}`);
                }
                console.log();
                
                // View Admin Users
                console.log('👤 ADMIN USERS:');
                console.log('-'.repeat(60));
                db.all('SELECT id, username, created_at FROM admin_users', (err, users) => {
                    if (err) {
                        console.error('Error:', err.message);
                    } else {
                        if (users.length === 0) {
                            console.log('No admin users found.');
                        } else {
                            users.forEach(user => {
                                console.log(`ID: ${user.id} | Username: ${user.username} | Created: ${user.created_at}`);
                            });
                        }
                    }
                    console.log();
                    console.log('='.repeat(60));
                    console.log('✅ Database view complete!');
                    console.log('='.repeat(60));
                    db.close();
                });
            });
        });
    });
}
