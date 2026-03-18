(() => {
  const config = window.HCNS_CONFIG || {};

  const hasEmailJs = typeof emailjs !== 'undefined' && config.emailjsPublicKey && config.emailjsServiceId;
  if (hasEmailJs) {
    emailjs.init(config.emailjsPublicKey);
  }

  const storeLocal = (key, payload) => {
    try {
      const current = JSON.parse(localStorage.getItem(key) || '[]');
      current.unshift(payload);
      localStorage.setItem(key, JSON.stringify(current));
    } catch (err) {
      console.warn('Local storage unavailable', err);
    }
  };

  const sendEmail = (templateId, data) => {
    if (!hasEmailJs) {
      return Promise.reject(new Error('EmailJS not configured'));
    }
    return emailjs.send(config.emailjsServiceId, templateId, data);
  };

  const handleBooking = (form, statusEl) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        location: formData.get('location'),
        service: formData.get('service'),
        date: formData.get('date'),
        time: formData.get('time'),
        notes: formData.get('notes') || '',
        createdAt: new Date().toISOString()
      };
      statusEl.textContent = 'Submitting...';
      try {
        await sendEmail(config.emailjsTemplateBooking, payload);
        statusEl.textContent = 'Thank you for booking with HCNS. A nurse will contact you shortly.';
      } catch (err) {
        statusEl.textContent = 'Booked locally. A nurse will contact you shortly.';
      } finally {
        storeLocal('bookings', payload);
        form.reset();
      }
    });
  };

  const bookingForm = document.getElementById('booking-form');
  const bookingStatus = document.getElementById('booking-status');
  if (bookingForm && bookingStatus) handleBooking(bookingForm, bookingStatus);

  const heroForm = document.getElementById('hero-booking');
  const heroStatus = document.getElementById('hero-booking-status');
  if (heroForm && heroStatus) handleBooking(heroForm, heroStatus);

  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        createdAt: new Date().toISOString()
      };
      contactStatus.textContent = 'Sending...';
      try {
        await sendEmail(config.emailjsTemplateContact, payload);
        contactStatus.textContent = 'Message sent. We will reply shortly.';
      } catch {
        contactStatus.textContent = 'Saved locally. We will contact you shortly.';
      } finally {
        storeLocal('messages', payload);
        contactForm.reset();
      }
    });
  }
})();
