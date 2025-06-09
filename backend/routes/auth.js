const speakeasy = require('speakeasy');
const express = require('express');
const passport = require('passport');
const { db } = require('./db');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login-failed' }),
  async (req, res) => {
    // 查找或创建用户
    let userId;
    const [rows] = await db.query(
      'SELECT user_id, mfa_enabled FROM users WHERE email = ?',
      [req.user.email]
    );
    if (rows.length > 0) {
      userId = rows[0].user_id;
      const mfaEnabled = !!rows[0].mfa_enabled;
      // 如果已启用 MFA，暂存会话并跳转到前端的验证页面
      if (mfaEnabled) {
        req.session.mfaTemp = {
          user_id: userId,
          email: req.user.email,
          username: req.user.name,
          avatar: req.user.avatar
        };
        return res.redirect('http://localhost:5173/mfa-challenge');
      }
    } else {
      // 插入新用户
      const [result] = await db.query(
        'INSERT INTO users (username, email, avatar) VALUES (?, ?, ?)',
        [req.user.name, req.user.email, req.user.avatar]
      );
      userId = result.insertId;
    }

    // 如果没有启用 MFA，写入 session 并正常跳转
    req.session.user = {
      user_id: userId,
      email: req.user.email,
      username: req.user.name,
      avatar: req.user.avatar
    };
    res.redirect('http://localhost:5173/home');
  }
);

module.exports = router;