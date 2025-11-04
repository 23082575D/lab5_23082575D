import express from 'express';
import multer from 'multer';
import { validate_user, update_user, fetch_user, username_exist } from './userdb.js';

const route = express.Router();
const form = multer();

route.post('/login', form.none(), async (req, res) => {
  const { username, password } = req.body;
  const user = await validate_user(username, password);
  if (user) {
    req.session.logged = true;
    req.session.username = username;
    req.session.role = user.role;
    res.json({ status: 'success', user });
  } else {
    res.status(401).json({ status: 'failed', message: 'Incorrect username and password' });
  }
});

route.post('/register', express.urlencoded({ extended: true }), async (req, res) => {
  const { username, password, confirmPassword, role } = req.body;

  if (!username || !password || !confirmPassword)
    return res.status(400).json({ status: 'failed', message: 'Missing fields' });

  if (password !== confirmPassword)
    return res.status(400).json({ status: 'failed', message: 'Passwords do not match' });

  if (username.length < 3)
    return res.status(400).json({ status: 'failed', message: 'Username must be at least 3 characters' });

  const exists = await username_exist(username);
  if (exists) return res.status(400).json({ status: 'failed', message: `Username ${username} already exists` });

  if (password.length < 8)
    return res.status(400).json({ status: 'failed', message: 'Password must be at least 8 characters' });

  if (!['student', 'user'].includes(role))
    return res.status(400).json({ status: 'failed', message: 'Role can only be \`student\` or \`user\`' });

  const ok = await update_user(username, password, role, true);
  ok
    ? res.json({ status: 'success', user: { username, role } })
    : res.status(500).json({ status: 'failed', message: 'Account created but unable to save into the database' });
});

route.post('/logout', (req, res) => {
  req.session.destroy();
  res.end();
});

route.get('/me', async (req, res) => {
  if (req.session.logged) {
    const u = await fetch_user(req.session.username);
    res.json({ status: 'success', user: { username: u.username, role: u.role } });
  } else {
    res.status(401).json({ status: 'failed', message: 'Unauthorized' });
  }
});

export default route;
