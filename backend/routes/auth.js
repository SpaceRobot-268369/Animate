const speakeasy = require('speakeasy');
const express = require('express');
const passport = require('passport');
const { db } = require('./db');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login-failed' }),
  async (req, res) => {
    const [rows] = await db.query(
      'SELECT user_id, mfa_enabled FROM users WHERE email = ?',
      [req.user.email]
    );

    if (rows.length === 0) {
      return res.redirect('/login-failed');
    }

    const userId = rows[0].user_id;
    const mfaEnabled = !!rows[0].mfa_enabled;

    // MFA 启用则跳转
    if (mfaEnabled) {
      req.session.mfaTemp = {
        user_id: userId,
        email: req.user.email,
        username: req.user.username,
        avatar: req.user.avatar
      };
      return res.redirect('http://localhost:5173/mfa-challenge');
    }

    // ✅ 将 passport 中的完整用户对象也写入到 session.user
    req.session.user = req.user;

    // ✅ 正常跳转
    res.redirect('http://localhost:5173/home');
  }
);

module.exports = router;