const speakeasy = require('speakeasy');
const express = require('express');
const passport = require('passport');
const { db } = require('./db');
const router = express.Router();
require('dotenv').config();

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

    if (mfaEnabled) {
      req.session.mfaTemp = {
        user_id: userId,
        email: req.user.email,
        username: req.user.username,
        avatar: req.user.avatar,
      };
      return res.redirect(`${process.env.CORS_ORIGIN}/mfa-challenge`);
    }

    // 克隆 passport.user 的所有字段
    const fullUser = { ...req.user };

    // 如果角色为 admin，添加字段
    if ([2, 3, 7].includes(fullUser.role_id)) {
      fullUser.admin = true;
    }

    // 保存完整 user 到 session
    req.session.user = fullUser;

    // 正常跳转
    // * or public network ?
    res.redirect(`${process.env.CORS_ORIGIN}/home`);
  }
);

module.exports = router;