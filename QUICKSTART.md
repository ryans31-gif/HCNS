# 🚀 HCNS Website - Quick Start Guide

**Time to launch:** 5 minutes (local) | 30 minutes (production)

---

## Instant Local Setup

### Windows
```bash
# Option 1: Using Python (pre-installed)
python -m http.server 8000
# Visit http://localhost:8000

# Option 2: Using Node.js
npx http-server

# Option 3: Using VS Code
# Install "Live Server" extension
# Right-click index.html → Open with Live Server
```

### Mac/Linux
```bash
# Option 1: Python
python3 -m http.server 8000

# Option 2: Node.js
npx http-server

# Option 3: Built-in
python -m SimpleHTTPServer 8000
```

✅ **Website is now live at http://localhost:8000**

---

## Configuration (2 Minutes)

### Step 1: Set Admin Password
Edit `js/config.js`:
```javascript
adminPassphrase: "your-secure-password-123"
```

### Step 2: Get Test API Keys (Optional - for testing only)

**EmailJS (Free):**
1. Go to https://www.emailjs.com/
2. Sign up → Verify email
3. Create email service
4. Create templates (booking + contact)
5. Copy: Service ID, Template IDs, Public Key
6. Update `js/config.js`

**Flutterwave (Test):**
1. Go to https://www.flutterwave.com/
2. Create account
3. Go to Settings → API Keys
4. Copy PUBLIC KEY (test key starts with `FLWPUBK_TEST`)
5. Update `js/config.js`

### Step 3: Test Forms

1. **Open browser:** http://localhost:8000
2. **Fill booking form:** Name, Phone, Location, Service, Date/Time
3. **Click "Book Home Visit"**
4. **Check admin dashboard:** Pages → Admin (password: your-password)

✅ **Forms are working!**

---

## Test Payment

### Flutterwave Test Credentials
**Mobile Money:**
- Phone: 256772123456
- OTP: 123456

**Test Card:**
- Number: 4242 4242 4242 4242
- Date: Any future date (MM/YY)
- CVV: 123

---

## Deploy to Live (30 Minutes)

### Option A: Vercel (Easiest)
```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Follow prompts
# 4. Get live URL immediately
```

### Option B: Netlify (Drop & Deploy)
1. Go to netlify.com
2. Drag & drop entire folder
3. Get live URL in 1 minute

### Option C: Traditional Hosting
1. Get FTP credentials from host
2. Upload all files to `/public_html/`
3. Update `js/config.js` with real API keys
4. Enable HTTPS

---

## Pre-Launch Checklist

- [ ] Admin password changed (strong password)
- [ ] Real EmailJS keys added (not test)
- [ ] Real Flutterwave key added (not test)
- [ ] All phone numbers updated (+256 762 562593)
- [ ] Test booking form → check email
- [ ] Test payment → real transaction
- [ ] Admin dashboard unlocks with password
- [ ] Mobile responsive (open on phone)
- [ ] HTTPS enabled on live site

---

## Customization (5 Minutes)

### Change Brand Colors
Edit `js/main.js` - Look for:
```javascript
colors: {
  primary: '#f6a5c0',      // Change hex color
  primaryDark: '#e58bb0',
  light: '#fde6ef',
  soft: '#fff7fb'
}
```

### Update Phone Numbers
Search `index.html` for:
- `+256762562593` → Replace with your number
- `0709688972` → Replace alternative number

### Change Service List
Edit `index.html` - Find `<select name="service">`:
```html
<option>Your Service 1</option>
<option>Your Service 2</option>
```

### Update Hero Image
Replace `images/hero-nurse.jpg` with your image

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Forms not sending | Check EmailJS config, ensure domain is trusted |
| Payment fails | Verify Flutterwave key, check HTTPS |
| Admin won't unlock | Clear browser cache, verify password |
| Page looks broken | Refresh (Ctrl+Shift+R), clear cache |
| 404 errors | Ensure files uploaded to root directory |

---

## Support

**Issues/Questions?**
- 📱 WhatsApp: +256 762 562593
- 📞 Call: +256 762 562593
- 🕐 Available: 24/7

**Full documentation:** See `README.md`
**Deployment guide:** See `DEPLOYMENT.md`
**Security guide:** See `SECURITY.md`

---

## What's Included?

✅ Professional home page with all services
✅ Responsive mobile design
✅ Booking system (2 forms)
✅ Payment integration (Flutterwave)
✅ Admin dashboard (secure, password-protected)
✅ Contact/messaging system
✅ 24/7 WhatsApp integration
✅ SEO optimized (meta tags, sitemap, robots.txt)
✅ Email notifications (EmailJS)
✅ Browser data storage (localStorage)
✅ No backend/database required
✅ Zero server costs (use free hosting)

---

**Status:** ✅ Ready to Deploy
**Version:** 1.0
**Last Updated:** March 2026
