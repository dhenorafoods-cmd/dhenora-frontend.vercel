// DHENORA admin password authentication (no OTP/MFA).
// Credentials are verified by the Render API; never store the admin password in frontend code.
async function doLogin() {
  const email = (document.getElementById('adminEmail')?.value || '').trim().toLowerCase();
  const password = document.getElementById('adminSecret')?.value || '';
  const err = document.getElementById('gateErr');
  const btn = document.getElementById('adminLoginBtn');
  if (err) err.textContent = '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    if (err) err.textContent = 'Enter the administrator email and password.';
    return;
  }
  if (btn) { btn.disabled = true; btn.textContent = 'Signing in…'; }
  try {
    const result = await apiFetch('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (!result?.token) throw new Error('The server did not return an admin session.');
    sessionStorage.setItem('dhenora_admin_token', result.token);
    sessionStorage.setItem('dhenora_admin_email', result.admin?.email || email);
    document.getElementById('loginGate').style.display = 'none';
    document.getElementById('app').style.display = 'grid';
    const name = document.getElementById('sbAdminName');
    if (name) name.textContent = result.admin?.email || email;
    if (typeof initApp === 'function') initApp();
  } catch (error) {
    if (err) err.textContent = error.message || 'Admin sign-in failed.';
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Unlock Dashboard'; }
  }
}

function doLogout() {
  sessionStorage.removeItem('dhenora_admin_token');
  sessionStorage.removeItem('dhenora_admin_email');
  window.location.reload();
}
