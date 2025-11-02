# 🍽️ Feastia - Food Ordering Application

A complete full-stack food ordering web application with database integration for Indian cuisine. Built with Node.js, Express, SQLite, and vanilla JavaScript.

## ✨ Features

- 🍛 **Menu Management**: Browse South Indian, North Indian, and Dessert items
- 🛒 **Shopping Cart**: Add items, update quantities, and manage orders
- 📦 **Order Placement**: Complete checkout with customer details and payment options
- 👨‍💼 **Admin Panel**: View orders, manage status, and track revenue
- 💾 **Database Integration**: Persistent storage using SQLite
- 📱 **Responsive Design**: Beautiful, modern UI that works on all devices
- 🔐 **Admin Authentication**: Secure login system

## 🗂️ Project Structure

```
Feastia(Java Food ordering App)/
│
├── server.js              # Express backend server with API routes
├── package.json            # Node.js dependencies and scripts
├── feastia.db             # SQLite database (created automatically)
│
├── index.html             # Frontend HTML
├── styles.css             # Frontend styling
├── script.js              # Frontend JavaScript with API integration
│
├── src/                   # Source files (Java classes)
│   ├── Food.java
│   ├── SouthIndian.java
│   ├── NorthIndian.java
│   ├── Dessert.java
│   ├── Discount.java
│   └── FoodDriver.java
│
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

#### Step 1: Install Dependencies

Open a terminal/command prompt in the project root directory and run:

```bash
npm install
```

This will install all required packages:
- `express` - Web server framework
- `sqlite3` - SQLite database driver
- `cors` - Cross-Origin Resource Sharing middleware

#### Step 2: Start the Server

```bash
npm start
```

Or:

```bash
node server.js
```

You should see output like:

```
Connected to SQLite database
Default menu items inserted successfully

🚀 Feastia Food Ordering App Server is running!
📡 Server: http://localhost:3001
🌐 Frontend: http://localhost:3001
📊 API: http://localhost:3001/api
```

#### Step 3: Open the Application

Open your web browser and navigate to:

**http://localhost:3001**

That's it! Your food ordering app is now running with full database integration.

## 📋 Database Schema

The application automatically creates the following tables:

### `menu_items`
- `id` - Primary key
- `name` - Item name
- `description` - Item description
- `price` - Item price
- `category` - Category (south-indian, north-indian, dessert)
- `image_url` - Optional image URL
- `created_at` - Timestamp

### `orders`
- `id` - Primary key
- `customer_name` - Customer name
- `phone` - Customer phone number
- `address` - Delivery address
- `payment_method` - Payment method (upi, cod)
- `subtotal` - Subtotal amount
- `discount` - Discount amount (5%)
- `total` - Final total
- `status` - Order status (pending, preparing, ready, delivered, cancelled)
- `created_at` - Order timestamp
- `updated_at` - Last update timestamp

### `order_items`
- `id` - Primary key
- `order_id` - Foreign key to orders
- `menu_item_id` - Foreign key to menu_items
- `item_name` - Item name
- `price` - Item price at time of order
- `quantity` - Quantity ordered

### `admin_users`
- `id` - Primary key
- `username` - Admin username
- `password` - Admin password
- `created_at` - Account creation timestamp

## 🔌 API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=south-indian` - Get menu items by category
- `GET /api/menu/:id` - Get menu item by ID

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders?status=pending` - Get orders by status
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

### Admin
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/stats` - Get statistics (total orders, revenue, etc.)

## 👤 Admin Access

Default admin credentials:
- **Username:** `dhanya`
- **Password:** `sds`

You can change these by modifying the database or updating the server code.

## 🛠️ Development

### Running in Development Mode

The server runs in development mode by default. For production, consider:

1. Using environment variables for configuration
2. Adding proper error logging
3. Implementing rate limiting
4. Adding input validation and sanitization
5. Using HTTPS

### Customization

#### Adding Menu Items

Menu items can be added through the database or by modifying the `insertDefaultMenuItems()` function in `server.js`.

#### Changing Port

Edit the `PORT` constant in `server.js`:

```javascript
const PORT = 3001; // Change to your preferred port
```

#### Database Location

The database file (`feastia.db`) is created in the project root directory. You can change this by modifying the `dbPath` variable in `server.js`.

## 🐛 Troubleshooting

### Port Already in Use

If port 3001 is already in use, you'll see an error. Either:
1. Stop the application using that port
2. Change the port in `server.js`

### Database Errors

If you encounter database errors:
1. Delete `feastia.db` file
2. Restart the server (it will recreate the database)

### CORS Issues

If you see CORS errors when accessing the API:
- Ensure the server is running
- Check that the API base URL in `script.js` matches your server port

### API Connection Failed

If the frontend can't connect to the API:
1. Verify the server is running
2. Check the `API_BASE_URL` in `script.js`
3. Ensure both frontend and backend are on the same origin or CORS is properly configured

## 📝 Features Breakdown

### Customer Features
- ✅ Browse menu by category
- ✅ Add items to cart
- ✅ Update item quantities
- ✅ Remove items from cart
- ✅ View cart summary with discount
- ✅ Place orders with customer details
- ✅ Order confirmation with details

### Admin Features
- ✅ Secure login
- ✅ View all orders
- ✅ View statistics (total orders, revenue, pending orders)
- ✅ Track order status
- ✅ See detailed order information

## 🔒 Security Notes

⚠️ **Important**: This is a development/demo application. For production use:

1. Hash passwords (currently stored in plain text)
2. Use JWT or session-based authentication
3. Implement proper input validation
4. Use HTTPS
5. Add rate limiting
6. Sanitize user inputs
7. Implement proper error handling
8. Use environment variables for sensitive data

## 📦 Dependencies

### Production Dependencies
- **express** (^4.18.2) - Web framework
- **sqlite3** (^5.1.6) - Database driver
- **cors** (^2.8.5) - CORS middleware

## 🎯 Future Enhancements

- [ ] User authentication and registration
- [ ] Order tracking for customers
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Menu item images
- [ ] Order status updates via WebSocket
- [ ] Search functionality
- [ ] Filters and sorting
- [ ] Reviews and ratings

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 👥 Contributors

Feastia Development Team - Dhanya Sri S

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Enjoy your food ordering experience with Feastia! 🍽️✨**

