# HCNS Security Checklist

## 🔒 Critical Security Items

### API Keys & Credentials
- [ ] **EmailJS Keys**
  - Service ID replaced with real value
  - Template IDs match your templates
  - Public Key is current
  - Keys not shared publicly

- [ ] **Flutterwave Key**
  - Real public key set (not test key in production)
  - Key only visible to server-side code
  - Test mode disabled in production

- [ ] **Admin Passphrase**
  - Changed from default "demo123"
  - Using SHA-256 hash (not plain text in production)
  - Strong password (12+ chars, mixed case, numbers, symbols)
  - Safely stored - never shared via email/chat

### Environment Variables
- [ ] `.env` file created with sensitive data
- [ ] `.env` added to `.gitignore`
- [ ] `.env.example` provided without actual values
- [ ] No sensitive data in `js/config.js` (public file)
- [ ] Environment variables used for all secrets

### Data Security
- [ ] HTTPS enforced (all connections encrypted)
- [ ] SSL/TLS certificate valid and current
- [ ] Forms only submit over HTTPS
- [ ] No form data logged in client-side code
- [ ] Browser localStorage encryption considered for sensitive data

---

## 🛡️ Website Security

### Input Validation
- [ ] Phone number format validation
- [ ] Email validation
- [ ] Date/time fields validated
- [ ] No SQL injection vectors (N/A - no backend)
- [ ] XSS prevention (sanitize any user input displayed)

### Form Security
- [ ] CSRF tokens not needed (static site)
- [ ] CORS properly configured if API calls made
- [ ] Form submission rate-limited (server-side)
- [ ] Booking dates cannot be in the past

### Password Security
- [ ] Admin dashboards behind strong passwords
- [ ] Passwords never logged
- [ ] Failed login attempts locked out
- [ ] Session timeout implemented

### Authentication & Authorization
- [ ] Admin dashboard requires authentication
- [ ] 5-attempt lockout implemented
- [ ] No user accounts exposed
- [ ] Role-based access control (admin-only areas)

---

## 🔐 Admin Dashboard Security

### Access Control
- [ ] Passphrase protection enabled
- [ ] Password protected with SHA-256 hash
- [ ] Not accessible from direct URL without auth
- [ ] Session expires after inactivity (optional)

### Entry Attempts
- [ ] Maximum 5 failed attempts allowed
- [ ] 5-minute lockout after max attempts
- [ ] Lockout visible to user
- [ ] Lockout stored in localStorage

### Data Visibility
- [ ] Admin page discourage browsers from indexing
  ```html
  <meta name="robots" content="noindex, nofollow">
  ```
- [ ] No sensitive data in URL parameters
- [ ] LocalStorage not accessible by other sites

### Data Deletion
- [ ] Users warned before clearing data
- [ ] Option to export/backup before delete
- [ ] Clear button only in authenticated state

---

## 🌐 Network Security

### HTTPS/SSL
- [ ] HTTPS enabled on all pages
- [ ] Mixed content warnings resolved
- [ ] Security headers configured:
  ```
  Content-Security-Policy
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  ```

### Third-Party Libraries
- [ ] Tailwind CDN from trusted source
- [ ] FontAwesome CDN from official source
- [ ] EmailJS from official CDN
- [ ] Flutterwave from official source
- [ ] Google Fonts from secure connection

### CORS
- [ ] CORS headers properly set
- [ ] Only trusted domains allowed
- [ ] No overly permissive CORS settings

---

## 🔍 Monitoring & Logging

### Error Tracking
- [ ] Error logging in place (Sentry or similar)
- [ ] No sensitive data in error messages
- [ ] Stack traces not exposed to users
- [ ] Errors logged server-side, not client

### Activity Monitoring
- [ ] Track failed login attempts
- [ ] Monitor admin dashboard access
- [ ] Log payment transactions
- [ ] Log booking submissions

### Performance Monitoring
- [ ] Monitor page load times
- [ ] Track API response times
- [ ] Monitor downtime/uptime
- [ ] UptimeRobot or similar configured

---

## 📝 Code & Version Control

### Git Configuration
- [ ] `.gitignore` includes:
  - `js/config.js` (real keys)
  - `.env`
  - `.env.local`
  - `node_modules/`
  - `*.log`
  - IDE files (.vscode, .idea)

- [ ] Sensitive data never committed
- [ ] Commit history checked for leaks
- [ ] GitHub/GitLab private if needed

### Code Security
- [ ] No hardcoded secrets in code
- [ ] No debug mode in production
- [ ] No console.log() with sensitive data
- [ ] Comments don't reveal secrets

---

## 🚀 Deployment Security

### Pre-Deployment
- [ ] All config values updated for production
- [ ] Test mode disabled
- [ ] Admin password changed
- [ ] API keys verified correct

### Hosting Security
- [ ] DDoS protection enabled (Cloudflare, etc.)
- [ ] Regular backups scheduled
- [ ] Auto-renewal for SSL certificates
- [ ] Firewall rules configured
- [ ] Unauthorized access prevented

