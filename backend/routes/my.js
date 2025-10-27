// backend/routes/profile.js
const express = require('express');
const router = express.Router();
// const { db } = require('./db');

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
      `SELECT f.anime_id, a.anime_title, a.anime_image_url
       FROM favorites f
       JOIN anime_metadata a ON f.anime_id = a.anime_id
       WHERE f.user_id = ?`,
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
      'INSERT IGNORE INTO anime_metadata (anime_id, anime_title, anime_image_url) VALUES (?, ?, ?)',
      [anime_id, anime_title, anime_image_url]
    );
    await req.db.query(
      'INSERT IGNORE INTO favorites (user_id, anime_id) VALUES (?, ?)',
      [userId, anime_id]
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



router.get('/export', async (req, res) => {
  const userId = req.session?.user?.user_id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  try {
    // 1. 查用户信息
    const [[user]] = await req.db.query(
      'SELECT user_id, username, email, avatar, description, role_id, is_active, signup_time FROM users WHERE user_id = ?',
      [userId]
    );

    // 2. 查用户评论
    const [comments] = await req.db.query(
      'SELECT id AS comment_id, anime_id, content, is_suspended, created_at FROM comments WHERE user_id = ?',
      [userId]
    );

    // 3. 查用户收藏（示例：favorites 表）
    const [favorites] = await req.db.query(
      `SELECT f.anime_id, a.anime_title, a.anime_image_url, f.created_at AS favorited_at
       FROM favorites f
       JOIN anime_metadata a ON f.anime_id = a.anime_id
       WHERE f.user_id = ?`,
      [userId]
    );

    // 4. 组织数据
    const exportData = {
      user,
      comments,
      favorites
    };

    const filename = `userdata_${user.username}_${Date.now()}.json`;

    // 5. 发送下载头
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(JSON.stringify(exportData, null, 2));
  } catch (err) {
    console.error('Export user data error:', err);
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
    // 插入收藏
    await req.db.query(
      'INSERT IGNORE INTO anime_metadata (anime_id, anime_title, anime_image_url) VALUES (?, ?, ?)',
      [anime_id, anime_title, anime_image_url]
    );
    await req.db.query(
      'INSERT IGNORE INTO favorites (user_id, anime_id) VALUES (?, ?)',
      [userId, anime_id]
    );

    // 统计当前收藏总数
    const [countRows] = await req.db.query(
      'SELECT COUNT(*) AS cnt FROM favorites WHERE user_id = ?',
      [userId]
    );
    const total = countRows[0].cnt;

    // 根据阈值给出奖励
    let reward = null;
    if (total === 5) {
      reward = "Congratulations! You've collected 5 anime and earned the 'Bronze Collector' badge!";
    } else if (total === 10) {
      reward = "Great! You've collected 10 anime and earned the 'Silver Collector' badge!";
    } else if (total === 20) {
      reward = "Legendary! You've collected 20 anime and earned the 'Gold Collector' badge!";
    }

    // 返回消息与奖励（如果有）
    return res.json({
      message: 'Favorite added successfully',
      reward,      // 只有达到阈值时才会有非 null 的 reward
      totalCount: total
    });
  } catch (err) {
    console.error('Add favorite error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;