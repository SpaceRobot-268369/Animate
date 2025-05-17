const e = require('express');
var express = require('express');
var router = express.Router();


// var count = 0;



// test for backend and frontend connection, not useful
// router.use('/', function(req, res, next) {
//     // console.log('request to the api received');
//     console.log(`${count} request to the api received`);
//     count = count + 1;
//     var {email, password} = req.body;
//     console.log('Email:', email);
//     console.log('Password:', password);
//     next(); 
// });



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
      'SELECT username, avatar FROM users WHERE email = ? AND password = ?',
      [email, password]
    );

    if (results.length === 1) {
      const user = results[0];
      req.session.user = {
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








module.exports = router;
