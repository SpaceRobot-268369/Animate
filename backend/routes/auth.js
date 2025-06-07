const express = require('express');
const passport = require('passport');
const { db } = require('./db');
const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login-failed' }),
  async (req, res) => {
    // 查找现有用户
    const [rows] = await db.query(
      'SELECT user_id FROM users WHERE email = ?',
      [req.user.email]
    );
    let userId;
    if (rows.length > 0) {
      userId = rows[0].user_id;
    } else {
      // 如果不存在，就插入新用户
      const [result] = await db.query(
        'INSERT INTO users (username, email, avatar) VALUES (?, ?, ?)',
        [req.user.name, req.user.email, req.user.avatar]
      );
      userId = result.insertId;
    }
    // 将完整用户信息写入 session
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