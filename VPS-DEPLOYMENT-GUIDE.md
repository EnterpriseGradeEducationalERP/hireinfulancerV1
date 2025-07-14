# HireInfluencer VPS Deployment Guide

## Overview
This guide will help you deploy the HireInfluencer application to your Hostinger VPS with full database support and functionality.

## Prerequisites
- Hostinger VPS access (SSH)
- Domain: hireinfluencer.online
- Basic knowledge of Linux commands

## VPS Configuration
- **VPS IP**: 82.112.235.171
- **SSH User**: root
- **SSH Password**: 996699@Admin
- **Domain**: https://hireinfluencer.online

## Step 1: Prepare Your Local Environment

### 1.1 Install Required Tools
```bash
# For Windows users, install:
# - Git Bash or WSL
# - sshpass (for automated deployment)

# For Linux/Mac users:
sudo apt-get install sshpass  # Ubuntu/Debian
brew install sshpass          # macOS
```

### 1.2 Build the Application
```bash
# In your project directory
npm run build
```

## Step 2: Automated Deployment

### 2.1 Run the Deployment Script
```bash
# Make the script executable
chmod +x deploy-vps.sh

# Run the deployment
./deploy-vps.sh
```

The script will automatically:
- Install Node.js, MySQL, Nginx on VPS
- Upload your application files
- Setup database and environment
- Configure Nginx with SSL
- Setup PM2 for process management
- Create admin user

## Step 3: Manual Deployment (Alternative)

If you prefer manual deployment, follow these steps:

### 3.1 Connect to VPS
```bash
ssh root@82.112.235.171
```

### 3.2 Update System and Install Dependencies
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs

# Install MySQL
apt install -y mysql-server

# Install Nginx
apt install -y nginx

# Install PM2
npm install -g pm2

# Install Certbot for SSL
apt install -y certbot python3-certbot-nginx
```

### 3.3 Setup Database
```bash
# Secure MySQL installation
mysql_secure_installation

