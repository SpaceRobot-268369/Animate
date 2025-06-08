// backend/db.js
require('dotenv').config();
const mysql = require('mysql2/promise');

// another account for the database, not used in the production version
// const db = mysql.createPool({
//   host: '127.0.0.1',
//   user: 'webuser',
//   port: 3307,
//   password: 'asdlgb61AD23@a',
//   database: 'myappdb'
// });

// const custom_port = 3307
const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'myuser',
  port: process.env.DB_PORT || 3307,
  password: process.env.DB_PASSWORD || 'SJNQOIasdfng12390&^123',
  database: process.env.DB_NAME || 'myappdb',
  //timezone: '+09:00' // offset the timezone for recorded sign-up time

};

const db = mysql.createPool(dbConfig);


// Middleware: Check if user can access the admin panel
async function checkAdminAccess(req, res, next) {
  try {
    const userId = req.user?.user_id;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized: No user session found.' });
    }
    // Retrieve the role_id for the user
    const [userRows] = await db.query('SELECT role_id FROM users WHERE user_id = ?', [userId]);
    if (userRows.length === 0) {
      return res.status(403).json({ error: 'Access denied: User not found or role_id is not yet set.' });
    }
    const roleId = userRows[0].role_id;

    // Check permission from the roles table
    const [roleRows] = await db.query('SELECT can_access_admin_panel FROM roles WHERE role_id = ?', [roleId]);
    if (roleRows.length === 0 || !roleRows[0].can_access_admin_panel) {
      return res.status(403).json({ error: 'Access denied: You do not have admin privileges.' });
    }

    next();
  } catch (err) {
    console.error('Admin access check failed:', err);
    res.status(500).json({ error: 'Server error while checking admin access.' });
  }
}




module.exports = {db, dbConfig, checkAdminAccess};