### Updates & Patches
- [ ] Keep dependencies updated
- [ ] Regular security audits
- [ ] Monitor for vulnerabilities (Snyk, GitHub)
- [ ] Review security advisories monthly

---

## 👥 User Data Protection

### Privacy Policy
- [ ] Privacy policy page created
  ```html
  <!-- Add to footer -->
  <a href="privacy-policy.html">Privacy Policy</a>
  ```
- [ ] Clearly states what data is collected
- [ ] Explains how data is used
- [ ] Specifies retention periods

### Data Minimization
- [ ] Collect only necessary data
- [ ] No over-collecting personal information
- [ ] GDPR compliant (if serving EU users)

### Data Retention
- [ ] Bookings kept for X days/months
- [ ] Messages archived after 90 days
- [ ] Payments kept per legal requirements
- [ ] Clear deletion policy

### Data Deletion
- [ ] Users can request data deletion
- [ ] Easy admin option to clear old data
- [ ] Backups also deleted after retention period

---

## 📱 Payment Security

### Flutterwave
- [ ] Accept test payments only in test mode
- [ ] Live mode enabled only for production
- [ ] No manual card storage
- [ ] Webhook verification (if using webhooks)
- [ ] PCI DSS compliance via Flutterwave

### Payment Validation
- [ ] Verify payment before marking complete
- [ ] Transaction reference verified
- [ ] Amount verified matches form
- [ ] No duplicate payments

---

## 📧 Email Security

### EmailJS
- [ ] Email templates verified for security
- [ ] No sensitive data in email body
- [ ] From address is legitimate
- [ ] Reply-to address set correctly
- [ ] Email rate-limited per user

### Spam Prevention
- [ ] Contact form has CAPTCHA (optional but recommended)
  ```html
  <!-- Consider adding reCAPTCHA -->
  <script src="https://www.google.com/recaptcha/api.js"></script>
  ```
- [ ] Spam filtering enabled
- [ ] Unsubscribe option if mailing list

---

## 🧪 Testing & Validation

### Security Testing
- [ ] SQL injection testing (N/A - no database)
- [ ] XSS testing on all forms
- [ ] CSRF testing (N/A - no sessions)
- [ ] Password strength testing
- [ ] Breakage testing with special characters

### Penetration Testing (Optional)
- [ ] Have professional test website
- [ ] Fix all identified vulnerabilities
- [ ] Document remediation steps

---

## 📋 Compliance Checklist

### GDPR (if serving EU users)
- [ ] Privacy policy compliant
- [ ] Consent for data collection
- [ ] Data subject rights implemented
- [ ] Data processor agreements in place

### Uganda/Local Requirements
- [ ] Business registration verified
- [ ] Contact information accurate
- [ ] Licensed nursing service confirmed
- [ ] Terms & conditions clear

---

## 🚨 Incident Response Plan

### Security Breach
1. [ ] Immediately disable compromised key
2. [ ] Update config with new API keys
3. [ ] Review breach scope and impact
4. [ ] Notify affected users
5. [ ] Change admin password
6. [ ] Document incident

### Data Loss
1. [ ] Restore from latest backup
2. [ ] Verify data integrity
3. [ ] Check for ongoing issues
4. [ ] Improve backup procedures

### Compromised Admin Account
1. [ ] Change admin password immediately
2. [ ] Review admin activity logs
3. [ ] Clear unauthorized sessions
4. [ ] Monitor for suspicious activity

---

## Regular Security Tasks

### Weekly
- [ ] Review new bookings/suspicious entries
- [ ] Check payment transactions
- [ ] Monitor admin access logs

### Monthly
- [ ] Review security updates for dependencies
- [ ] Check SSL certificate expiry
- [ ] Audit admin dashboard activity
- [ ] Backup verification

### Quarterly
- [ ] Security audit of code
- [ ] Review OWASP Top 10
- [ ] Update security documentation
- [ ] Test disaster recovery

### Yearly
- [ ] Full security assessment
- [ ] Penetration testing
- [ ] Update security policies
- [ ] Team security training

---

## Security Resources

### Learn More
- [OWASP Top 10 2021](https://owasp.org/Top10/)
- [Web Security Academy](https://portswigger.net/web-security)
- [CWE Most Dangerous](https://cwe.mitre.org/top25/)

### Tools
- **SSL Test:** https://www.ssllabs.com/ssltest/
- **Security Headers:** https://securityheaders.com/
- **Dependency Checker:** https://snyk.io/
- **Password Generator:** https://passwordsgenerator.net/

---

## Support Contacts

**For Security Issues:**
- Report privately to HCNS team
- DO NOT post vulnerabilities publicly
- Allow 90 days for remediation
- Responsible disclosure appreciated

**Emergency:**
- Phone: +256 762 562593
- WhatsApp: +256 762 562593

---

**Last Reviewed:** March 2026
**Status:** ✅ Security Checklist Complete
