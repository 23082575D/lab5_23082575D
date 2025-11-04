document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  document.getElementById('submitBtn').onclick = async () => {
    const username = form.username.value.trim();
    const password = form.password.value;
    const confirm = form.confirmPassword.value;
    const role = form.role.value;

    if (!username || !password) return alert('Username and password cannot be empty');
    if (password !== confirm) return alert('Password mismatch!');
    if (!role) return alert('Please select your role');

    const fd = new URLSearchParams();
    fd.append('username', username);
    fd.append('password', password);
    fd.append('confirmPassword', confirm);
    fd.append('role', role);

    try {
      const r = await fetch('/auth/register', {
        method: 'POST',
        body: fd,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        credentials: 'same-origin',
      });

      const text = await r.text();
      let j;
      try {
        j = text ? JSON.parse(text) : { message: `HTTP ${r.status}` };
      } catch (e) {
        j = { message: 'Invalid response from server' };
      }

      if (j.status === 'success') {
        alert(`Welcome, ${j.user.username}!\nYou can login with your account now!`);
        location.href = '/login.html';
      } else {
        alert(j.message);
      }
    } catch {
      alert('Network error');
    }
  };
});
