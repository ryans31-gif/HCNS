# HCNS Deployment Guide

## Pre-Deployment Checklist

### Content Review
- [ ] All contact numbers updated (+256 762 562593)
- [ ] Service descriptions accurate
- [ ] About section reflect current operations
- [ ] Team/staff info updated
- [ ] Opening hours correct
- [ ] Service area accurate (Entebbe Road, Central Uganda)

### Functionality
- [ ] All forms tested and working
- [ ] Payment integration configured
- [ ] Email notifications configured
- [ ] Admin dashboard password set
- [ ] No console errors in browser

### Security
- [ ] Real API keys configured (not test keys)
- [ ] Admin passphrase changed from default
- [ ] HTTPS certificate installed
- [ ] No sensitive data in public files
- [ ] Environment variables set up

### SEO & Performance
- [ ] robots.txt configured
- [ ] sitemap.xml updated
- [ ] Meta tags verified
- [ ] Schema.org JSON-LD reviewed
- [ ] Images optimized
- [ ] HTTPS enabled

### Mobile
- [ ] Tested on iOS and Android
- [ ] All buttons clickable
- [ ] Forms fill properly
- [ ] Images display correctly

---

## Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- ✅ Free tier with 1000 function invocations/month
- ✅ Auto HTTPS
- ✅ Global CDN
- ✅ Environment variables support
- ✅ Auto deployments on Git push

**Steps:**

1. **First time setup - Initialize Git:**
   ```bash
   cd c:\Users\dell\Desktop\HCNS2
   git init
   git add .
   git commit -m "Initial HCNS website commit"
   ```

2. **Push to GitHub:**
   ```bash
   # Create a new repository on GitHub first at github.com/new
   # Then run:
   git remote add origin https://github.com/yourusername/hcns.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel:**
   - Go to **vercel.com**
   - Sign in with GitHub
   - Click "New Project"
   - Select **hcns** repository
   - Click "Deploy"
   - Wait 30 seconds... done! ✅
   - You'll get a live URL (e.g., hcns.vercel.app)

4. **Add Custom Domain (Optional):**
   - Go to Project Settings > Domains
   - Add **hcns.ug**
   - Follow DNS setup instructions
   - Your site now at: https://hcns.ug ✨

5. **Add Environment Variables (Optional):**
   - Go to Project Settings > Environment Variables
   - Add: EMAILJS_SERVICE_ID, EMAILJS_PUBLIC_KEY, FLUTTERWAVE_KEY
   - (Note: Can also keep these in js/config.js for static sites)

**Cost:** Free for static sites

---

### Option 2: Netlify (Alternative)

**Steps:**
1. Push to GitHub
2. Go to netlify.com
3. Click "New site from Git"
4. Select GitHub repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `/` (root)
6. Click "Deploy"
7. Add custom domain

**Cost:** Free

---

### Option 3: Shared Hosting (Uganda-Based)

**Recommended Providers:**
- **Liquid Web Uganda** - Local support (highly reliable)
- **Afrihost** - African-based, good coverage
- **200Mbps** - Uganda hosting
- **NameCheap** - Affordable, international

**Steps:**
1. Purchase hosting plan
2. Get FTP/SFTP credentials
3. Use FTP client (FileZilla, WinSCP) to upload all files to `/public_html/`
4. Configure domain DNS to point to hosting
5. Enable HTTPS (most providers offer free SSL)

**Cost:** ~$3-10/month

---

### Option 4: AWS S3 + CloudFront

**For Advanced Users**

```bash
# 1. Create S3 bucket
aws s3 mb s3://hcns-ug --region us-east-1

# 2. Enable static website hosting
aws s3 website s3://hcns-ug --index-document index.html --error-document index.html

# 3. Upload files
aws s3 sync . s3://hcns-ug --delete

# 4. Create CloudFront distribution for HTTPS
# Then add your domain CNAME to CloudFront
```

**Cost:** ~$1-5/month for small traffic

---

### Option 5: DigitalOcean App Platform

**Steps:**
1. Create DigitalOcean account
2. Connect GitHub
3. Choose repository
4. Auto-detected as static site
5. Deploy
6. Add custom domain

**Cost:** Free tier available, then $5-12/month

---

## Domain Setup (hcns.ug)

### Get Domain
1. Go to any registrar:
   - **Local:** .ug Domains Registry (https://registry.ug)
   - **International:** NameCheap, GoDaddy, Hover

2. Register `hcns.ug` (~USD $30-50/year for .ug)

### DNS Configuration

After hosting is set up, point domain to hosting:

**For Vercel:**
```
Add CNAME record:
Name: www
Value: cname.vercel-dns.com

