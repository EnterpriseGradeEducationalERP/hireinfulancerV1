@echo off
echo ========================================
echo Hostinger Deployment Helper
echo ========================================
echo.

echo Building your React application...
call pnpm run build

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
echo Next steps:
echo 1. Open your Hostinger hPanel
echo 2. Go to File Manager
echo 3. Navigate to public_html folder
echo 4. Upload all files from the 'dist' folder
echo 5. Upload the '.htaccess' file to the root
echo 6. Enable SSL certificate in hPanel
echo.
echo Files to upload:
echo - All contents of the 'dist' folder
echo - The '.htaccess' file
echo.
echo Your application will be live at your domain!
echo.
pause 