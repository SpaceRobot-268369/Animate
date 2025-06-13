// const e = require('express');
var express = require('express');
var router = express.Router();
const bcrypt = require('bcryptjs');
// const bcrypt = require('bcrypt');  Handong Version


// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';
const { db } = require('./db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
// const axios = require('axios');
// const { error } = require('console');

// this is the test route for the database connection
// if successful, it will return the list of tables in the database
router.get('/test-db', async (req, res) => {
  try {
    console.log('successfully connected to the database');
    // Run SHOW TABLES query
    const [rows] = await req.db.query('SHOW TABLES');
    // Extract table names
    const tables = rows.map(row => Object.values(row)[0]);
    res.json({ success: true, tables });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ success: false, message: 'Database error' });
  }
});




// update password_hashed， only for update database data, used for only once
// router.get('/test/batch-hash-passwords', async (req, res) => {
//   try {
//     // 1. query all users for password_hashed with valued password 
//     const [users] = await req.db.query(
//       "SELECT user_id, password FROM users WHERE password IS NOT NULL AND (password_hashed IS NULL OR password_hashed = '')"
//     );

//     if (!users.length) {
//       return res.json({ message: "No users need to be updated." });
//     }

//     // 2. batch-encrypt and prepare to update 
//     for (const user of users) {
//       // skip empty password for better insurance 
//       if (!user.password) continue;

//       const hashed = await bcrypt.hash(user.password, 10);
//       await req.db.query(
//         "UPDATE users SET password_hashed = ? WHERE user_id = ?",
//         [hashed, user.user_id]
//       );
//     }

//     res.json({ message: "Passwords hashed and updated for all relevant users.", count: users.length });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });






// signup route
// note from Lucas, one merging conflict appears at this route
router.post('/auth/signup', async (req, res) => {
  try {
    const { username, email, password, confirmPassword, avatar } = req.body;
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }
    // Check if username or email already exists
    const [existing] = await req.db.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Username or email already taken.' });
    }
    // hash password with salt
    const hashedPassword = await bcrypt.hash(password, 10);

    await req.db.query(
      'INSERT INTO users (username, email,password_hashed,avatar) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword,avatar]
    );

    req.session.user = { username, avatar };
    res.json({ success: true, message: 'Registered successfully', user: { username, avatar } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});


// login status check
router.get('/auth/status', (req, res) => {
  if (req.session.user !== "guest") {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false, user: req.session.user });
  }
});