(Or use Vercel's nameservers)
```

**For Netlify:**
```
Add NAMESERVERS:
dns1.p01.nsone.net
dns2.p01.nsone.net
dns3.p01.nsone.net
dns4.p01.nsone.net
```

**For Shared Hosting:**
```
Point nameservers to hosting provider's nameservers
OR add A record to hosting IP address
```

---

## HTTPS/SSL Setup

### Auto HTTPS (Recommended)
- Vercel: ✅ Automatic
- Netlify: ✅ Automatic  
- AWS S3 + CloudFront: ✅ Free Let's Encrypt
- Shared Hosting: ✅ Usually included (auto-renew)
- DigitalOcean: ✅ Free Let's Encrypt

### Manual HTTPS Setup (if needed)
```bash
# Using Let's Encrypt (free)
sudo certbot certonly --standalone -d hcns.ug www.hcns.ug

# Auto-renew
sudo certbot renew --dry-run
```

---

## Post-Deployment Testing

### Essential Tests
1. **Visit website:** https://hcns.ug
2. **Test booking form:** Submit to ensure EmailJS works
3. **Test payment:** Use test card 4242 4242 4242 4242
4. **Admin dashboard:** Verify login works
5. **Mobile test:** Open on phone
6. **Speed test:** https://pagespeed.web.dev
7. **SSL test:** https://www.ssllabs.com/ssltest

### Monitor Performance
```bash
# Check response time
curl -I https://hcns.ug

# Check asset loading
lighthouse https://hcns.ug --view
```

---

## Continuous Deployment

### Auto-Deploy on Git Push
**Option 1: Vercel (Recommended)**
- Any push to main branch = automatic deployment
- No CI/CD setup needed

**Option 2: GitHub Actions**
```yaml
# .github/workflows/deploy.yml
name: Deploy to FTP
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: SamKirkland/FTP-Deploy-Action@4.3.4
        with:
          server: your-ftp-server.com
          username: ${{ secrets.FTP_USERNAME }}
          password: ${{ secrets.FTP_PASSWORD }}
```

---

## Monitoring & Maintenance

### Set Up Alerts
1. **Uptime Monitoring:** UptimeRobot (free) or StatusCake
2. **Email Monitoring:** EmailJS dashboard
3. **Error Tracking:** Sentry (free tier)

### Regular Maintenance
- Weekly: Check admin dashboard for new bookings
- Monthly: Review website traffic analytics
- Quarterly: Update business info if needed
- Yearly: Renew domain and SSL certificate

### Backup Strategy
```bash
# Backup website files
zip -r hcns-backup-$(date +%Y%m%d).zip .

# Upload to cloud (Google Drive, Dropbox, AWS S3)
# Keep at least 3 months of backups
```

---

## Rollback Procedure

If something goes wrong:

**Option 1: Vercel**
```
Go to Deployments → Click previous working version → Promote to Production
```

**Option 2: FTP/Shared Hosting**
```
Restore from backup zip file
Or manually revert files
```

**Option 3: GitHub**
```bash
git revert <commit-hash>
git push origin main
```

---

## Email Forwarding (Optional)

Set up email for business:

**Option:** Use your domain email address (info@hcns.ug)

1. Most domain registrars offer free email forwarding
2. Or use: Zoho Mail (free tier), Gmail for Business
3. Forward to personal mobile number

---

## Analytics Setup

### Option 1: Google Analytics (Free)
```html
<!-- Add to index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Option 2: Simple Analytics
- Easy GDPR-compliant alternative
- Privacy-focused tracking

---

## Troubleshooting Deployment

| Issue | Solution |
|-------|----------|
| Website shows 404 | Ensure root `index.html` is deployed |
| CSS/JS not loading | Check file paths, might need to adjust for subdirectory |
| Forms not sending emails | Verify EmailJS keys, check CORS settings |
| Payments not working | Check Flutterwave key, verify HTTPS |
| Domain not pointing | Wait 24-48 hours for DNS propagation |
| Too slow loading | Compress images, enable CDN, minify CSS/JS |

---

## Production Checklist - Final

Before going live to Uganda market:
- [ ] Domain registered (hcns.ug)
- [ ] Hosted on reliable server with HTTPS
- [ ] Real API keys configured
- [ ] Admin passphrase secure and strong
- [ ] Test booking → email works
- [ ] Test payment → shows in admin
- [ ] Contact form → received via email
- [ ] Mobile responsive tested
- [ ] Phone numbers verified (+256 762 562593)
- [ ] WhatsApp integration working
- [ ] Google Business Profile created
- [ ] Backup strategy in place
- [ ] Monitoring set up

---

**Status:** Ready to Deploy ✅
**Support:** Contact HCNS team
