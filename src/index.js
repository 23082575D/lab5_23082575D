import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import login from './login.js';
import client from './dbclient.js';
import './userdb.js';

const app = express();
app.use(express.json());

app.use(
  session({
    secret: '23082575D_eie4432_lab5',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
    store: MongoStore.create({
      client,
      dbName: 'lab5db',
      collectionName: 'session',
    }),
  })
);

app.get('/', (req, res) => {
  if (req.session.logged) {
    res.redirect('/index.html');
  } else {
    res.redirect('/login.html');
  }
});

app.use('/auth', login);
app.use('/', express.static('static'));

app.listen(8080, () => {
  const now = new Date().toLocaleString('en-US', { timeZone: 'Asia/Hong_Kong' });
  console.log(now);
  console.log('Server started at http://127.0.0.1:8080');
});
