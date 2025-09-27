# 🎮 Chess Backend API - Frontend Integration Guide

## 🚀 **Separate Backend & Frontend Architecture**

Your chess backend is now configured as a **standalone API server** that can be used with **any frontend**!

## 📡 **Backend API Endpoints**

### **Base URL**: `https://your-chess-backend.up.railway.app`

### **1. Health Check**
```http
GET /api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "games": 3
}
```

### **2. Get Active Games**
```http
GET /api/games
```
**Response:**
```json
{
  "activeGames": ["room123", "game456"],
  "totalGames": 2
}
```

### **3. Check Game Exists**
```http
GET /api/game/:code
```
**Response:**
```json
{
  "code": "room123",
  "exists": true,
  "players": 1
}
```

## 🔌 **Socket.IO Integration**

### **Connect to Backend**
```javascript
// Replace with your Railway backend URL
const socket = io('https://your-chess-backend.up.railway.app');

// Socket.IO Events
socket.on('connect', () => {
    console.log('Connected to chess server');
});

// Join a game room
socket.emit('joinGame', { code: 'room123' });

// Listen for game start
socket.on('startGame', () => {
    console.log('Game started!');
});

// Send a move
socket.emit('move', {
    from: 'e2',
    to: 'e4',
    piece: 'P'
});

// Listen for moves
socket.on('newMove', (move) => {
    console.log('New move:', move);
    // Update your chess board
});

// Handle disconnection
socket.on('gameOverDisconnect', () => {
    console.log('Opponent disconnected');
});
```

## 🎨 **Frontend Examples**

### **React Example**
```jsx
import { useEffect, useState } from 'react';
import io from 'socket.io-client';

function ChessGame() {
    const [socket, setSocket] = useState(null);
    const [gameCode, setGameCode] = useState('');
    
    useEffect(() => {
        const newSocket = io('https://your-chess-backend.up.railway.app');
        setSocket(newSocket);
        
        newSocket.on('startGame', () => {
            console.log('Game started!');
        });
        
        return () => newSocket.close();
    }, []);
    
    const joinGame = () => {
        socket.emit('joinGame', { code: gameCode });
    };
    
    return (
        <div>
            <input 
                value={gameCode}
                onChange={(e) => setGameCode(e.target.value)}
                placeholder="Enter game code"
            />
            <button onClick={joinGame}>Join Game</button>
        </div>
    );
}
```

### **Vue.js Example**
```vue
<template>
    <div>
        <input v-model="gameCode" placeholder="Enter game code" />
        <button @click="joinGame">Join Game</button>
    </div>
</template>

<script>
import io from 'socket.io-client';

export default {
    data() {
        return {
            socket: null,
            gameCode: ''
        };
    },
    mounted() {
        this.socket = io('https://your-chess-backend.up.railway.app');
        this.socket.on('startGame', () => {
            console.log('Game started!');
        });
    },
    methods: {
        joinGame() {
            this.socket.emit('joinGame', { code: this.gameCode });
        }
    }
};
</script>
```

### **Vanilla JavaScript Example**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Chess Game</title>
    <script src="https://cdn.socket.io/4.7.0/socket.io.min.js"></script>
</head>
<body>
    <div id="game-container">
        <input id="game-code" placeholder="Enter game code" />
        <button onclick="joinGame()">Join Game</button>
    </div>
    
    <script>
        const socket = io('https://your-chess-backend.up.railway.app');
        
        socket.on('startGame', () => {
            console.log('Game started!');
        });
        
        function joinGame() {
            const gameCode = document.getElementById('game-code').value;
            socket.emit('joinGame', { code: gameCode });
        }
    </script>
</body>
</html>
```

## 🌐 **Deployment Options for Frontend**

### **Option 1: Netlify (Free)**
1. Build your frontend
2. Deploy to Netlify
3. Connect to your Railway backend

### **Option 2: Vercel (Free)**
1. Connect GitHub repository
2. Deploy automatically
3. Set environment variables for backend URL

### **Option 3: GitHub Pages (Free)**
1. Push to GitHub
2. Enable GitHub Pages
3. Static hosting for your frontend

### **Option 4: Railway (Same Platform)**
1. Create separate Railway project for frontend
2. Deploy your frontend
3. Both backend and frontend on Railway

## 🔧 **Environment Configuration**

### **Frontend Environment Variables**
```javascript
// .env file for your frontend
REACT_APP_CHESS_BACKEND_URL=https://your-chess-backend.up.railway.app
VUE_APP_CHESS_BACKEND_URL=https://your-chess-backend.up.railway.app
```

### **Using Environment Variables**
```javascript
// React
const backendUrl = process.env.REACT_APP_CHESS_BACKEND_URL;
const socket = io(backendUrl);

// Vue
const backendUrl = process.env.VUE_APP_CHESS_BACKEND_URL;
const socket = io(backendUrl);
```

## 🚨 **CORS Configuration**

The backend is configured to allow all origins for development. For production, update the CORS settings:

```javascript
// In server.js, change this line:
origin: "*" // Development
// To:
origin: ["https://your-frontend-domain.com", "https://your-other-domain.com"] // Production
```

## 📱 **Mobile App Integration**

### **React Native**
```javascript
import io from 'socket.io-client';

const socket = io('https://your-chess-backend.up.railway.app');
// Same Socket.IO events as web
```

### **Flutter**
```dart
import 'package:socket_io_client/socket_io_client.dart' as IO;

IO.Socket socket = IO.io('https://your-chess-backend.up.railway.app');
// Same Socket.IO events
```

## 🎯 **Benefits of Separate Architecture**

✅ **Flexibility** - Use any frontend framework  
✅ **Scalability** - Scale backend and frontend independently  
✅ **Reusability** - Same backend for web, mobile, desktop  
✅ **Team Development** - Frontend and backend teams can work separately  
✅ **Deployment** - Deploy frontend and backend to different platforms  

## 🔗 **Quick Start Checklist**

1. ✅ **Deploy backend to Railway** (already configured)
2. ✅ **Get your backend URL** from Railway dashboard
3. ✅ **Create your frontend** (React, Vue, Angular, etc.)
4. ✅ **Connect to backend** using Socket.IO
5. ✅ **Deploy frontend** to Netlify/Vercel/GitHub Pages
6. ✅ **Test the connection** between frontend and backend

Your chess backend is now ready to work with any frontend! 🚀
