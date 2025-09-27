# 🚂 Railway Deployment Guide for Chess Site

## Quick Start (5 minutes!)

### Step 1: Prepare Your Repository
Your code is already ready! I've added the necessary Railway configuration files:
- ✅ `railway.json` - Railway deployment config
- ✅ Updated `package.json` with build script
- ✅ Updated `config.js` to use Railway's PORT environment variable

### Step 2: Push to GitHub
```bash
# Navigate to your chess-site directory
cd chess-site

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Add Railway deployment configuration"

# Create GitHub repository and push
# Go to github.com, create a new repository called "chess-site"
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/chess-site.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Railway
1. **Go to [railway.app](https://railway.app)**
2. **Sign up/Login** (use GitHub account for easy connection)
3. **Click "New Project"**
4. **Select "Deploy from GitHub repo"**
5. **Choose your `chess-site` repository**
6. **Railway will automatically detect Node.js and deploy!**

### Step 4: Configure Environment (Optional)
Railway will automatically:
- ✅ Set `PORT` environment variable
- ✅ Install dependencies with `npm install`
- ✅ Start your app with `npm start`

### Step 5: Get Your Live URL
- Railway will provide a URL like: `https://chess-site-production-xxxx.up.railway.app`
- Your chess game will be live at this URL!

## 🎮 Testing Your Chess Game

1. **Open your Railway URL** in a browser
2. **Create a game room** (enter any room code)
3. **Open another browser tab/window** with the same URL
4. **Join the same room** with the same code
5. **Start playing chess!** 🏆

## 💰 Railway Pricing

### Free Tier (Perfect for testing)
- **$5 credit monthly** (usually covers small apps)
- **Automatic deployments** from GitHub
- **Built-in SSL** (HTTPS)
- **Custom domains** (with paid plan)

### Hobby Plan ($5/month)
- **$5 usage credit** included
- **Unlimited deployments**
- **Custom domains**
- **Better performance**

## 🔧 Railway Features

- ✅ **Auto-deploy** on git push
- ✅ **Built-in SSL** (HTTPS)
- ✅ **Environment variables** management
- ✅ **Logs** and monitoring
- ✅ **Custom domains** (paid plans)
- ✅ **Database** add-ons available

## 🚨 Troubleshooting

### Common Issues:

1. **Build fails**: Check that all dependencies are in `package.json`
2. **App crashes**: Check Railway logs in dashboard
3. **Socket.IO not working**: Ensure Railway URL is accessible
4. **Port issues**: Railway automatically sets `PORT` environment variable

### Useful Commands:
```bash
# Check Railway status
railway status

# View logs
railway logs

# Connect to Railway CLI (optional)
npm install -g @railway/cli
railway login
```

## 🎯 Next Steps After Deployment

1. **Test your chess game** with multiple players
2. **Share the URL** with friends
3. **Monitor usage** in Railway dashboard
4. **Upgrade to paid plan** if you need more resources
5. **Add custom domain** (optional)

## 🔗 Useful Links

- [Railway Dashboard](https://railway.app/dashboard)
- [Railway Documentation](https://docs.railway.app)
- [Railway Discord](https://discord.gg/railway) (Community support)

---

**Your chess game will be live in minutes! 🚀**
