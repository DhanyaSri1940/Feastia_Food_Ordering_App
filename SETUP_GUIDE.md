# 🚀 Quick Setup Guide - Feastia Food Ordering App

## Step-by-Step Instructions

### Prerequisites Check

Before starting, make sure you have:
- ✅ **Node.js** installed (v14 or higher)
- ✅ **npm** (comes with Node.js automatically)

**Check if Node.js is installed:**
Open Command Prompt or PowerShell and run:
```bash
node --version
npm --version
```

If you get version numbers, you're good to go! If not, download Node.js from [https://nodejs.org/](https://nodejs.org/)

---

## 🎯 Method 1: Using Batch Script (Windows - Easiest)

1. **Double-click** `start-server.bat` file
2. Wait for dependencies to install (first time only)
3. Server will start automatically
4. Open browser to **http://localhost:3001**

---

## 🎯 Method 2: Manual Setup (All Platforms)

### Step 1: Open Terminal
- **Windows**: Press `Win + R`, type `cmd` or `powershell`, press Enter
- **Mac/Linux**: Open Terminal

### Step 2: Navigate to Project Directory

```bash
cd "E:\Feastia(Java Food ordering App)"
```

*(Replace with your actual project path)*

### Step 3: Install Dependencies

```bash
npm install
```

This will install:
- Express (web server)
- SQLite3 (database)
- CORS (for API access)

**Expected output:**
```
added 50 packages in 10s
```

### Step 4: Start the Server

```bash
npm start
```

**Expected output:**
```
Connected to SQLite database
Default menu items inserted successfully

🚀 Feastia Food Ordering App Server is running!
📡 Server: http://localhost:3001
🌐 Frontend: http://localhost:3001
📊 API: http://localhost:3001/api
```

### Step 5: Open in Browser

Open your web browser and go to:
**http://localhost:3001**

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Server starts without errors
- [ ] Browser opens to the app homepage
- [ ] Menu items are displayed
- [ ] Can add items to cart
- [ ] Can place an order
- [ ] Admin login works (username: `dhanya`, password: `sds`)
- [ ] Admin panel shows statistics

---

## 🛑 Stopping the Server

Press `Ctrl + C` in the terminal/command prompt where the server is running.

---

## 🐛 Troubleshooting

### Problem: "npm is not recognized"
**Solution:** Node.js is not installed. Download from [nodejs.org](https://nodejs.org/)

### Problem: "Port 3001 already in use"
**Solution:** 
- Close other applications using port 3001, OR
- Edit `server.js` and change `const PORT = 3001;` to a different port (e.g., 3002)

### Problem: "Cannot find module"
**Solution:** Run `npm install` again

### Problem: Database errors
**Solution:** 
- Delete `feastia.db` file
- Restart server (database will be recreated)

### Problem: "CORS errors in browser"
**Solution:** 
- Ensure server is running
- Check browser console for actual error
- Verify API URL in `script.js` matches server port

---

## 📝 First Run Notes

1. **First Time:** Database will be created automatically with default menu items
2. **Menu Items:** 18 items across 3 categories (South Indian, North Indian, Desserts)
3. **Admin Account:** 
   - Username: `dhanya`
   - Password: `sds`

---

## 🎉 Success!

If you see the Feastia homepage with menu items, congratulations! Your food ordering app is now running with full database integration.

**What's Working:**
- ✅ Menu items loaded from database
- ✅ Orders saved to database
- ✅ Admin panel reads from database
- ✅ All data persists between server restarts

---

## 📞 Need Help?

Check the main `README.md` for detailed documentation and API endpoints.

---

**Happy Ordering! 🍽️**

