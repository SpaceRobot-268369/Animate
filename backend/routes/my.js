// backend/routes/profile.js
const express = require('express');
const router = express.Router();

// 获取当前用户资料（email、avatar、description）
router.get('/', async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  try {
    const [rows] = await req.db.query(
      'SELECT email, avatar, description FROM users WHERE user_id = ?',
      [userId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



module.exports = router;