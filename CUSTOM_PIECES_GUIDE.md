# 🎨 Chess Piece Customization Guide

## 🎯 **Quick Start**

### **1. Create Custom Theme Folder**
```bash
mkdir chess-site/front/public/img/chesspieces/custom-theme
```

### **2. Add Your Custom Pieces**
Place your custom piece images in the folder with these exact names:

**White Pieces:**
- `wK.png` - White King
- `wQ.png` - White Queen
- `wR.png` - White Rook
- `wB.png` - White Bishop
- `wN.png` - White Knight
- `wP.png` - White Pawn

**Black Pieces:**
- `bK.png` - Black King
- `bQ.png` - Black Queen
- `bR.png` - Black Rook
- `bB.png` - Black Bishop
- `bN.png` - Black Knight
- `bP.png` - Black Pawn

### **3. Update Configuration**
Edit `chess-site/front/public/js/index.js`:

```javascript
var config = {
    draggable: true,
    position: 'start',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd,
    pieceTheme: '/public/img/chesspieces/custom-theme/{piece}.png'  // Your custom theme
}
```

### **4. Test Your Changes**
1. Start server: `node index.js`
2. Open: `http://localhost:3037`
3. Check if new pieces appear

## 🎨 **Piece Design Tips**

### **Image Specifications:**
- **Size**: 64x64 pixels (recommended)
- **Format**: PNG with transparency
- **Background**: Transparent
- **Style**: Consistent with your theme

### **Design Ideas:**
- **Classic**: Traditional Staunton pieces
- **Modern**: Clean, minimalist design
- **Fantasy**: Dragons, wizards, knights
- **Anime**: Japanese animation style
- **Sci-Fi**: Futuristic, metallic pieces
- **Cartoon**: Fun, colorful pieces

## 🔧 **Advanced Customization**

### **Multiple Themes**
You can create multiple themes and switch between them:

```javascript
// Theme 1: Classic
pieceTheme: '/public/img/chesspieces/classic/{piece}.png'

// Theme 2: Fantasy
pieceTheme: '/public/img/chesspieces/fantasy/{piece}.png'

// Theme 3: Modern
pieceTheme: '/public/img/chesspieces/modern/{piece}.png'
```

### **Dynamic Theme Switching**
Add theme switching functionality:

```javascript
function changeTheme(themeName) {
    var config = {
        draggable: true,
        position: board.position(),
        onDragStart: onDragStart,
        onDrop: onDrop,
        onSnapEnd: onSnapEnd,
        pieceTheme: `/public/img/chesspieces/${themeName}/{piece}.png`
    }
    board = Chessboard('myBoard', config)
}
```

### **Custom Piece Sizes**
You can also customize piece sizes:

```javascript
var config = {
    draggable: true,
    position: 'start',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd,
    pieceTheme: '/public/img/chesspieces/custom-theme/{piece}.png',
    pieceSize: '80px'  // Custom piece size
}
```

## 🎮 **Testing Your Custom Pieces**

### **1. Local Testing**
```bash
# Start server
node index.js

# Open browser
http://localhost:3037
```

### **2. Check Piece Loading**
- Open browser developer tools (F12)
- Check Network tab for image loading
- Verify all 12 pieces load correctly

### **3. Test Different Scenarios**
- Create a new game
- Make some moves
- Check if pieces display correctly
- Test both white and black pieces

## 🚀 **Deployment with Custom Pieces**

### **1. Include Custom Pieces in Git**
```bash
git add chess-site/front/public/img/chesspieces/custom-theme/
git commit -m "Add custom chess piece theme"
git push origin main
```

### **2. Deploy to Railway**
- Custom pieces will be included in deployment
- No additional configuration needed
- Pieces will work on live server

## 🎨 **Popular Piece Themes to Try**

### **Free Themes:**
- **Alpha**: Simple geometric pieces
- **Maya**: Mayan/Aztec style
- **Medieval**: Fantasy medieval pieces
- **Modern**: Clean, contemporary design

### **Premium Themes:**
- **Staunton**: Professional tournament pieces
- **3D Realistic**: High-quality 3D rendered pieces
- **Fantasy**: Dragons, wizards, knights
- **Sci-Fi**: Futuristic, metallic pieces

## 🔗 **Resources**

### **Piece Design Tools:**
- **GIMP** (Free) - Image editing
- **Photoshop** - Professional editing
- **Canva** - Online design tool
- **Figma** - Collaborative design

### **Chess Piece Resources:**
- **Chess.com** - Piece sets
- **Lichess** - Open source pieces
- **GitHub** - Free piece sets
- **DeviantArt** - Custom pieces

---

**Your chess game can now have any piece theme you want! 🎨♟️**
