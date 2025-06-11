const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { db } = require('./db');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
require('dotenv').config(); 

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL;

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

    
    if (rows.length > 0) {
      await db.query(`
        UPDATE users
        SET username = ?
        WHERE email = ?
      `, [username, email]);

      const [updatedRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      return done(null, updatedRows[0]);
    }

    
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