#!/bin/bash

echo "=========================================="
echo "HireInfluencer VPS Deployment Script (Fixed)"
echo "=========================================="

# VPS Configuration
VPS_HOST="82.112.235.171"
VPS_USER="root"
VPS_PASSWORD="996699@Admin"
DOMAIN="hireinfluencer.online"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting deployment to VPS...${NC}"

# Step 1: Build the React application locally
echo -e "${YELLOW}Step 1: Building React application locally...${NC}"
if ! npm run build; then
    echo -e "${RED}Local build failed! Exiting...${NC}"
    exit 1
fi
echo -e "${GREEN}✓ React build completed locally${NC}"

# Step 2: Install dependencies on VPS
echo -e "${YELLOW}Step 2: Installing dependencies on VPS...${NC}"
sshpass -p "$VPS_PASSWORD" ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_HOST << 'EOF'
    # Update system
    apt update && apt upgrade -y
    
    # Install Node.js and npm
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    apt-get install -y nodejs
    
    # Install MySQL
    apt install -y mysql-server
    
    # Install Nginx
    apt install -y nginx
    
    # Install PM2 for process management
    npm install -g pm2
    
    # Install certbot for SSL
    apt install -y certbot python3-certbot-nginx
    
    # Create application directory
    mkdir -p /var/www/hireinfluencer
    cd /var/www/hireinfluencer
EOF

# Step 3: Upload backend files
echo -e "${YELLOW}Step 3: Uploading backend files...${NC}"
sshpass -p "$VPS_PASSWORD" scp -r backend/* $VPS_USER@$VPS_HOST:/var/www/hireinfluencer/

# Step 4: Upload frontend files (built locally)
echo -e "${YELLOW}Step 4: Uploading frontend files...${NC}"
sshpass -p "$VPS_PASSWORD" scp -r dist/* $VPS_USER@$VPS_HOST:/var/www/hireinfluencer/public/

# Step 5: Setup database and environment
echo -e "${YELLOW}Step 5: Setting up database and environment...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    cd /var/www/hireinfluencer
    
    # Install backend dependencies
    npm install
    
    # Setup MySQL
    mysql -e "CREATE DATABASE IF NOT EXISTS hireinfluencer;"
    mysql -e "CREATE USER IF NOT EXISTS 'hireinfluencer'@'localhost' IDENTIFIED BY '996699@Admin';"
    mysql -e "GRANT ALL PRIVILEGES ON hireinfluencer.* TO 'hireinfluencer'@'localhost';"
    mysql -e "FLUSH PRIVILEGES;"
    
    # Create environment file
    cat > .env << 'ENVEOF'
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
ENVEOF
EOF

# Step 6: Setup Nginx configuration
echo -e "${YELLOW}Step 6: Setting up Nginx configuration...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    # Create Nginx configuration
    cat > /etc/nginx/sites-available/hireinfluencer << 'NGINXEOF'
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
NGINXEOF

    # Enable site
    ln -sf /etc/nginx/sites-available/hireinfluencer /etc/nginx/sites-enabled/
    rm -f /etc/nginx/sites-enabled/default
    
    # Test Nginx configuration
    nginx -t
    
    # Reload Nginx
    systemctl reload nginx
EOF

# Step 7: Setup PM2 for process management
echo -e "${YELLOW}Step 7: Setting up PM2 process management...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    cd /var/www/hireinfluencer
    
    # Create PM2 ecosystem file
    cat > ecosystem.config.js << 'PM2EOF'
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
PM2EOF
    
    # Create logs directory
    mkdir -p logs
    
    # Start application with PM2
    pm2 start ecosystem.config.js
    pm2 save
    pm2 startup
EOF

# Step 8: Setup SSL certificate
echo -e "${YELLOW}Step 8: Setting up SSL certificate...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    # Get SSL certificate
    certbot --nginx -d hireinfluencer.online -d www.hireinfluencer.online --non-interactive --agree-tos --email admin@hireinfluencer.online
EOF

# Step 9: Setup firewall
echo -e "${YELLOW}Step 9: Setting up firewall...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    # Setup UFW firewall
    ufw allow ssh
    ufw allow 'Nginx Full'
    ufw --force enable
EOF

# Step 10: Create admin user
echo -e "${YELLOW}Step 10: Creating admin user...${NC}"
sshpass -p "$VPS_PASSWORD" ssh $VPS_USER@$VPS_HOST << 'EOF'
    cd /var/www/hireinfluencer
    
    # Create admin user script
    cat > create-admin.js << 'ADMINEOF'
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
ADMINEOF
    
    # Run admin creation script
    node create-admin.js
EOF

echo -e "${GREEN}=========================================="
echo "Deployment completed successfully!"
echo "=========================================="
echo ""
echo "Your application is now live at:"
echo "https://$DOMAIN"
echo ""
echo "Admin credentials:"
echo "Email: admin@hireinfluencer.online"
echo "Password: admin123456"
echo ""
echo "Useful commands:"
echo "- Check application status: pm2 status"
echo "- View logs: pm2 logs"
echo "- Restart application: pm2 restart hireinfluencer-api"
echo "- Monitor resources: pm2 monit"
echo "==========================================${NC}" 