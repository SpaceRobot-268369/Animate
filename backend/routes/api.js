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



// this is the test for the login
router.post('/login', function(req, res) {
  console.log('login request received');
  console.log('Email:', req.body.email);
  console.log('Password:', req.body.password);
  res.json({ success: true, message: 'Login success' });
});



module.exports = router;
