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

      // 🔽 dynamically pick correct frontend base
      const origins = process.env.CORS_ORIGIN.split(',');
      const host = req.headers.host;
      const origin = origins.find(o => o.includes(host)) || origins[0];

      return res.redirect(`${origin}/mfa-challenge`);
    }

    // Clone passport user
    const fullUser = { ...req.user };

    if ([2, 3, 7].includes(fullUser.role_id)) {
      fullUser.admin = true;
    }

    req.session.user = fullUser;

    // 🔽 pick correct redirect base
    const origins = process.env.CORS_ORIGIN.split(',');
    const host = req.headers.host;
    const origin = origins.find(o => o.includes(host)) || origins[0];

    return res.redirect(`${origin}/home`);
  }
);

module.exports = router;