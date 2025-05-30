// const e = require('express');
var express = require('express');
var router = express.Router();
const bcrypt = require('bcryptjs');
// const bcrypt = require('bcrypt');  Handong Version


// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { error } = require('console');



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
    // hash password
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
  // console.log(req.body)

  // empty request check
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [results] = await req.db.query(
      'SELECT user_id, is_active, suspension_reason, role_id, username, password_hashed, avatar FROM users WHERE email = ?', [email]);


    if (results.length === 1) {
      const user = results[0];

      // suspend status check
      if (user.is_active === 0){
        var suspension_reason = user.suspension_reason
        if (!suspension_reason) {
          suspension_reason = "suspended by admin"
        }
        res.status(403).json({error: `your account has been suspend, due to ${suspension_reason}`})
        return
      }

      // admin status check, set admin/user status later on in session
      var role_id = user.role_id;
      var admin_status = false
      if (role_id === 3 || role_id === 2 || role_id === 7) {
        admin_status = true; // if role_id is 2/3/7, set admin to true
      }

      // user email and password check
      const isMatch = await bcrypt.compare(password, user.password_hashed);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }
      req.session.user = {
        user_id: user.user_id,
        username: user.username,
        avatar: user.avatar,
        admin: admin_status,
        role_id: user.role_id,
      };
      res.json({ success: true, user: req.session.user });

    } else {
      res.status(401).json({ error: 'Invalid email or password.' });
    }
  } catch (err) {
    console.error('Login DB check error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }

  console.log("================= end ===================")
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
// router.get('/session', async (req, res) => {
//   res.status(200).json(req.session)
//   return
// })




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
      fields.push('password = ?');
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