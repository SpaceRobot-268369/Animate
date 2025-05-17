const e = require('express');
var express = require('express');
var router = express.Router();


var count = 0;




router.use('/', function(req, res, next) {
    // console.log('request to the api received');
    console.log(`${count} request to the api received`);
    count = count + 1;

    var {email, password} = req.body;
    console.log('Email:', email);
    console.log('Password:', password);
    next(); 
});


router.post('/login', function(req, res) {
  console.log('login request received');
  console.log('Email:', req.body.email);
  console.log('Password:', req.body.password);

  res.json({ success: true, message: 'Login success' });
});



module.exports = router;
