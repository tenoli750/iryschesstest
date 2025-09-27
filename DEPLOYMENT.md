# Chess Site - 24/7 Deployment Guide

## Option 1: VPS/Dedicated Server with PM2 (Recommended)

### Prerequisites
- Ubuntu/CentOS server with Node.js installed
- Domain name (optional)
- SSL certificate (optional)

### Setup Steps

1. **Install Node.js and PM2**
```bash
# Install Node.js (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 globally
sudo npm install -g pm2
```

2. **Deploy your application**
```bash
# Clone your repository
git clone https://github.com/almatrass/chess-site.git
cd chess-site

# Install dependencies
npm install

# Create logs directory
mkdir logs

# Start with PM2
npm run pm2:start

# Save PM2 configuration
pm2 save
pm2 startup
```

3. **Configure Nginx (Optional)**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3037;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### PM2 Commands
```bash
# Start application
npm run pm2:start

# Stop application
npm run pm2:stop

# Restart application
npm run pm2:restart

# View logs
npm run pm2:logs

# Monitor
pm2 monit
```

## Option 2: Cloud Platforms

### Heroku
1. Create `Procfile`:
```
web: node index.js
```

2. Deploy:
```bash
heroku create your-chess-app
git push heroku main
```

### Railway
1. Connect GitHub repository
2. Railway will auto-detect Node.js and deploy
3. Set environment variables in Railway dashboard

### DigitalOcean App Platform
1. Connect GitHub repository
2. Select Node.js buildpack
3. Set start command: `node index.js`
4. Configure environment variables

### AWS EC2
1. Launch EC2 instance
2. Install Node.js and PM2
3. Follow VPS setup steps above

## Option 3: Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3037
CMD ["node", "index.js"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  chess-app:
    build: .
    ports:
      - "3037:3037"
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

## Environment Variables
Create a `.env` file based on `env.example`:
```bash
cp env.example .env
# Edit .env with your configuration
```

## Monitoring and Maintenance

### Health Check
Add to your server:
```javascript
// Add to server.js
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});
```

### Log Rotation
```bash
# Install logrotate
sudo apt-get install logrotate

# Create logrotate config
sudo nano /etc/logrotate.d/chess-site
```

### Backup Strategy
- Regular database backups (if using database)
- Code repository backups
- Environment configuration backups

## Troubleshooting

### Common Issues
1. **Port already in use**: Change port in config.js
2. **Memory issues**: Increase PM2 memory limit
3. **Socket.IO connection issues**: Check firewall settings
4. **SSL issues**: Ensure proper certificate configuration

### Useful Commands
```bash
# Check PM2 status
pm2 status

# View detailed logs
pm2 logs chess-site --lines 100

# Restart all PM2 processes
pm2 restart all

# Monitor system resources
pm2 monit
```
