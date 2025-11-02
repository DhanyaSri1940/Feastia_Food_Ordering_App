# 🚀 Running Feastia in VSCode - Step by Step

## ⚠️ Important: Use HTTP, not HTTPS!

The correct URL is: **http://localhost:3001** (not https)

---

## 📋 Step-by-Step Instructions

### Step 1: Open Terminal in VSCode

1. Open your project folder in VSCode
2. Press `` Ctrl + ` `` (backtick) or go to `Terminal → New Terminal`
3. Make sure you're in the root directory: `E:\Feastia(Java Food ordering App)`

### Step 2: Check if Node.js is Installed

```bash
node --version
npm --version
```

**Expected output:** Should show version numbers (e.g., v18.x.x)

**If not installed:**
- Download from: https://nodejs.org/
- Install it and restart VSCode

### Step 3: Install Dependencies (First Time Only)

```bash
npm install
```

**Expected output:**
```
added 50 packages in 10s
```

### Step 4: Start the Server

```bash
npm start
```

**OR**

```bash
node server.js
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

**IMPORTANT:** Use **HTTP** not HTTPS:
- ✅ **Correct:** http://localhost:3001
- ❌ **Wrong:** https://localhost:3001

**Ways to open:**
1. Click the link in the terminal output
2. Or manually type: `http://localhost:3001` in your browser
3. Or press `Ctrl + Click` on the link in terminal

---

## 🔍 Troubleshooting

### Problem: "npm is not recognized"

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart VSCode
3. Try again

### Problem: "Port 3001 already in use"

**Solution:**
1. Stop other servers running on port 3001
2. Or change port in `server.js`:
   ```javascript
   const PORT = 3002; // Change this line
   ```
3. Then update `script.js`:
   ```javascript
   const API_BASE_URL = 'http://localhost:3002/api'; // Update this too
   ```

### Problem: "Cannot find module 'express'"

**Solution:**
```bash
npm install
```

### Problem: Page shows but menu items don't load

**Solution:**
1. Check browser console (F12)
2. Make sure server is running
3. Check if API is accessible: http://localhost:3001/api/menu
4. Verify `API_BASE_URL` in `script.js` matches server port

---

## 📝 VSCode Tips

### Run in Debug Mode:
1. Press `F5` or go to `Run → Start Debugging`
2. Select "Node.js" if prompted
3. Server will start in debug mode

### Use Integrated Terminal:
- Press `` Ctrl + ` `` to toggle terminal
- Terminal stays open while server runs
- Press `Ctrl + C` to stop server

### Multiple Terminals:
- Click `+` in terminal panel to open new terminal
- Use one for server, another for commands

---

## ✅ Verification Checklist

After starting server, verify:
- [ ] Terminal shows "Server is running" message
- [ ] No error messages in terminal
- [ ] Browser opens to http://localhost:3001
- [ ] Menu items are visible
- [ ] Can add items to cart
- [ ] Browser console (F12) shows no errors

---

## 🛑 Stopping the Server

1. Click in the terminal window
2. Press `Ctrl + C`
3. Server stops

---

**Now you're ready to use your app in VSCode!** 🎉
