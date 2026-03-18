(() => {
  const config = window.HCNS_CONFIG || {};
  const paymentForm = document.getElementById('payment-form');
  const statusEl = document.getElementById('payment-status');
  const momoBtn = document.getElementById('pay-momo');
  const cardBtn = document.getElementById('pay-card');

  const storePayment = (payload) => {
    try {
      const list = JSON.parse(localStorage.getItem('payments') || '[]');
      list.unshift(payload);
      localStorage.setItem('payments', JSON.stringify(list));
    } catch (err) {
      console.warn('Failed to store payment', err);
    }
  };

  const startCheckout = (channel) => {
    if (!paymentForm || !statusEl) return;
    const formData = new FormData(paymentForm);
    const amount = Number(formData.get('amount') || 0);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const service = String(formData.get('service') || '').trim();

    if (!name || !phone || !service) {
      statusEl.textContent = 'Please complete all payment fields first.';
      return;
    }
    if (!amount) {
      statusEl.textContent = 'Amount is required.';
      return;
    }
    const pubKey = config.flutterwavePublicKey || 'FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxx-X';
    if (pubKey.includes('xxxxxxxx')) {
      statusEl.textContent = 'Add your Flutterwave public key in js/config.js to enable payments.';
      return;
    }
    if (typeof FlutterwaveCheckout !== 'function') {
      statusEl.textContent = 'Payment gateway is unavailable right now. Please try again when connected.';
      return;
    }
    const txRef = `HCNS-${Date.now()}`;
    statusEl.textContent = 'Opening payment...';
    FlutterwaveCheckout({
      public_key: pubKey,
      tx_ref: txRef,
      amount,
      currency: 'UGX',
      country: 'UG',
      payment_options: 'card,mobilemoneyuganda,mobilemoneyrwanda,ussd',
      customer: { email: 'client@hcns.ug', phone_number: phone, name },
      customizations: {
        title: 'HCNS Home Care Payment',
        description: service || 'Home nursing service',
        logo: '../images/favicon.png'
      },
      callback: function(resp) {
        if (!resp || !resp.status || resp.status !== 'successful') {
          statusEl.textContent = 'Payment was not completed.';
          return;
        }
        statusEl.textContent = 'Payment received. HCNS will contact you shortly.';
        storePayment({
          name, phone, service, amount,
          channel: channel === 'card' ? 'Card' : 'Mobile Money',
          txRef,
          flutterwaveId: resp.transaction_id,
          createdAt: new Date().toISOString()
        });
      },
      onclose: function() {
        statusEl.textContent = 'Payment window closed.';
      }
    });
  };

  if (momoBtn) momoBtn.addEventListener('click', () => startCheckout('momo'));
  if (cardBtn) cardBtn.addEventListener('click', () => startCheckout('card'));

  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
})();
