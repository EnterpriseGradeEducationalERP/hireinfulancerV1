# Hostinger Deployment Guide

This guide will help you deploy your React application to Hostinger using their hPanel.

## Prerequisites

- A Hostinger hosting account
- A domain name (or subdomain)
- Access to Hostinger hPanel

## Step 1: Build Your Application

Your application has already been built. The production files are in the `dist` folder.

## Step 2: Access Hostinger hPanel

1. Log in to your Hostinger account
2. Go to your hosting dashboard
3. Click on "hPanel" or "Control Panel"

## Step 3: Access File Manager

1. In hPanel, find and click on "File Manager"
2. Navigate to the `public_html` folder (this is your website's root directory)

## Step 4: Upload Your Files

### Option A: Using File Manager (Recommended for small projects)

1. **Delete existing files** (if any) in `public_html`
2. **Upload all files** from your `dist` folder to `public_html`
   - Select all files from your local `dist` folder
   - Upload them to the `public_html` directory
   - Make sure to maintain the folder structure

### Option B: Using FTP (Recommended for large projects)

1. **Get FTP credentials** from hPanel:
   - Go to "FTP" section in hPanel
   - Note down: FTP hostname, username, password, and port

2. **Use an FTP client** (like FileZilla):
   - Host: Your FTP hostname
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: 21 (usually)

3. **Upload files**:
   - Connect to your server
   - Navigate to `public_html`
   - Upload all contents of your `dist` folder

## Step 5: Configure for Single Page Application (SPA)

Since this is a React SPA, you need to handle client-side routing. Create a `.htaccess` file in your `public_html` directory:

```apache
RewriteEngine On
RewriteBase /

# Handle Angular and React Router
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [QSA,L]

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

## Step 6: Verify Your Deployment

1. **Visit your domain** in a web browser
2. **Test all routes** to ensure they work properly
3. **Check the browser console** for any errors
4. **Test on mobile devices** to ensure responsiveness

## Step 7: SSL Certificate (Recommended)

1. In hPanel, go to "SSL" section
2. Enable SSL for your domain
3. This will give you HTTPS security

## Step 8: Domain Configuration

### If using a subdomain:
1. Go to "Domains" in hPanel
2. Add your subdomain
3. Point it to the same directory as your main domain

### If using a custom domain:
1. Update your domain's DNS settings
2. Point the A record to your Hostinger server IP
3. Wait for DNS propagation (can take up to 48 hours)

## Troubleshooting

### Common Issues:

1. **404 Errors on Routes**:
   - Ensure `.htaccess` file is uploaded correctly
   - Check that mod_rewrite is enabled on your server

2. **Assets Not Loading**:
   - Verify all files from `dist/assets` are uploaded
   - Check file permissions (should be 644 for files, 755 for folders)

3. **White Screen**:
   - Check browser console for JavaScript errors
   - Verify `index.html` is in the root directory
   - Ensure all asset paths are correct

4. **Slow Loading**:
   - Enable Gzip compression in `.htaccess`
   - Optimize images before uploading
   - Consider using a CDN

### File Permissions:
- Files: 644
- Folders: 755
- `.htaccess`: 644

## Performance Optimization

1. **Enable Gzip Compression** (already in .htaccess)
2. **Set up caching** (already in .htaccess)
3. **Optimize images** before uploading
4. **Consider using a CDN** for better global performance

## Security Considerations

1. **Enable SSL** for HTTPS
2. **Set security headers** (already in .htaccess)
3. **Keep your application updated**
4. **Regular backups** of your files

## Updating Your Application

To update your application:

1. **Build locally**: `pnpm run build`
2. **Upload new files** to replace old ones
3. **Clear browser cache** to see changes
4. **Test thoroughly** after deployment

## Support

If you encounter issues:

1. **Check Hostinger's documentation**
2. **Contact Hostinger support**
3. **Check browser console for errors**
4. **Verify file uploads are complete**

## Quick Deployment Checklist

- [ ] Build application (`pnpm run build`)
- [ ] Upload all files from `dist` to `public_html`
- [ ] Create `.htaccess` file
- [ ] Enable SSL certificate
- [ ] Test all routes
- [ ] Test on mobile devices
- [ ] Check browser console for errors
- [ ] Verify file permissions

Your application should now be live on your domain! 