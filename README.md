# HCNS - Home Care & Nursing Services

Premium static website for a home healthcare company in Uganda, built with HTML, CSS, and JavaScript.

## Structure

- `index.html` - main marketing website
- `pages/payment.html` - Flutterwave payment page
- `pages/admin.html` - local admin dashboard for bookings, messages, and payments
- `css/custom.css` - brand styling and offline-safe utility fallback
- `js/main.js` - navigation, reveal animations, counters
- `js/booking.js` - booking and contact form handling
- `js/payment.js` - payment gateway handling
- `js/admin.js` - admin dashboard access and local data tables
- `js/config.js` - local runtime configuration

## Local Preview

Run from the project root:

```powershell
python -m http.server 8020
```

Open:

- `http://localhost:8020/index.html`
- `http://localhost:8020/pages/payment.html`
- `http://localhost:8020/pages/admin.html`

## Configuration

Edit `js/config.js`:

- `emailjsServiceId`
- `emailjsTemplateBooking`
- `emailjsTemplateContact`
- `emailjsPublicKey`
- `flutterwavePublicKey`
- `adminPassHash`

The current admin login uses SHA-256 hash verification. The configured passphrase hash matches the chosen admin passphrase.

## Booking and Contact

- If EmailJS is configured, submissions are sent through EmailJS.
- If EmailJS is not configured or unavailable, submissions are still saved in browser `localStorage`.
- Admin dashboard reads `localStorage` keys: `bookings`, `messages`, `payments`.

## Payments

- Flutterwave is wired in test/demo mode.
- Add a valid public key in `js/config.js` before using live sandbox checkout.
- Successful transactions are written to `localStorage` and visible in the admin dashboard.

## Deployment

Deploy to any static host:

- Netlify
- Vercel
- GitHub Pages
- cPanel / shared hosting

Upload the full project as-is and ensure `robots.txt` and `sitemap.xml` stay at the site root.

## Notes

- The site is designed to remain readable even if CDN assets fail to load.
- Local SVG illustrations are included for gallery and equipment sections to reduce external dependencies.
