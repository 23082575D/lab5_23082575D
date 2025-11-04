document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const usernameEl = document.getElementById('username');
  const passwordEl = document.getElementById('password');

  console.log({ loginBtn: !!loginBtn, usernameEl: !!usernameEl, passwordEl: !!passwordEl });

  if (!loginBtn) return;

  loginBtn.addEventListener('click', async () => {
    const username = (usernameEl.value || '').trim();
    const password = (passwordEl.value || '').trim();

    if (!username || !password) {
      alert('Username and password cannot be empty');
      return;
    }

    const fd = new FormData();
    fd.append('username', username);
    fd.append('password', password);

    try {
      const resp = await fetch('/auth/login', {
        method: 'POST',
        body: fd,
        credentials: 'same-origin',
      });

      let data = null;
      try {
        data = await resp.json();
      } catch (e) {
        data = null;
      }

      if (!resp.ok) {
        const msg = data && data.message ? data.message : `HTTP ${resp.status}`;
        alert(msg);
        return;
      }

      if (data && data.status === 'success' && data.user) {
        alert(`Logged as \`${data.user.username}\` (${data.user.role})`);
        window.location.href = '/index.html';
        return;
      }

      alert('Unknown error');
    } catch (err) {
      console.error('login fetch error', err);
      alert('Network or server error');
    }
  });

  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      window.location.href = '/register.html';
    });
  }
});
