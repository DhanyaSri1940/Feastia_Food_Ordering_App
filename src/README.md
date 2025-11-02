# Feastia - Food Ordering App

A beautiful, modern food ordering website featuring authentic Indian cuisine from North to South India.

## Features

- 🍽️ **Beautiful UI/UX** - Modern, responsive design with smooth animations
- 🍛 **Menu Categories** - South Indian, North Indian, and Desserts
- 🛒 **Shopping Cart** - Add items, adjust quantities, and manage your order
- 💳 **Payment Options** - UPI and Cash on Delivery
- 👨‍💼 **Admin Panel** - View orders and manage the restaurant
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 💾 **Data Persistence** - Cart and orders are saved locally

## Menu Items

### South Indian
- Idli (₹50)
- Masala Dosa (₹120)
- Bisi Bele Bath (₹100)
- Pongal (₹60)
- Vada (₹55)
- Upma (₹65)

### North Indian
- Naan (₹90)
- Roti (₹70)
- Paneer Butter Masala (₹150)
- Chole Bhature (₹180)
- Dal Makhani (₹170)
- Aloo Paratha (₹95)

### Desserts
- Sweet Lassi (₹45)
- Salted Lassi (₹50)
- Mango Lassi (₹60)
- Cold Coffee (₹70)
- Gulab Jamun (₹75)

## Getting Started

### Option 1: Using Node.js (Recommended)

1. **Install Node.js** (if not already installed)
   - Download from [nodejs.org](https://nodejs.org/)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The website will automatically open at `http://localhost:3000`

### Option 2: Using Python

1. **Start a simple HTTP server**
   ```bash
   python -m http.server 3000
   ```

2. **Open your browser**
   - Navigate to `http://localhost:3000`

### Option 3: Direct File Opening

1. **Open index.html**
   - Simply double-click on `index.html` to open in your browser
   - Note: Some features may not work due to CORS restrictions

## Admin Access

- **Username:** `dhanya`
- **Password:** `sds`

## Features Overview

### Customer Features
- Browse menu by categories
- Add items to cart with quantity selection
- View cart with item details and pricing
- Apply 5% discount automatically
- Checkout with customer information
- Choose payment method (UPI or Cash on Delivery)
- Order confirmation with details

### Admin Features
- Login with secure credentials
- View total orders and revenue statistics
- See detailed order information
- Track order status
- View customer details and delivery addresses

## Technical Details

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Custom CSS with modern design patterns
- **Icons:** Font Awesome 6
- **Fonts:** Google Fonts (Poppins)
- **Storage:** LocalStorage for data persistence
- **Responsive:** Mobile-first design approach

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── package.json        # Node.js dependencies
├── README.md           # This file
└── src/                # Original Java backend files
    ├── Food.java
    ├── FoodDriver.java
    ├── NorthIndian.java
    ├── SouthIndian.java
    ├── Dessert.java
    └── Discount.java
```

## Customization

### Adding New Menu Items
1. Open `index.html`
2. Find the appropriate menu section
3. Add a new menu item div with the required data attributes
4. Update the JavaScript in `script.js` if needed

### Changing Colors and Styling
1. Open `styles.css`
2. Modify the CSS custom properties at the top
3. Update gradient colors and theme colors as needed

### Admin Credentials
1. Open `script.js`
2. Find the `ADMIN_USERNAME` and `ADMIN_PASSWORD` constants
3. Change them to your preferred credentials

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions, please contact:
- Email: info@feastia.com
- Phone: +91 98765 43210

---

**Enjoy your delicious Indian cuisine! 🍛✨**
