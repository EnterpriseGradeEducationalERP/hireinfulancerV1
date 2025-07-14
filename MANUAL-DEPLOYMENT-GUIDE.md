# 🔧 Manual Deployment Guide for HireInfluencer

## Current Situation

You're on the VPS and the automated deployment script failed because it tried to build the React app on the VPS instead of locally. Let's fix this manually.

## Step 1: Build Locally First

**On your local machine (not VPS):**

```bash
# Navigate to your project directory
cd /path/to/your/HireInfulancer

# Build the React application
npm run build

# Verify the dist folder was created
ls -la dist/
```

## Step 2: Upload Files to VPS

**From your local machine:**

```bash
# Upload backend files
scp -r backend/* root@82.112.235.171:/var/www/hireinfluencer/

# Upload frontend files (built locally)
scp -r dist/* root@82.112.235.171:/var/www/hireinfluencer/public/
```

## Step 3: Complete VPS Setup

**SSH into your VPS:**

```bash
ssh root@82.112.235.171
```

**Then run these commands on the VPS:**

```bash
# Navigate to application directory
cd /var/www/hireinfluencer

# Install backend dependencies
npm install

# Setup MySQL database
mysql -e "CREATE DATABASE IF NOT EXISTS hireinfluencer;"
mysql -e "CREATE USER IF NOT EXISTS 'hireinfluencer'@'localhost' IDENTIFIED BY '996699@Admin';"
mysql -e "GRANT ALL PRIVILEGES ON hireinfluencer.* TO 'hireinfluencer'@'localhost';"
mysql -e "FLUSH PRIVILEGES;"

# Create environment file
cat > .env << 'EOF'
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://hireinfluencer.online

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=hireinfluencer
DB_USER=hireinfluencer
DB_PASSWORD=996699@Admin

# JWT Configuration
JWT_SECRET=hireinfluencer-super-secret-jwt-key-2024

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Payment Configuration (Razorpay for INR)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-secret-key

# Cloud Storage
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
EOF
```

## Step 4: Setup Nginx

```bash
# Create Nginx configuration
cat > /etc/nginx/sites-available/hireinfluencer << 'EOF'
server {
    listen 80;
    server_name hireinfluencer.online www.hireinfluencer.online;
  
    # Frontend static files
    location / {
        root /var/www/hireinfluencer/public;
        try_files $uri $uri/ /index.html;
      
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
  
    # API proxy
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
  
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
}
EOF

# Enable site
ln -sf /etc/nginx/sites-available/hireinfluencer /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test and reload Nginx
nginx -t
systemctl reload nginx
```

## Step 5: Setup PM2 Process Management

```bash
# Create PM2 ecosystem file
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'hireinfluencer-api',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
EOF

# Create logs directory
mkdir -p logs

# Start application with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## Step 6: Setup SSL Certificate

```bash
# Get SSL certificate
certbot --nginx -d hireinfluencer.online -d www.hireinfluencer.online --non-interactive --agree-tos --email admin@hireinfluencer.online
```

## Step 7: Setup Firewall

```bash
# Setup UFW firewall
ufw allow ssh
ufw allow 'Nginx Full'
ufw --force enable
```

## Step 8: Create Admin User

```bash
# Create admin user script
cat > create-admin.js << 'EOF'
const { sequelize } = require('./config/database');
const User = require('./models/User');

async function createAdmin() {
  try {
    await sequelize.sync();
  
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@hireinfluencer.online',
      password: 'admin123456',
      userType: 'admin',
      status: 'active',
      verified: true
    });
  
    console.log('Admin user created successfully:', adminUser.email);
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdmin();
EOF

# Run admin creation script
node create-admin.js
```

## Step 9: Verify Deployment

```bash
# Check PM2 status
pm2 status

# Check Nginx status
systemctl status nginx

# Check MySQL status
systemctl status mysql

# View application logs
pm2 logs hireinfluencer-api
```

## Step 10: Test Your Application

1. **Visit your site**: https://hireinfluencer.online
2. **Login with admin credentials**:
   - Email: admin@hireinfluencer.online
   - Password: admin123456

## Troubleshooting

### If PM2 fails to start:

```bash
# Check logs
pm2 logs hireinfluencer-api

# Restart the application
pm2 restart hireinfluencer-api

# Check if port 5000 is available
netstat -tlnp | grep :5000
```

### If Nginx fails:

```bash
# Check Nginx configuration
nginx -t

# Check Nginx logs
tail -f /var/log/nginx/error.log
```

### If database connection fails:

```bash
# Check MySQL status
systemctl status mysql

# Test database connection
mysql -u hireinfluencer -p -e "USE hireinfluencer; SHOW TABLES;"
```

## Management Commands

```bash
# Check application status
pm2 status

# View logs
pm2 logs

# Restart application
pm2 restart hireinfluencer-api

# Monitor resources
pm2 monit

# Stop application
pm2 stop hireinfluencer-api

# Start application
pm2 start hireinfluencer-api
```

## Success!

After completing these steps, your HireInfluencer platform will be live at:

- **URL**: https://hireinfluencer.online
- **Admin Panel**: https://hireinfluencer.online/dashboard/admin
- **API**: https://hireinfluencer.online/api

Your application now has:

- ✅ Full-stack React + Node.js app
- ✅ MySQL database with INR currency
- ✅ JWT authentication system
- ✅ User role management
- ✅ Campaign management
- ✅ Payment processing (Razorpay)
- ✅ SSL/HTTPS support
- ✅ PM2 process management
- ✅ Nginx reverse proxy
- ✅ Security headers
