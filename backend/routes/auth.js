const express = require('express');
const passport = require('passport');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

//router.get('/google/callback',
  //passport.authenticate('google', {
    //failureRedirect: '/login',
    //session: false
  //}),
  //(req, res) => {
    //res.redirect(`http://localhost:5173/login-success?email=${req.user.email}`);
  //}
//);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login-failed' }),
  (req, res) => {
    req.session.user={
      email: req.user.email,
      username: req.user.name,
      avatar: req.user.photos?.[0]?.value    

    };
    
    res.redirect('http://localhost:5173/home');
  }
);

module.exports = router;