var express = require('express');
var router = express.Router();


// router.use(function(req, res, next) {
//   console.log('request to the index received');
//   next();
// });

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


router.get('/login', function(req, res, next) {
  if(req.session.user == "guest") 
    res.redirect('/home');
  }
);

module.exports = router;
