const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { db } = require('../routes/db');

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
  const avatar = profile.photos?.[0]?.value || null;
  // fetch user email
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    // if user already exit
    if (rows.length > 0) {
      // ✅ 使用者已存在，更新名稱與頭像（可選同步）
      await db.query(`
        UPDATE users
        SET username = ?, avatar = ?
        WHERE email = ?
      `, [username, avatar, email]);

      const [updatedRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      return done(null, updatedRows[0]); // 回傳更新後的資料
    }

    
      
    await db.query(`
        INSERT INTO users (
          user_id,
          username,
          email,
          avatar,
          anime_preference,
          password,
          description,
          role_id
        )
        VALUES (UUID(), ?, ?, ?, NULL, NULL, NULL, 1)
      `, [username, email, avatar]);
    

    const [newUserRows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return done(null, newUserRows[0]);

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