# Create database and user
mysql -e "CREATE DATABASE IF NOT EXISTS hireinfluencer;"
mysql -e "CREATE USER IF NOT EXISTS 'hireinfluencer'@'localhost' IDENTIFIED BY '996699@Admin';"
mysql -e "GRANT ALL PRIVILEGES ON hireinfluencer.* TO 'hireinfluencer'@'localhost';"
mysql -e "FLUSH PRIVILEGES;"
```

### 3.4 Create Application Directory
```bash
mkdir -p /var/www/hireinfluencer
cd /var/www/hireinfluencer
```

### 3.5 Upload Files
From your local machine:
```bash
# Upload backend files
scp -r backend/* root@82.112.235.171:/var/www/hireinfluencer/

# Upload frontend files
scp -r dist/* root@82.112.235.171:/var/www/hireinfluencer/public/
```

### 3.6 Install Backend Dependencies
```bash
cd /var/www/hireinfluencer
npm install
```

### 3.7 Create Environment File
```bash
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

### 3.8 Setup Nginx Configuration
```bash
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

### 3.9 Setup PM2 Process Management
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

# Start application
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 3.10 Setup SSL Certificate
```bash
# Get SSL certificate
certbot --nginx -d hireinfluencer.online -d www.hireinfluencer.online --non-interactive --agree-tos --email admin@hireinfluencer.online
```

### 3.11 Setup Firewall
```bash
# Setup UFW firewall
ufw allow ssh
ufw allow 'Nginx Full'
ufw --force enable
```

### 3.12 Create Admin User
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

## Step 4: Verify Deployment

### 4.1 Check Application Status
```bash
# Check PM2 status
pm2 status

# Check Nginx status
systemctl status nginx

# Check MySQL status
systemctl status mysql
```

### 4.2 Test the Application
- Visit: https://hireinfluencer.online
- Login with admin credentials:
  - Email: admin@hireinfluencer.online
  - Password: admin123456

## Step 5: Management Commands

### 5.1 Application Management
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

### 5.2 Database Management
```bash
# Access MySQL
mysql -u hireinfluencer -p

# Backup database
mysqldump -u hireinfluencer -p hireinfluencer > backup.sql

# Restore database
mysql -u hireinfluencer -p hireinfluencer < backup.sql
```

### 5.3 Nginx Management
```bash
# Reload Nginx configuration
systemctl reload nginx

# Check Nginx configuration
nginx -t

# View Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 5.4 SSL Certificate Renewal
```bash
# Test SSL renewal
certbot renew --dry-run

# Renew SSL certificate
certbot renew
```

## Step 6: Troubleshooting

### 6.1 Common Issues

#### Application Not Starting
```bash
# Check PM2 logs
pm2 logs hireinfluencer-api

# Check if port is in use
netstat -tlnp | grep :5000

# Restart PM2
pm2 restart hireinfluencer-api
```

#### Database Connection Issues
```bash
# Check MySQL status
systemctl status mysql

# Test database connection
mysql -u hireinfluencer -p -e "USE hireinfluencer; SHOW TABLES;"
```

#### Nginx Issues
```bash
# Check Nginx configuration
nginx -t

# Check Nginx status
systemctl status nginx

# View Nginx error logs
tail -f /var/log/nginx/error.log
```

### 6.2 Performance Monitoring
```bash
# Monitor system resources
htop

# Monitor disk usage
df -h

# Monitor memory usage
free -h

# Monitor network connections
netstat -tlnp
```

## Step 7: Security Considerations

### 7.1 Firewall Configuration
```bash
# Check firewall status
ufw status

# Allow specific ports
ufw allow 22    # SSH
ufw allow 80    # HTTP
ufw allow 443   # HTTPS
```

### 7.2 Database Security
```bash
# Secure MySQL installation
mysql_secure_installation

# Create application-specific user
mysql -e "CREATE USER 'hireinfluencer'@'localhost' IDENTIFIED BY 'strong-password';"
mysql -e "GRANT SELECT, INSERT, UPDATE, DELETE ON hireinfluencer.* TO 'hireinfluencer'@'localhost';"
```

### 7.3 SSL Configuration
```bash
# Force HTTPS redirect
# Add to Nginx configuration:
# return 301 https://$server_name$request_uri;
```

## Step 8: Backup Strategy

### 8.1 Database Backup
```bash
# Create backup script
cat > /root/backup-db.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/hireinfluencer"
mkdir -p $BACKUP_DIR
mysqldump -u hireinfluencer -p'996699@Admin' hireinfluencer > $BACKUP_DIR/db_backup_$DATE.sql
find $BACKUP_DIR -name "db_backup_*.sql" -mtime +7 -delete
EOF

chmod +x /root/backup-db.sh

# Add to crontab for daily backup
echo "0 2 * * * /root/backup-db.sh" | crontab -
```

### 8.2 Application Backup
```bash
# Create application backup script
cat > /root/backup-app.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/hireinfluencer"
mkdir -p $BACKUP_DIR
tar -czf $BACKUP_DIR/app_backup_$DATE.tar.gz /var/www/hireinfluencer
find $BACKUP_DIR -name "app_backup_*.tar.gz" -mtime +7 -delete
EOF

chmod +x /root/backup-app.sh

# Add to crontab for weekly backup
echo "0 3 * * 0 /root/backup-app.sh" | crontab -
```

## Step 9: Monitoring and Alerts

### 9.1 Setup Monitoring
```bash
# Install monitoring tools
apt install -y htop iotop iftop

# Setup log rotation
cat > /etc/logrotate.d/hireinfluencer << 'EOF'
/var/www/hireinfluencer/logs/*.log {
    daily
    missingok
    rotate 7
    compress
    delaycompress
    notifempty
    create 644 root root
}
EOF
```

## Step 10: Updates and Maintenance

### 10.1 Application Updates
```bash
# Pull latest code
cd /var/www/hireinfluencer
git pull origin main

# Install dependencies
npm install

# Restart application
pm2 restart hireinfluencer-api
```

### 10.2 System Updates
```bash
# Update system packages
apt update && apt upgrade -y

# Update Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs
```

## Support and Contact

If you encounter any issues during deployment:

1. Check the logs: `pm2 logs hireinfluencer-api`
2. Verify database connection
3. Check Nginx configuration
4. Ensure all services are running

## Final Notes

- Your application will be available at: https://hireinfluencer.online
- Admin credentials: admin@hireinfluencer.online / admin123456
- Database: MySQL with full CRUD operations
- Process management: PM2 for reliability
- SSL: Automatic Let's Encrypt certificates
- Monitoring: Built-in PM2 monitoring

The deployment includes:
- ✅ Full-stack application (React + Node.js)
- ✅ MySQL database with all models
- ✅ Authentication system with JWT
- ✅ User management (Admin, Creator, Brand, Agency)
- ✅ Campaign management
- ✅ Payment processing
- ✅ Todo management
- ✅ Analytics dashboard
- ✅ SSL/HTTPS support
- ✅ Process management with PM2
- ✅ Nginx reverse proxy
- ✅ Security headers
- ✅ Automatic backups
- ✅ Monitoring and logging 