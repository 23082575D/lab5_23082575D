import fs from 'fs/promises';
import client from './dbclient.js';

async function init_db() {
  try {
    const users = client.db('lab5db').collection('users');
    const count = await users.countDocuments();

    if (count === 0) {
      const data = await fs.readFile('./users.json', 'utf-8');
      const userArray = JSON.parse(data);
      const result = await users.insertMany(userArray);
      console.log(`Added #${result.insertedCount} users`);
    }
  } catch (err) {
    console.error('Unable to initialize the database!');
  }
}

async function validate_user(username, password) {
  if (!username || !password) return false;

  try {
    const users = client.db('lab5db').collection('users');
    const user = await users.findOne({ username, password });
    if (!user) return false;
    return user;
  } catch (err) {
    console.error('Unable to fetch from database!');
    return false;
  }
}

async function update_user(username, password, role, enabled) {
  try {
    const users = client.db('lab5db').collection('users');
    const result = await users.updateOne(
      { username },
      {
        $set: {
          username,
          password,
          role,
          enabled,
        },
      },
      { upsert: true }
    );

    if (result.upsertedCount === 1) {
      console.log('Added 1 user');
    } else {
      console.log('Added 0 user');
    }

    return true;
  } catch (err) {
    console.error('Unable to update the database!');
    return false;
  }
}

async function fetch_user(username) {
  try {
    const users = client.db('lab5db').collection('users');
    const user = await users.findOne({ username });
    return user;
  } catch (err) {
    console.error('Unable to fetch from database!');
    return null;
  }
}

async function username_exist(username) {
  try {
    const user = await fetch_user(username);
    return user !== null;
  } catch (err) {
    console.error('Unable to fetch from database!');
    return false;
  }
}

export { validate_user, update_user, fetch_user, username_exist };

init_db().catch(console.dir);
