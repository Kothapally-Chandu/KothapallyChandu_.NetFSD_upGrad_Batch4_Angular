// ===== Authentication Helpers for upGrad EMS =====

const ADMIN_EMAIL = 'admin@upgrad.com';
const ADMIN_PASSWORD = '12345';

/**
 * Attempt login with provided credentials.
 * @param {string} email
 * @param {string} password
 * @returns {boolean} true if login successful
 */
function login(email, password) {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    sessionStorage.setItem('isLoggedIn', 'true');
    return true;
  }
  return false;
}

/**
 * Logout the current user and redirect to login page.
 */
function logout() {
  sessionStorage.removeItem('isLoggedIn');
  window.location.href = 'login.html';
}

/**
 * Check if user is authenticated. Redirects to login if not.
 * Call on protected pages (events.html).
 */
function checkAuth() {
  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    alert('Please login to access this page.');
    window.location.href = 'login.html';
  }
}
