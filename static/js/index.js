document.addEventListener('DOMContentLoaded', async () => {
  try {
    const resp = await fetch('/auth/me', {
      credentials: 'same-origin',
    });

    let data = null;
    try {
      data = await resp.json();
    } catch (e) {
      data = null;
    }

    if (!resp.ok || data.status !== 'success') {
      alert('Please login');
      window.location.href = '/login.html';
      return;
    }

    const userSpan = document.getElementById('user');
    const roleSpan = document.getElementById('role');
    if (userSpan && roleSpan && data.user) {
      userSpan.textContent = data.user.username;
      roleSpan.textContent = `(${data.user.role})`;
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        if (confirm('Confirm to logout?')) {
          await fetch('/auth/logout', {
            method: 'POST',
            credentials: 'same-origin',
          });
          window.location.href = '/login.html';
        }
      });
    }
  } catch (err) {
    window.location.href = '/login.html';
  }
});
