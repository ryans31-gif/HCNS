(() => {
  const config = window.HCNS_CONFIG || {};
  const guard = document.getElementById('guard');
  const unlockBtn = document.getElementById('unlock-btn');
  const passInput = document.getElementById('passphrase-input');
  const guardStatus = document.getElementById('guard-status');

  const bookingsTable = document.getElementById('bookings-table');
  const messagesTable = document.getElementById('messages-table');
  const paymentsTable = document.getElementById('payments-table');

  const readData = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch (err) {
      return [];
    }
  };

  const renderTable = (tableEl, rows, cols) => {
    if (!tableEl) return;
    tableEl.innerHTML = '';
    rows.forEach(row => {
      const tr = document.createElement('tr');
      tr.className = 'border-b border-rose-50';
      cols.forEach(col => {
        const td = document.createElement('td');
        td.className = 'px-4 py-2 align-top';
        td.textContent = row[col] || '';
        tr.appendChild(td);
      });
      tableEl.appendChild(tr);
    });
    if (!rows.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = cols.length;
      td.className = 'px-4 py-3 text-slate-500';
      td.textContent = 'No records yet.';
      tr.appendChild(td);
      tableEl.appendChild(tr);
    }
  };

  const filterList = (list, term) => {
    if (!term) return list;
    const t = term.toLowerCase();
    return list.filter(item =>
      Object.values(item).some(v => String(v || '').toLowerCase().includes(t))
    );
  };

  const refresh = () => {
    const bookings = readData('bookings');
    const messages = readData('messages');
    const payments = readData('payments');

    const bookingsTerm = document.getElementById('bookings-filter').value;
    const messagesTerm = document.getElementById('messages-filter').value;
    const paymentsTerm = document.getElementById('payments-filter').value;

    renderTable(bookingsTable, filterList(bookings, bookingsTerm), ['name','phone','location','service','date','time','notes']);
    renderTable(messagesTable, filterList(messages, messagesTerm), ['name','phone','message','createdAt']);
    renderTable(paymentsTable, filterList(payments, paymentsTerm), ['name','phone','service','amount','channel','txRef','createdAt']);
  };

  const bindClear = (btnId, key) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      localStorage.removeItem(key);
      refresh();
    });
  };

  const bindFilter = (id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', refresh);
  };

  bindClear('clear-bookings', 'bookings');
  bindClear('clear-messages', 'messages');
  bindClear('clear-payments', 'payments');
  bindFilter('bookings-filter');
  bindFilter('messages-filter');
  bindFilter('payments-filter');

  const hex = (buffer) => Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, '0')).join('');
  const hashString = async (str) => {
    const data = new TextEncoder().encode(str);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return hex(digest);
  };

  const ATTEMPT_LIMIT = 5;
  const LOCK_MINUTES = 5;
  const LOCK_KEY = 'hcns_admin_lock_until';

  const isLocked = () => {
    const until = Number(localStorage.getItem(LOCK_KEY) || 0);
    return Date.now() < until;
  };

  const setLock = () => {
    const until = Date.now() + LOCK_MINUTES * 60 * 1000;
    localStorage.setItem(LOCK_KEY, String(until));
  };

  let attempts = 0;

  const checkPass = async (pass) => {
    if (!pass) return false;
    if (config.adminPassHash) {
      const hashed = await hashString(pass);
      return hashed === config.adminPassHash;
    }
    if (config.adminPassphrase) {
      return pass === config.adminPassphrase;
    }
    return false;
  };

  const tryUnlock = async () => {
    if (isLocked()) {
      guardStatus.textContent = `Too many attempts. Try again in ${LOCK_MINUTES} minutes.`;
      return;
    }
    const pass = passInput.value.trim();
    if (!config.adminPassphrase && !config.adminPassHash) {
      guardStatus.textContent = 'Configure adminPassphrase or adminPassHash in js/config.js';
      return;
    }
    const ok = await checkPass(pass);
    if (ok) {
      guard?.classList.add('hidden');
      attempts = 0;
      localStorage.removeItem(LOCK_KEY);
      refresh();
    } else {
      attempts += 1;
      guardStatus.textContent = 'Incorrect passphrase.';
      if (attempts >= ATTEMPT_LIMIT) {
        setLock();
        guardStatus.textContent = `Locked after ${ATTEMPT_LIMIT} attempts. Try again in ${LOCK_MINUTES} minutes.`;
      }
    }
  };

  if (unlockBtn) {
    unlockBtn.addEventListener('click', tryUnlock);
    passInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        tryUnlock();
      }
    });
  }
})();
