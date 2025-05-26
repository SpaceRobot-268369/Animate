// Description: Admin routes for managing users and posts
// !!!!! admin autenthication check has been defined in api.js, on post - '/auth/login' !!!!!!!
// there will handle the admin status check, in this file we will only handle the admin behavior routes
// Note: All admin operations must leave a log entry in the database, so that we can track who did what and when.

const express = require('express');
const router = express.Router();
const { db } = require('./db'); // Adjust the path as necessary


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
            SELECT users.user_id, users.username, users.email, users.is_active, users.suspended_at, users.avatar, users.anime_preference, users.password, users.description, roles.role_name
            FROM users
            LEFT JOIN roles ON users.role_id = roles.role_id
        `);
        res.json(users);
    } catch (err) {
        console.error('Failed to fetch users:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});



// Suspend user
router.post('/users/:id/suspend', async (req, res) => {
    try {
        const userId = req.params.id;
        await db.query(`
            UPDATE users
            SET is_active = FALSE, suspended_at = NOW(), suspension_reason = 'Suspended by admin'
            WHERE user_id = ?
        `, [userId]);
        res.json({ success: true });
    } catch (err) {
        console.error('Failed to suspend user:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Unsuspend user
router.post('/users/:id/unsuspend', async (req, res) => {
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






module.exports = router;