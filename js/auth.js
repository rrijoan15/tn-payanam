/* =========================================================
   TN PAYANAM — Authentication (Login / Sign Up / Logout)
   Stores user accounts locally in localStorage (no backend).
   Strictly deletes Payani AI chat history on logout.
   ========================================================= */

(function () {
  'use strict';

  const USERS_KEY = 'tnpayanam_users';
  const SESSION_KEY = 'tnpayanam_session';
  const CHAT_KEY = 'tnpayanam_chat_history';

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // Simple client-side password hash (portfolio demo, not server-grade crypto)
  function hashPassword(pw) {
    let h = 5381;
    const str = String(pw || '') + '::tnpayanam_salt_v1';
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h) + str.charCodeAt(i);
      h |= 0;
    }
    return 'h_' + Math.abs(h).toString(36);
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(user, remember) {
    const safeUser = {
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      homeTown: user.homeTown || '',
      loginAt: new Date().toISOString()
    };
    const serialized = JSON.stringify(safeUser);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, serialized);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
    }
    return safeUser;
  }

  function signUp({ name, email, phone, password, confirmPassword }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (String(password || '').length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    if (password !== confirmPassword) {
      return { ok: false, error: 'Passwords do not match.' };
    }

    const users = loadUsers();
    if (users.some(u => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please login.' };
    }

    const newUser = {
      name: cleanName,
      email: cleanEmail,
      phone: String(phone || '').trim(),
      homeTown: '',
      pwHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    const safe = setSession(newUser, true);
    return { ok: true, user: safe };
  }

  function login({ email, password, remember }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const users = loadUsers();
    const found = users.find(u => u.email === cleanEmail);
    if (!found) {
      return { ok: false, error: 'Account not found. Please Sign Up first.' };
    }
    if (found.pwHash !== hashPassword(password)) {
      return { ok: false, error: 'Incorrect password. Use Forgot Password if needed.' };
    }
    const safe = setSession(found, Boolean(remember));
    return { ok: true, user: safe };
  }

  function resetPassword({ email, newPassword }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (String(newPassword || '').length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    const users = loadUsers();
    const idx = users.findIndex(u => u.email === cleanEmail);
    if (idx === -1) {
      return { ok: false, error: 'No account found with that email.' };
    }
    users[idx].pwHash = hashPassword(newPassword);
    saveUsers(users);
    return { ok: true };
  }

  function updateProfile({ name, phone, homeTown }) {
    const session = getSession();
    if (!session) return { ok: false, error: 'Not signed in.' };
    const users = loadUsers();
    const idx = users.findIndex(u => u.email === session.email);
    const updated = {
      ...session,
      name: String(name || session.name).trim(),
      phone: String(phone || '').trim(),
      homeTown: String(homeTown || '').trim()
    };
    if (idx !== -1) {
      users[idx].name = updated.name;
      users[idx].phone = updated.phone;
      users[idx].homeTown = updated.homeTown;
      saveUsers(users);
    }
    const remembered = Boolean(localStorage.getItem(SESSION_KEY));
    setSession(updated, remembered);
    return { ok: true, user: updated };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    // CRITICAL REQUIREMENT: Completely delete Payani AI chat history on logout!
    localStorage.removeItem(CHAT_KEY);
    sessionStorage.removeItem(CHAT_KEY);
    if (window.PayaniAI && typeof window.PayaniAI.clearHistory === 'function') {
      window.PayaniAI.clearHistory(true);
    }
  }

  window.TN_AUTH = {
    getSession,
    signUp,
    login,
    resetPassword,
    updateProfile,
    logout,
    CHAT_KEY
  };
})();
