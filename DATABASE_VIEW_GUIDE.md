# 📊 How to View Database Data - Complete Guide

## Method 1: Using the Database Viewer Script ✅ (Easiest)

**In VSCode Terminal:**
```bash
node view-database.js
```

This shows:
- ✅ All menu items with prices and categories
- ✅ All orders with customer details
- ✅ Order items for each order
- ✅ Statistics (total orders, revenue, pending orders)
- ✅ Admin users

---

## Method 2: Using VSCode SQLite Extension

### Step 1: Install Extension
1. Open Extensions in VSCode (`Ctrl + Shift + X`)
2. Search for: **"SQLite Viewer"** by Florian Klampfer
3. Click **Install**

### Step 2: View Database
1. In VSCode file explorer, find `feastia.db`
2. **Right-click** on `feastia.db`
3. Select **"Open Database"** or **"Open with SQLite Viewer"**
4. Browse tables in the sidebar

### Step 3: Run Queries
You can run SQL queries directly:
```sql
-- View all menu items
SELECT * FROM menu_items;

-- View all orders
SELECT * FROM orders;

-- View order with items
SELECT o.*, oi.item_name, oi.quantity, oi.price
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE o.id = 1;
```

---

## Method 3: Using Online SQLite Viewer

1. Go to: https://sqliteviewer.app/
2. Click **"Choose File"**
3. Select `feastia.db` from your project
4. Browse tables and run queries

---

## Method 4: Using Command Line SQLite

If you have SQLite installed:

```bash
# Open database
sqlite3 feastia.db

# View tables
.tables

# View menu items
SELECT * FROM menu_items;

# View orders
SELECT * FROM orders;

# View statistics
SELECT 
    COUNT(*) as total_orders,
    SUM(total) as revenue
FROM orders;

# Exit
.quit
```

---

## Method 5: Direct API Access

You can also view data through the API (when server is running):

### View Menu Items:
```
http://localhost:3001/api/menu
```

### View All Orders:
```
http://localhost:3001/api/orders
```

### View Statistics:
```
http://localhost:3001/api/admin/stats
```

---

## 📋 Common SQL Queries

### View All Menu Items by Category:
```sql
SELECT * FROM menu_items 
WHERE category = 'south-indian';
```

### View Orders with Customer Names:
```sql
SELECT id, customer_name, phone, total, status, created_at
FROM orders
ORDER BY created_at DESC;
```

### View Order Details with Items:
```sql
SELECT 
    o.id as order_id,
    o.customer_name,
    o.total,
    oi.item_name,
    oi.quantity,
    oi.price
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
WHERE o.id = 1;
```

### Calculate Revenue by Category:
```sql
SELECT 
    mi.category,
    COUNT(oi.id) as items_sold,
    SUM(oi.price * oi.quantity) as revenue
FROM order_items oi
JOIN menu_items mi ON oi.menu_item_id = mi.id
GROUP BY mi.category;
```

### View Recent Orders:
```sql
SELECT 
    id,
    customer_name,
    total,
    status,
    created_at
FROM orders
ORDER BY created_at DESC
LIMIT 10;
```

---

## 🔍 Database File Location

**Database Location:**
```
E:\Feastia(Java Food ordering App)\feastia.db
```

**File Properties:**
- Format: SQLite 3
- Size: Varies based on data
- Auto-created: Yes (on first server start)

---

## 📊 Database Schema

### Tables:
1. **menu_items** - Food items
   - id, name, description, price, category
   
2. **orders** - Customer orders
   - id, customer_name, phone, address, payment_method, total, status
   
3. **order_items** - Items in each order
   - id, order_id, menu_item_id, item_name, price, quantity
   
4. **admin_users** - Admin accounts
   - id, username, password

---

## 💡 Tips

1. **Backup Database:** Copy `feastia.db` before making changes
2. **View in Browser:** Use API endpoints for quick checks
3. **Export Data:** Use SQL queries to export specific data
4. **Check Integrity:** Run `PRAGMA integrity_check;` in SQLite

---

## ✅ Quick Reference

| Method | Command | Best For |
|--------|---------|----------|
| Script | `node view-database.js` | Quick overview |
| VSCode Extension | Right-click .db file | Visual browsing |
| Online Viewer | Upload to sqliteviewer.app | No installation |
| Command Line | `sqlite3 feastia.db` | Advanced queries |
| API | `http://localhost:3001/api/menu` | Real-time data |

---

**Choose the method that works best for you!** 🎯

