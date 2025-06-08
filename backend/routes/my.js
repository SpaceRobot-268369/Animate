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
    // 获取用户收藏动漫
    const [favorites] = await req.db.query(
      'SELECT anime_id, anime_title, anime_image_url FROM favorites WHERE user_id = ?',
      [userId]
    );
    rows[0].favorites = favorites;
    res.json(rows[0]);
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// 添加用户收藏动漫
router.post('/favorites', async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const { anime_id, anime_title, anime_image_url } = req.body;
  if (!anime_id || !anime_title || !anime_image_url) {
    return res.status(400).json({ message: 'Missing anime data' });
  }

  try {
    await req.db.query(
      'INSERT IGNORE INTO favorites (user_id, anime_id, anime_title, anime_image_url) VALUES (?, ?, ?, ?)',
      [userId, anime_id, anime_title, anime_image_url]
    );
    res.json({ message: 'Favorite added successfully' });
  } catch (err) {
    console.error('Add favorite error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/favorites/:anime_id', async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  const { anime_id } = req.params;
  try {
    await req.db.query(
      'DELETE FROM favorites WHERE user_id = ? AND anime_id = ?',
      [userId, anime_id]
    );
    res.json({ message: 'Favorite removed' });
  } catch (err) {
    console.error('Remove favorite error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;