// logout route, destroy the session
router.get('/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});




router.get('/status', (req, res) => {
  if (req.session?.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});




// note from Lucas, one merging conflict appears at this route, post - /auth/login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [results] = await req.db.query(
      'SELECT user_id, is_active, suspension_reason, role_id, username, password_hashed, avatar, mfa_enabled, mfa_secret FROM users WHERE email = ?', 
      [email]
    );
    // INSECURED 
    //const query = `SELECT user_id, is_active, suspension_reason, role_id, username, password_hashed, avatar, mfa_enabled, mfa_secret FROM users WHERE email = '${email}'`;
    //const [results] = await req.db.query(query);

    if (results.length === 1) {
      const user = results[0];

      // suspend status check
      if (user.is_active === 0) {
        const reason = user.suspension_reason || "suspended by admin";
        
        // Log failed login due to suspension
        await req.db.query(
          'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
          [user.user_id, 1, 0]
        );

        return res.status(403).json({ error: `your account has been suspend, due to ${reason}` });
      }

      const isMatch = await bcrypt.compare(password, user.password_hashed);
      if (!isMatch) {
        // Log failed login attempt
        await req.db.query(
          'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
          [user.user_id, 1, 0]
        );
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const role_id = user.role_id;
      const admin_status = [2, 3, 7].includes(role_id);

      // If MFA is enabled, store temp session and return early
      if (user.mfa_enabled) {
        req.session.mfaTemp = {
          user_id: user.user_id,
          username: user.username,
          avatar: user.avatar,
          admin: admin_status,
          role_id: user.role_id
        };

        // Log success login step 1 (before MFA validation)
        await req.db.query(
          'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
          [user.user_id, 1, 1]
        );

        return res.json({ mfaRequired: true });
      }

      req.session.user = {
        user_id: user.user_id,
        username: user.username,
        avatar: user.avatar,
        admin: admin_status,
        role_id: user.role_id
      };

      // Log successful login
      await req.db.query(
        'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
        [user.user_id, 1, 1]
      );

      return res.json({ success: true, user: req.session.user });
    } else {
      // Cannot determine user_id if email is not found — skip logging
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
  } catch (err) {
    console.error('Login DB check error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  } finally {
    console.log('================= end ===================');
  }
});


// get avatar 
router.get('/get_avatar', (req, res) => {
  try {
    if (!req.session?.user?.user_id) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const avatar = req.session.user.avatar;
    const avatarPath = path.join(__dirname, '../public/uploads/avatars', avatar);
    // console.log("======================")
    // console.log(avatar)
    // console.log("======================")

    if (avatar !== ''){
      res.sendFile(avatarPath);
    } else {
      const guestAvatarPath = path.join(__dirname, '../public/uploads/guest.png');
      res.sendFile(guestAvatarPath);
    }
  } catch (err) {
    console.error('Get avatar error:', err);
    console.log("sending guest avatar instead");
    // res.status(500).json({ error: 'Failed to get avatar' });
    const guestAvatarPath = path.join(__dirname, '../public/uploads/guest.png');
    res.sendFile(guestAvatarPath);
  }
});



// handle avatar upload
const avatarUploadPath = path.join(__dirname, '../public/uploads/avatars');
if (!fs.existsSync(avatarUploadPath)) {
  fs.mkdirSync(avatarUploadPath, { recursive: true });
}
const storage = multer.diskStorage({
  destination: avatarUploadPath,
  filename: (req, file, cb) => {
    if (req.session?.user?.user_id) {
      const ext = path.extname(file.originalname);
      cb(null, req.session.user.user_id + ext);
    } else {
      cb(new Error('Unauthorized'), '');
    }
  }
});
const upload = multer({ storage });
router.post('/upload/avatar', upload.single('avatar'), async (req, res) => {
  try {
    if (!req.session?.user?.user_id) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const userId = req.session.user.user_id;
    const ext = path.extname(req.file.originalname);
    const filename = userId + ext;

    await req.db.query(
      'UPDATE users SET avatar = ? WHERE user_id = ?',
      [filename, userId]
    );

    res.json({ success: true, avatar: filename });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to upload avatar' });
  }
});






// // admin-only: initialize roles table with structure and default roles
// router.get('/api', async (req, res) => {
//   try {
//     const createTableQuery = `
//       CREATE TABLE IF NOT EXISTS roles (
//         role_id INT AUTO_INCREMENT PRIMARY KEY,
//         role_name VARCHAR(50) NOT NULL UNIQUE,
//         level INT NOT NULL DEFAULT 1,
//         can_manage_users BOOLEAN NOT NULL DEFAULT FALSE,
//         can_manage_content BOOLEAN NOT NULL DEFAULT FALSE,
//         can_access_admin_panel BOOLEAN NOT NULL DEFAULT FALSE,
//         can_manage_roles BOOLEAN NOT NULL DEFAULT FALSE,
//         description TEXT
//       );
//     `;

//     const seedRolesQuery = `
//       INSERT IGNORE INTO roles (role_name, level, can_manage_users, can_manage_content, can_access_admin_panel, can_manage_roles, description)
//       VALUES
//         ('User', 1, FALSE, FALSE, FALSE, FALSE, 'Regular user'),
//         ('Moderator', 5, FALSE, TRUE, FALSE, FALSE, 'Can manage content like comments'),
//         ('Admin', 10, TRUE, TRUE, TRUE, TRUE, 'Full administrative privileges');
//     `;

//     await req.db.query(createTableQuery);
//     await req.db.query(seedRolesQuery);

//     res.json({ success: true, message: 'Roles table created and seeded.' });
//   } catch (err) {
//     console.error('Roles init error:', err);
//     res.status(500).json({ success: false, error: 'Failed to initialize roles table.' });
//   }
// });



// // admin-only: add role_id column to users table
// router.get('/alter-users-add-role', async (req, res) => {
//   try {
//     const alterQuery = `
//       ALTER TABLE users
//       ADD COLUMN role_id INT NOT NULL DEFAULT 1,
//       ADD CONSTRAINT fk_role_id FOREIGN KEY (role_id) REFERENCES roles(role_id);
//     `;
//     await req.db.query(alterQuery);
//     res.json({ success: true, message: 'role_id column added to users table.' });
//   } catch (err) {
//     console.error('Alter users error:', err);
//     res.status(500).json({ success: false, error: 'Failed to add role_id to users table.' });
//   }
// });


// ‼️‼️‼️‼️‼️‼️‼️‼️ this should be deleted after testing
router.get('/session', async (req, res) => {
  res.status(200).json(req.session)
  return
})
// ‼️‼️‼️‼️‼️‼️‼️‼️ this should be deleted after testing



module.exports = router;

// 获取当前用户资料
router.get('/profile', async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const [results] = await req.db.query(
      'SELECT username, email, avatar, description FROM users WHERE user_id = ?',
      [userId]
    );
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// 修改当前用户资料
router.post('/profile', upload.single('avatar'), async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  const { username, password, description } = req.body;
  let avatarPath = null;
  if (req.file) {
    avatarPath = req.file.filename;
  }

  try {
    const fields = [];
    const values = [];

    if (username) {
      fields.push('username = ?');
      values.push(username);
    }
    if (description !== undefined) {
      fields.push('description = ?');
      values.push(description);
    }
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      fields.push('password_hashed = ?');
      values.push(hash);
    }
    if (avatarPath) {
      fields.push('avatar = ?');
      values.push(avatarPath);
    }

    if (fields.length === 0) {
      return res.status(400).json({ message: 'No valid data to update.' });
    }

    const sql = `UPDATE users SET ${fields.join(', ')} WHERE user_id = ?`;
    values.push(userId);

    await req.db.query(sql, values);
    res.json({ message: 'Profile updated successfully.' });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



// 🔧 - trending
// fetch data for trending anime
router.get('/trending', async (req, res) => {
  const apiUrl = '/api/anime/trending'; // Used as cache key
  const now = new Date();
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    // ✅ Try cache
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    if (rows.length > 0) {
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      const diffMinutes = (now - createdAt) / (1000 * 60);

      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        console.log('✅ Trending served from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    // ✅ Fetch from AniList API
    const url = 'https://graphql.anilist.co';
    const trendingQuery = `
      query ($perPage: Int) {
        Page(perPage: $perPage) {
          media(type: ANIME, sort: TRENDING_DESC) {
            id
            title {
              romaji
              english
              native
            }
            coverImage {
              large
            }
            popularity
            siteUrl
          }
        }
      }
    `;
    const variables = { perPage: 5 };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: trendingQuery, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('❌ AniList API error:', data.errors);
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    // ✅ Cache the response
    await db.query(
      `INSERT INTO api_cache_simple (url, response_data, created_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
      [apiUrl, JSON.stringify(data.data.Page.media), now]
    );

    console.log('📡 Trending fetched from API and cached');
    res.status(200).json(data.data.Page.media);

  } catch (error) {
    console.error('❌ Error fetching trending anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch trending anime' });
  }
});





// 🔧 - popular this season
// fetch data for popular this season, 
// get current season
function getCurrentSeasonAndYear() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  let season = '';
  if ([12, 1, 2].includes(month)) {
    season = 'WINTER';
  } else if ([3, 4, 5].includes(month)) {
    season = 'SPRING';
  } else if ([6, 7, 8].includes(month)) {
    season = 'SUMMER';
  } else {
    season = 'FALL';
  }

  return { season, year };
}

const popularSeasonQuery = `
  query ($page: Int, $perPage: Int, $season: MediaSeason, $seasonYear: Int) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME,
        season: $season,
        seasonYear: $seasonYear,
        sort: POPULARITY_DESC
      ) {
        id
        title {
          romaji
          english
          native
        }
        coverImage {
          large
        }
        popularity
        siteUrl
      }
    }
  }
`;

router.get('/season_popular', async (req, res) => {
  const { season, year } = getCurrentSeasonAndYear();
  const apiUrl = `/api/anime/season_popular/${season}-${year}`;
  const now = new Date();
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    if (rows.length > 0) {
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      const diffMinutes = (now - createdAt) / (1000 * 60);

      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        console.log('✅ Popular this season served from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    // No cache or expired, fetch fresh data
    const variables = {
      page: 1,
      perPage: 5,
      season,
      seasonYear: year
    };

    const response = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: popularSeasonQuery, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('❌ AniList API error:', data.errors);
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    const popularAnime = data.data.Page.media;

    await db.query(
      `INSERT INTO api_cache_simple (url, response_data, created_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
      [apiUrl, JSON.stringify(popularAnime), now]
    );

    console.log('📡 Fetched season popular from API and cached');
    res.status(200).json(popularAnime);

  } catch (error) {
    console.error('❌ Error fetching popular season anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch popular season anime' });
  }
});




// 🔧 - upcoming season
function getNextSeasonAndYear() {
  const now = new Date();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();
  let nextSeason = '';

  if (month >= 12) {
    nextSeason = 'WINTER';
    year += 1;
  } else if (month >= 9) {
    nextSeason = 'WINTER';
    year += 1;
  } else if (month >= 6) {
    nextSeason = 'FALL';
  } else if (month >= 3) {
    nextSeason = 'SUMMER';
  } else {
    nextSeason = 'SPRING';
  }

  return { season: nextSeason, year };
}

const upcomingSeasonQuery = `
  query ($page: Int, $perPage: Int, $season: MediaSeason, $seasonYear: Int) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME,
        season: $season,
        seasonYear: $seasonYear,
        status: NOT_YET_RELEASED,
        sort: POPULARITY_DESC
      ) {
        id
        title {
          romaji
          english
          native
        }
        coverImage {
          large
        }
        popularity
        siteUrl
      }
    }
  }
`;

router.get('/upcoming-season', async (req, res) => {
  const { season, year } = getNextSeasonAndYear();
  const apiUrl = `/api/anime/upcoming/${season}-${year}`;
  const now = new Date();
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    if (rows.length > 0) {
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      const diffMinutes = (now - createdAt) / (1000 * 60);

      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        console.log('✅ Upcoming season served from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    // Fetch from API
    const variables = {
      page: 1,
      perPage: 5,
      season,
      seasonYear: year
    };

    const response = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: upcomingSeasonQuery, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('❌ AniList API error:', data.errors);
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    const upcomingAnime = data.data.Page.media;

    await db.query(
      `INSERT INTO api_cache_simple (url, response_data, created_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
      [apiUrl, JSON.stringify(upcomingAnime), now]
    );

    console.log('📡 Upcoming season fetched from API and cached');
    res.status(200).json(upcomingAnime);

  } catch (error) {
    console.error('❌ Error fetching upcoming season anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch upcoming season anime' });
  }
});




// 🔧 - all time popular
// fetch data for all time popular
const allTimePopularQuery = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME,
        sort: POPULARITY_DESC
      ) {
        id
        title {
          romaji
          english
          native
        }
        coverImage {
          large
        }
        popularity
        siteUrl
      }
    }
  }
`;

router.get('/popular-alltime', async (req, res) => {
  const apiUrl = `/api/anime/popular_alltime`;
  const now = new Date();
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    // Try cache first
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    if (rows.length > 0) {
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      const diffMinutes = (now - createdAt) / (1000 * 60);

      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        console.log('✅ All-time popular served from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    // Fetch from API
    const variables = {
      page: 1,
      perPage: 5
    };

    const response = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: allTimePopularQuery, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('❌ AniList API error:', data.errors);
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    const popularAnime = data.data.Page.media;

    await db.query(
      `INSERT INTO api_cache_simple (url, response_data, created_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
      [apiUrl, JSON.stringify(popularAnime), now]
    );

    console.log('📡 Fetched all-time popular from API and cached');
    res.status(200).json(popularAnime);

  } catch (error) {
    console.error('❌ Error fetching all-time popular anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch all-time popular anime' });
  }
});






// GraphQL Query for Top 10 by Score
const top100Query = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME,
        sort: SCORE_DESC
      ) {
        id
        title {
          romaji
          english
          native
        }
        coverImage {
          large
        }
        genres
        averageScore
        popularity
        format
        episodes
        startDate {
          year
          month
        }
        status
      }
    }
  }
`;

router.get('/top-100', async (req, res) => {
  const apiUrl = `/api/anime/top_100`;
  const now = new Date();
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    // 🔍 Try cache first
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    if (rows.length > 0) {
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      const diffMinutes = (now - createdAt) / (1000 * 60);

      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        console.log('✅ Top 100 served from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    // 🛰️ Fetch from API
    const variables = {
      page: 1,
      perPage: 10
    };

    const response = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query: top100Query, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error('❌ AniList API error:', data.errors);
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    const topAnime = data.data.Page.media;

    await db.query(
      `INSERT INTO api_cache_simple (url, response_data, created_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
      [apiUrl, JSON.stringify(topAnime), now]
    );

    console.log('📡 Fetched top 100 from API and cached');
    res.status(200).json(topAnime);

  } catch (error) {
    console.error('❌ Error fetching top 100 anime:', error.message);
    res.status(500).json({ error: 'Failed to fetch top 100 anime' });
  }
});


// only used for debug/dev
router.get('/anime/example', async (req, res) =>{
  const query = `query ($id: Int) {
  Media(id: $id, type: ANIME) {
    id
    title {
      romaji
      english
      native
    }
    coverImage {
      large
    }
    description
    episodes
    duration
    averageScore
    genres
    tags {
      name
      description
      rank
      category
      isMediaSpoiler
    }
    format
    startDate {
      year
      month
      day
    }
    endDate {
      year
      month
      day
    }
    status
    source
    popularity
    favourites
    hashtag
    season
    seasonYear
    bannerImage
    trailer {
      id
      site
      thumbnail
    }
    streamingEpisodes {
      title
      thumbnail
      url
      site
    }
    relations {
      edges {
        relationType
        node {
          id
          title {
            romaji
          }
          type
          format
          status
          coverImage {
            large
          }
        }
      }
    }
    characters(perPage: 10) {
      edges {
        role
        node {
          id
          name {
            full
            native
          }
          image {
            large
          }
        }
      }
    }
    staff(perPage: 10) {
      edges {
        role
        node {
          id
          name {
            full
            native
          }
          image {
            large
          }
        }
      }
    }
    recommendations(perPage: 10, sort: RATING_DESC) {
      nodes {
        id
        rating
        mediaRecommendation {
          id
          title {
            romaji
            english
            native
          }
          coverImage {
            large
          }
          format
        }
      }
    }
    studios(isMain: true) {
      nodes {
        id
        name
      }
    }
    airingSchedule(notYetAired: true, perPage: 1) {
      nodes {
        airingAt
        timeUntilAiring
        episode
      }
    }
  }
}`;

  const variables = {id: 176301};
  fetch('https://graphql.anilist.co', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    query,
    variables
  })
})
  .then(response => response.json())
  .then(data => {
    res.status(200).json(data);
    // console.log(data.data.Media);
  })
  .catch(error => {
    console.error(error);
  });
})


// router.get('/anime/id/:id', async (req, res) =>{
//   const query = `query ($id: Int) {
//   Media(id: $id, type: ANIME) {
//     id
//     title {
//       romaji
//       english
//       native
//     }
//     coverImage {
//       large
//     }
//     description
//     episodes
//     duration
//     averageScore
//     genres
//     tags {
//       name
//       description
//       rank
//       category
//       isMediaSpoiler
//     }
//     format
//     startDate {
//       year
//       month
//       day
//     }
//     endDate {
//       year
//       month
//       day
//     }
//     status
//     source
//     popularity
//     favourites
//     hashtag
//     season
//     seasonYear
//     bannerImage
//     trailer {
//       id
//       site
//       thumbnail
//     }
//     streamingEpisodes {
//       title
//       thumbnail
//       url
//       site
//     }
//     relations {
//       edges {
//         relationType
//         node {
//           id
//           title {
//             romaji
//           }
//           type
//           format
//           status
//           coverImage {
//             large
//           }
//         }
//       }
//     }
//     characters(perPage: 10) {
//       edges {
//         role
//         node {
//           id
//           name {
//             full
//             native
//           }
//           image {
//             large
//           }
//         }
//         voiceActors(language: JAPANESE) {
//           id
//           name {
//             full
//           }
//           language
//           image {
//             large
//           }
//         }
//       }
//     }
//     staff(perPage: 10) {
//       edges {
//         role
//         node {
//           id
//           name {
//             full
//             native
//           }
//           image {
//             large
//           }
//         }
//       }
//     }
//     recommendations(perPage: 10, sort: RATING_DESC) {
//       nodes {
//         id
//         rating
//         mediaRecommendation {
//           id
//           title {
//             romaji
//             english
//             native
//           }
//           coverImage {
//             large
//           }
//           format
//         }
//       }
//     }
//     studios(isMain: true) {
//       nodes {
//         id
//         name
//       }
//     }
//     airingSchedule(notYetAired: true, perPage: 1) {
//       nodes {
//         airingAt
//         timeUntilAiring
//         episode
//       }
//     }
//   }
// }`;
//   const anime_id = req.params.id
//   const variables = {id: anime_id};
//   fetch('https://graphql.anilist.co', {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
//   body: JSON.stringify({
//     query,
//     variables
//   })
// })
//   .then(response => response.json())
//   .then(data => {
//     res.status(200).json(data);
//     // console.log(data.data.Media);
//   })
//   .catch(error => {
//     console.error(error);
//   });
// })


// 

// cached version
router.get('/anime/id/:id', async (req, res) => {
  const anime_id = req.params.id;
  const apiUrl = `/api/anime/id/${anime_id}`;
  const CACHE_EXPIRATION_MINUTES = 5;

  try {
    // Check cache
    const [rows] = await db.query(
      `SELECT response_data, created_at FROM api_cache_simple WHERE url = ? LIMIT 1`,
      [apiUrl]
    );

    // const now = new Date();
    let shouldFetchFromApi = true;
    const now = new Date();
    if (rows.length > 0) {
      console.log('🔍 Cache hit');
      const cache = rows[0];
      const createdAt = new Date(cache.created_at);
      console.log('now:', now);
      console.log('created_at:', createdAt);
      const diffMinutes = (now - createdAt) / (1000 * 60); // milliseconds to minutes
      // console.log('now, checking cache if it is valid');
      // console.log("cached data:", cache.response_data);
      console.log("diffMinutes:", diffMinutes);
      if (cache.response_data && diffMinutes < CACHE_EXPIRATION_MINUTES) {
        // Cache valid
        shouldFetchFromApi = false;
        console.log('✅ Serving from cache');
        return res.status(200).json(JSON.parse(cache.response_data));
      }
    }

    if (shouldFetchFromApi) {
      // Prepare GraphQL query
      const query = `query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title { romaji english native }
          coverImage { large }
          description
          episodes
          duration
          averageScore
          genres
          tags { name description rank category isMediaSpoiler }
          format
          startDate { year month day }
          endDate { year month day }
          status
          source
          popularity
          favourites
          hashtag
          season
          seasonYear
          bannerImage
          trailer { id site thumbnail }
          streamingEpisodes { title thumbnail url site }
          relations {
            edges {
              relationType
              node { id title { romaji } type format status coverImage { large } }
            }
          }
          characters(perPage: 10) {
            edges {
              role
              node { id name { full native } image { large } }
              voiceActors(language: JAPANESE) { id name { full } language image { large } }
            }
          }
          staff(perPage: 10) {
            edges {
              role
              node { id name { full native } image { large } }
            }
          }
          recommendations(perPage: 10, sort: RATING_DESC) {
            nodes {
              id rating
              mediaRecommendation {
                id title { romaji english native }
                coverImage { large }
                format
              }
            }
          }
          studios(isMain: true) {
            nodes { id name }
          }
          airingSchedule(notYetAired: true, perPage: 1) {
            nodes { airingAt timeUntilAiring episode }
          }
        }
      }`;

      const variables = { id: anime_id };

      const response = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ query, variables }),
      });

      const data = await response.json();

      // Save to DB (insert or update)
      await db.query(
        `INSERT INTO api_cache_simple (url, response_data, created_at) VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE response_data = VALUES(response_data), created_at = VALUES(created_at)`,
        [apiUrl, JSON.stringify(data), now]  // ⬅️ Pass JS Date object here
      );

      console.log('📡 Fetched from API and cached');
      return res.status(200).json(data);
    }

  } catch (error) {
    console.error('❌ Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Search anime with filters (working version)
router.post('/search', async (req, res) => {
  const ANILIST_API = 'https://graphql.anilist.co';
  const { keyword, genres, year, season, format } = req.body;

  const query = `
    query ($search: String, $genres: [String], $season: MediaSeason, $seasonYear: Int, $format: MediaFormat) {
      Page(perPage: 20) {
        media(
          search: $search,
          type: ANIME,
          genre_in: $genres,
          season: $season,
          seasonYear: $seasonYear,
          format: $format
        ) {
          id
          title {
            romaji
            english
            native
          }
          coverImage {
            large
          }
          format
          status
          season
          seasonYear
          genres
        }
      }
    }
  `;

  const variables = {
    ...(keyword?.trim() && { search: keyword.trim() }),
    ...(Array.isArray(genres) && genres.length > 0 && { genres }),
    ...(season?.trim() && { season: season.trim().toUpperCase() }),
    ...(year && !isNaN(parseInt(year)) && { seasonYear: parseInt(year) }),
    ...(format?.trim() && { format: format.trim().toUpperCase() })
  };

  try {
    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ query, variables }),
    });

    const data = await response.json();

    if (data.errors) {
      return res.status(500).json({ error: 'AniList API Error', details: data.errors });
    }

    return res.json(data.data.Page.media);
  } catch (error) {
    console.error('AniList Search Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});




