// Description: Admin routes for managing users and posts
// !!!!! admin autenthication check has been defined in api.js, on post - '/auth/login' !!!!!!!
// there will handle the admin status check, in this file we will only handle the admin behavior routes
// Note: All admin operations must leave a log entry in the database, so that we can track who did what and when.

const express = require('express');
const router = express.Router();
const { db } = require('./db'); // Adjust the path as necessary
const bcrypt = require('bcryptjs');

// Middleware to check if the user is an admin
router.use(function(req, res, next) {
    console.log('Admin request received');
    if (!req.session.user || !req.session.user.admin) {
        return res.status(403).json({ error: 'Access denied: You do not have admin privileges.' });
    }
    else {
        console.log("Admin access granted");
        next();
    }
})


// router.get('/', async (req, res) => {
//     res.json({ message: 'Welcome to the admin panel!' });
// })


router.get('/auth', async (req, res) => {
    res.json({
        status: true,
        message: 'Admin authentication successful',
        user: req.session.user
    });
})




// Get all users
router.get('/users', async (req, res) => {
    try {
        const [users] = await db.query(`
            SELECT users.user_id, users.username, users.email, users.is_active, users.suspended_at, users.signup_time, users.suspension_reason, users.avatar, users.password_hashed, users.description, users.role_id, roles.role_name
            FROM users
            LEFT JOIN roles ON users.role_id = roles.role_id
        `);
        res.json(users);
    } catch (err) {
        console.error('Failed to fetch users:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});



router.get('/user-operations', async (req, res) => {

  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;

  try {
    const [rows] = await req.db.query(
      `SELECT r.id,
              r.user_id,
              u.username,
              u.avatar,
              d.name AS operation_name,
              r.status,
              r.created_at
         FROM user_operation_records r
         JOIN user_operation_definitions d ON r.operation_type = d.code
         JOIN users u ON r.user_id = u.user_id
        ORDER BY r.created_at DESC
        LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    res.json({ data: rows });
  } catch (err) {
    console.error('Fetch user operations error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



// Suspend user
router.post('/users/suspend/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        await db.query(`
            UPDATE users
            SET is_active = FALSE, suspended_at = NOW(), suspension_reason = ?
            WHERE user_id = ?
        `, ["Suspended by admin", userId]);
        res.json({ success: true });
    } catch (err) {
        console.error('Failed to suspend user:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Unsuspend user
router.post('/users/unsuspend/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        await db.query(`
            UPDATE users
            SET is_active = TRUE, suspended_at = NULL, suspension_reason = NULL
            WHERE user_id = ?
        `, [userId]);
        res.json({ success: true });
    } catch (err) {
        console.error('Failed to unsuspend user:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Soft delete user
router.delete('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        await db.query(`
            UPDATE users
            SET is_active = FALSE, suspended_at = NOW(), suspension_reason = 'Deleted by admin'
            WHERE user_id = ?
        `, [userId]);
        res.json({ success: true });
    } catch (err) {
        console.error('Failed to delete user:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});


// POST: Search for users by username or email (case-insensitive, partial match)
router.post('/users/search', async (req, res) => {
    const { keyword } = req.body;

    if (!keyword || keyword.trim() === '') {
    return res.status(400).json({ error: 'Search keyword is required' });
    }

    const likeKeyword = `%${keyword.toLowerCase()}%`;

    try {
    const [rows] = await db.query(`
        SELECT
        users.user_id,
        users.username,
        users.email,
        users.password_hashed,
        users.is_active,
        users.signup_time,
        users.avatar,
        users.role_id,
        users.description,
        users.password_hashed,
        roles.role_name,
        users.suspended_at,
        users.suspension_reason
        FROM users
        LEFT JOIN roles ON users.role_id = roles.role_id
        WHERE LOWER(users.username) LIKE ? OR LOWER(users.email) LIKE ?
    `, [likeKeyword, likeKeyword]);

    if (rows.length === 0) {
        return res.json(null);
    }

    res.json(rows);
    } catch (err) {
    console.error('Search failed:', err);
    res.status(500).json({ error: 'Internal server error' });
    }
});



// post: change user role
// Prevent users from modifying their own role or escalating beyond their level
router.post('/users/change_role', async (req, res) => {
    const target_userId = req.body.target_user_id;
    const newRoleId = req.body.role_id;
    
    console.log("Change user role request received:", target_userId, newRoleId);

    if (!target_userId || !newRoleId) {
        return res.status(400).json({ error: 'User ID and new role ID are required.' });
    }

    // Check if the user is trying to change their own role
    if (req.session.user.user_id === target_userId) {
        return res.status(403).json({ error: 'You cannot change your own role.' });
    }

    // Check if the new role is valid
    const [roleCheck] = await db.query('SELECT * FROM roles WHERE role_id = ?', [newRoleId]);
    if (roleCheck.length === 0) {
        return res.status(400).json({ error: 'Invalid role ID.' });
    }

    // check if the admin has permission to change the role
    const adminRoleId = req.session.user.role_id;
    const [adminRoleLevel] = await db.query(`select level from roles where role_id = ?`, [adminRoleId]);
    const [newRoleLevel] = await db.query(`select level from roles where role_id = ?`, [newRoleId]);
    const [targetUserRoleLevel] = await db.query(`SELECT r.level FROM users u JOIN roles r ON u.role_id = r.role_id WHERE u.user_id = ?`, [target_userId]);

    var admin_role_level = Number(adminRoleLevel[0].level);
    const new_role_level = Number(newRoleLevel[0].level);
    const target_user_role_level = Number(targetUserRoleLevel[0].role_id);

    console.log(adminRoleId)
    if (adminRoleId == 7){
        admin_role_level = 100
    }
    if (admin_role_level <= new_role_level || admin_role_level <= target_user_role_level) {
        return res.status(403).json({ error: 'You do not have permission to change this user\'s role.' });
    }


    try {
        await db.query('UPDATE users SET role_id = ? WHERE user_id = ?', [newRoleId, target_userId]);
        console.log(`User role changed: user_id=${target_userId}, new_role_id=${newRoleId}`);
        res.json({ success: true });
    } catch (err) {
        console.error('Failed to change user role:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
})

// reset users description
router.post('/users/description_reset', async (req, res) => {
    const target_user_id = req.body.target_user_id
    var reset_reason = req.body.reset_reason
    console.log("target_user_id:", target_user_id)
    const [targetUserRoleLevel] = await db.query(`SELECT r.level FROM users u JOIN roles r ON u.role_id = r.role_id WHERE u.user_id = ?`, [target_user_id]);
    const target_user_role_level = Number(targetUserRoleLevel[0].level);

    const adminRoleId = req.session.user.role_id;
    const [adminRoleLevel] = await db.query(`select level from roles where role_id = ?`, [adminRoleId]);
    const admin_role_level = Number(adminRoleLevel[0].level);

    console.log("target_user_role_level", target_user_role_level)
    console.log("admin_role_level", admin_role_level)
    if (admin_role_level > target_user_role_level){
        if (!reset_reason){
            reset_reason = 'Your description has been reset by admin'
        }
        const [result] = await db.query(`UPDATE users SET description = ? WHERE user_id = ?`, [reset_reason, target_user_id])
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found.' });
        }
        console.log(`Description reset for user_id=${target_user_id}`);
        res.json({ success: true });
    } else {
        return res.status(403).json({ error: 'You do not have permission to change this user\'s role.' });
    }
})


// reset username
function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

router.post('/users/username_reset', async (req, res) => {
    const target_user_id = req.body.target_user_id
    const new_username = generateRandomString(16)
    console.log("target_user_id:", target_user_id)
    const [targetUserRoleLevel] = await db.query(`SELECT r.level FROM users u JOIN roles r ON u.role_id = r.role_id WHERE u.user_id = ?`, [target_user_id]);
    const target_user_role_level = Number(targetUserRoleLevel[0].level);

    const adminRoleId = req.session.user.role_id;
    const [adminRoleLevel] = await db.query(`select level from roles where role_id = ?`, [adminRoleId]);
    const admin_role_level = Number(adminRoleLevel[0].level);

    // console.log("target_user_role_level", target_user_role_level)
    // console.log("admin_role_level", admin_role_level)
    if (admin_role_level > target_user_role_level){
        const [result] = await db.query(`UPDATE users SET username = ? WHERE user_id = ?`, [new_username, target_user_id])
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found.' });
        }
        console.log(`Username reset for user_id=${target_user_id}`);
        res.json({ success: true });
    } else {
        return res.status(403).json({ error: 'You do not have permission to change this user\'s role.' });
    }
})


function isValidEmail(email) {
  // Simple regex for basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

router.post('/add_new_user', async (req, res) => {
    // check the email 
    const new_user_email = req.body.new_user_email
    if (!new_user_email) {
        res.status(404).json({error: "New user email cannot be empty!"})
        return
    }

    // check the if email is valid
    const validation = isValidEmail(new_user_email)
    if (!validation) {
        res.status(404).json({error: "This is not a valid email address"})
        console.log("This is not a valid email address")
        return
    }

    // check if the email is already existed in the database
    console.log("Now, check if the email is already existed in the database")
    try{
        const [result] = await db.query(`SELECT user_id, email FROM users WHERE email = ?`, [new_user_email])
        if (result.length !== 0) {
            res.status(403).json({error: `${new_user_email} has already been registered`})
            return
        }
    }catch (err) {
        console.log("Database error", err)
        res.status(403).json({error: `Database error occured`})
        return
    }

    var default_password = 'test123';
    var default_avatar = 'default_avatar.png';
    var default_username = generateRandomString(16);
    const hashedPassword = await bcrypt.hash(default_password, 10);

    // Authenticated, now try to add a new user
    console.log("Authenticated, now try to add a new user")
    try{
        
        const [add_result] = await db.query(`INSERT INTO users (username, email, password_hashed, avatar) VALUES (?, ?, ?, ?)`, [default_username, new_user_email, hashedPassword, default_avatar])
        console.log("New user added to the database:", add_result)
        const [check_result] = await db.query(`SELECT user_id, email, role_id from users where email = ?`, [new_user_email])
        if (check_result.length !== 0) {
            res.json(check_result)
            console.log('Successfully add a new user')
            return
        }
    }catch(err){
        console.log("Database error", err)
        res.status(403).json({error: `Database error occured`})
        return
    }
})




module.exports = router;