const e = require('express');
var express = require('express');
var router = express.Router();

// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';

const multer = require('multer');
const path = require('path');
const fs = require('fs');



// this is the test route for the database connection
// if successful, it will return the list of tables in the database
router.get('/test-db', async (req, res) => {
  try {
    console.log('successfully connected to the database');
    // Run SHOW TABLES query
    const [rows] = await req.db.query('SHOW TABLES');
    // Extract table names
    const tables = rows.map(row => Object.values(row)[0]);
    res.json({ success: true, tables });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ success: false, message: 'Database error' });
  }
});



// this is the test for the login, not useful
// router.post('/login', function(req, res) {
//   console.log('login request received');
//   console.log('Email:', req.body.email);
//   console.log('Password:', req.body.password);
//   res.json({ success: true, message: 'Login success' });
// });




// signup route
router.post('/auth/signup', async (req, res) => {
  try {
    const { username, email, password, confirmPassword, avatar } = req.body;
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }
    // Check if username or email already exists
    const [existing] = await req.db.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Username or email already taken.' });
    }


    await req.db.query(
      'INSERT INTO users (username, email, password, avatar) VALUES (?, ?, ?, ?)',
      [username, email, password, avatar]
    );

    req.session.user = { username, avatar };
    res.json({ success: true, message: 'Registered successfully', user: { username, avatar } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});



router.post('/auth/login', async (req, res) => {
  console.log(req.body)
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [results] = await req.db.query(
      'SELECT user_id, username, avatar FROM users WHERE email = ? AND password = ?',
      [email, password]
    );

    if (results.length === 1) {
      const user = results[0];
      req.session.user = {
        user_id: user.user_id,
        username: user.username,
        avatar: user.avatar,
      };
      res.json({ success: true, user: req.session.user });
    } else {
      res.status(401).json({ error: 'Invalid email or password.' });
    }
  } catch (err) {
    console.error('Login DB check error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});



// login status check
router.get('/auth/status', (req, res) => {
  if (req.session.user !== "guest") {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false, user: req.session.user });
  }
});




// logout route, destroy the session
router.get('/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});






// this is the test route for the database connection
// if successful, it will return the list of tables in the database
router.get('/test-db', async (req, res) => {
  try {
    console.log('successfully connected to the database');
    // Run SHOW TABLES query
    const [rows] = await req.db.query('SHOW TABLES');
    // Extract table names
    const tables = rows.map(row => Object.values(row)[0]);
    res.json({ success: true, tables });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ success: false, message: 'Database error' });
  }
});






// signup route
router.post('/auth/signup', async (req, res) => {
  try {
    const { username, email, password, confirmPassword, avatar } = req.body;
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }
    // Check if username or email already exists
    const [existing] = await req.db.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Username or email already taken.' });
    }


    await req.db.query(
      'INSERT INTO users (username, email, password, avatar) VALUES (?, ?, ?, ?)',
      [username, email, password, avatar]
    );

    req.session.user = { username, avatar };
    res.json({ success: true, message: 'Registered successfully', user: { username, avatar } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});



router.post('/auth/login', async (req, res) => {
  console.log(req.body)
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [results] = await req.db.query(
      'SELECT user_id, username, avatar FROM users WHERE email = ? AND password = ?',
      [email, password]
    );

    if (results.length === 1) {
      const user = results[0];
      req.session.user = {
        user_id: user.user_id,
        username: user.username,
        avatar: user.avatar,
      };
      res.json({ success: true, user: req.session.user });
    } else {
      res.status(401).json({ error: 'Invalid email or password.' });
    }
  } catch (err) {
    console.error('Login DB check error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});



// login status check
router.get('/auth/status', (req, res) => {
  if (req.session.user !== "guest") {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false, user: req.session.user });
  }
});




// logout route, destroy the session
router.get('/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});





// handle avatar upload
const avatarUploadPath = path.join(__dirname, '../public/uploads/avatars');
if (!fs.existsSync(avatarUploadPath)) {
  fs.mkdirSync(avatarUploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: avatarUploadPath,
  filename: (req, file, cb) => {
    if (req.session?.user?.user_id) {
      const ext = path.extname(file.originalname);
      cb(null, req.session.user.user_id + ext);
    } else {
      cb(new Error('Unauthorized'), '');
    }
  }
});

const upload = multer({ storage });

router.post('/upload/avatar', upload.single('avatar'), async (req, res) => {
  try {
    if (!req.session?.user?.user_id) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const userId = req.session.user.user_id;
    const ext = path.extname(req.file.originalname);
    const filename = userId + ext;

    await req.db.query(
      'UPDATE users SET avatar = ? WHERE user_id = ?',
      [filename, userId]
    );

    res.json({ success: true, avatar: filename });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to upload avatar' });
  }
});



router.get('/get_avatar', (req, res) => {
  try {
    if (!req.session?.user?.user_id) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const avatar = req.session.user.avatar;
    const avatarPath = path.join(__dirname, '../public/uploads/avatars', avatar);
    // console.log("======================")
    // console.log(avatar)
    // console.log("======================")

    if (avatar !== ''){
      res.sendFile(avatarPath);
    } else {
      const guestAvatarPath = path.join(__dirname, '../public/uploads/guest.png');
      res.sendFile(guestAvatarPath);
    }
  } catch (err) {
    console.error('Get avatar error:', err);
    console.log("sending guest avatar instead");
    // res.status(500).json({ error: 'Failed to get avatar' });
    const guestAvatarPath = path.join(__dirname, '../public/uploads/guest.png');
    res.sendFile(guestAvatarPath);
  }
});








module.exports = router;