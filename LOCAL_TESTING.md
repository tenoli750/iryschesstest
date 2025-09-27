# 🏠 Local Testing Guide - Chess Backend Server

## ✅ **Server Status**
Your chess backend server is now running locally!

## 🌐 **Local URLs**

### **Main Server**
- **URL**: `http://localhost:3037`
- **Status**: ✅ Running
- **Socket.IO**: ✅ Active

### **API Endpoints**
- **Health Check**: `http://localhost:3037/api/health`
- **Active Games**: `http://localhost:3037/api/games`
- **Game Check**: `http://localhost:3037/api/game/room123`

### **Original Frontend** (for testing)
- **Home**: `http://localhost:3037/`
- **White Player**: `http://localhost:3037/white`
- **Black Player**: `http://localhost:3037/black?code=room123`

## 🧪 **Testing Your Backend**

### **1. Test API Endpoints**

Open these URLs in your browser:

```bash
# Health check
http://localhost:3037/api/health

# List active games
http://localhost:3037/api/games

# Check specific game
http://localhost:3037/api/game/room123
```

### **2. Test Socket.IO Connection**

Open browser console and run:

```javascript
// Connect to local server
const socket = io('http://localhost:3037');

// Test connection
socket.on('connect', () => {
    console.log('✅ Connected to local server');
});

// Join a test game
socket.emit('joinGame', { code: 'test123' });

// Listen for game start
socket.on('startGame', () => {
    console.log('🎮 Game started!');
});
```

### **3. Test Chess Game**

1. **Open** `http://localhost:3037` in browser
2. **Create a room** (enter any code like "test123")
3. **Open another tab** with same URL
4. **Join the same room** with "test123"
5. **Start playing chess!** ♟️

## 🔧 **Development Commands**

### **Start Server**
```bash
npm start
```

### **Start with Auto-reload** (Development)
```bash
npm run dev
```

### **Stop Server**
```bash
# Press Ctrl+C in the terminal
```

### **Check Server Status**
```bash
# Open browser to http://localhost:3037
# Or check API: http://localhost:3037/api/health
```

## 🎯 **Frontend Integration Testing**

### **Connect Your Custom Frontend**

Replace the backend URL in your frontend code:

```javascript
// Instead of Railway URL, use:
const socket = io('http://localhost:3037');

// For API calls:
fetch('http://localhost:3037/api/health')
    .then(response => response.json())
    .then(data => console.log(data));
```

### **CORS Testing**

Your server is configured to allow all origins for development:

```javascript
// This will work from any localhost port:
// http://localhost:3000 (React)
// http://localhost:8080 (Vue)
// http://localhost:4200 (Angular)
// http://localhost:5173 (Vite)
```

## 🐛 **Troubleshooting**

### **Server Won't Start**
```bash
# Check if port 3037 is in use
netstat -an | findstr :3037

# Kill process using port 3037
taskkill /F /PID <process_id>
```

### **Socket.IO Connection Issues**
- Check browser console for errors
- Ensure server is running on port 3037
- Try refreshing the page

### **API Endpoints Not Working**
- Check server logs in terminal
- Verify CORS configuration
- Test with Postman or curl

## 📊 **Server Logs**

Watch the terminal for server logs:

```
Server listening on port 3037
New socket connection
move detected
socket disconnected
```

## 🚀 **Ready for Deployment**

Once local testing is complete:

1. **Push to GitHub**:
```bash
git add .
git commit -m "Ready for Railway deployment"
git push origin main
```

2. **Deploy to Railway**:
- Go to railway.app
- Connect GitHub repository
- Deploy automatically

3. **Update Frontend URLs**:
- Change from `http://localhost:3037` to your Railway URL
- Test with live backend

## 🎮 **Test Scenarios**

### **Scenario 1: Two Players**
1. Open `http://localhost:3037` in two browser tabs
2. Create room "test123" in first tab
3. Join room "test123" in second tab
4. Play chess between tabs

### **Scenario 2: API Testing**
1. Test health endpoint: `http://localhost:3037/api/health`
2. Create a game room
3. Check games endpoint: `http://localhost:3037/api/games`
4. Verify game exists: `http://localhost:3037/api/game/room123`

### **Scenario 3: Frontend Integration**
1. Create a simple HTML file with Socket.IO
2. Connect to `http://localhost:3037`
3. Test joinGame and move events
4. Verify real-time communication

---

**Your local chess backend is ready for testing! 🎯**
