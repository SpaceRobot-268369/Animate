const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { db } = require('./db');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

const GOOGLE_CLIENT_ID = '1027593523015-kog4157jukecm65h28ddeee3viof6idv.apps.googleusercontent.com';
const GOOGLE_CLIENT_SECRET = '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';
const CALLBACK_URL = 'http://localhost:3000/auth/google/callback';

passport.use(new GoogleStrategy({
  clientID: GOOGLE_CLIENT_ID,
  clientSecret: GOOGLE_CLIENT_SECRET,
  callbackURL: CALLBACK_URL
}, async (accessToken, refreshToken, profile, done) => {
  const email = profile.emails[0].value;
  const username = email.split('@')[0];
  const googleAvatarUrl = profile.photos?.[0]?.value || null;

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    // ✅ 用户已存在：只更新 username，不动 avatar
    if (rows.length > 0) {
      await db.query(`
        UPDATE users
        SET username = ?
        WHERE email = ?
      `, [username, email]);

      const [updatedRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      return done(null, updatedRows[0]);
    }

    // ✅ 插入新用户（不含 avatar）
    await db.query(`
      INSERT INTO users (
        username, email, role_id
      ) VALUES (?, ?, 1)
    `, [username, email]);

    // 查询生成的 user_id
    const [newUserRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    const newUser = newUserRows[0];
    const userId = newUser.user_id;

    // 下载头像并保存
    let avatarPath = null;
    if (googleAvatarUrl) {
      const response = await axios.get(googleAvatarUrl, { responseType: 'arraybuffer' });
      const ext = path.extname(new URL(googleAvatarUrl).pathname) || '.jpg';
      const filename = `${userId}${ext}`;
      const uploadDir = path.join(__dirname, 'public', 'uploads', 'avatars');
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, response.data);
      avatarPath = `/uploads/avatars/${filename}`;

      // 更新用户 avatar 字段
      await db.query('UPDATE users SET avatar = ? WHERE user_id = ?', [avatarPath, userId]);
      newUser.avatar = avatarPath; // 确保返回的用户信息包含 avatar
    }

    return done(null, newUser);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((user, done) => {
  done(null, user);
});