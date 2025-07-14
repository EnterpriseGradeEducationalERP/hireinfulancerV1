@echo off
echo ========================================
echo HireInfluencer VPS Deployment Script
echo ========================================
echo.

echo Building React application...
call npm run build

if %errorlevel% neq 0 (
    echo Error: Build failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Build completed successfully!
echo ========================================
echo.
echo Next steps for VPS deployment:
echo.
echo 1. Install required tools on your local machine:
echo    - Git Bash or WSL
echo    - sshpass (for automated SSH)
echo.
echo 2. Make the deployment script executable:
echo    chmod +x deploy-vps.sh
echo.
echo 3. Run the deployment script:
echo    ./deploy-vps.sh
echo.
echo 4. The script will automatically:
echo    - Install Node.js, MySQL, Nginx on VPS
echo    - Upload your application files
echo    - Setup database and environment
echo    - Configure Nginx with SSL
echo    - Setup PM2 for process management
echo    - Create admin user
echo.
echo 5. After deployment, your app will be live at:
echo    https://hireinfluencer.online
echo.
echo Admin credentials:
echo Email: admin@hireinfluencer.online
echo Password: admin123456
echo.
echo VPS Management Commands:
echo - SSH to VPS: ssh root@82.112.235.171
echo - Check app status: pm2 status
echo - View logs: pm2 logs
echo - Restart app: pm2 restart hireinfluencer-api
echo.
pause 