const express = require('express');
const router = express.Router();

// 获取评论列表
router.get('/:anime_id', async (req, res) => {
  const anime_id = parseInt(req.params.anime_id, 10);
  if (isNaN(anime_id)) {
    return res.status(400).json({ message: 'Invalid anime_id' });
  }
  try {
    const [results] = await req.db.query(
      'SELECT c.id, c.content, c.reply_id, c.created_at AS createdAt, u.username, c.is_suspended AS isSuspended FROM comments c JOIN users u ON c.user_id = u.user_id WHERE c.anime_id = ? ORDER BY c.created_at DESC',
      [anime_id]
    );
    res.json(results);
  } catch (err) {
    console.error('Get comments error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// 添加评论
router.post('/', async (req, res) => {
  console.log('DEBUG POST /api/comments body:', req.body);
  const userId = req.session?.user?.user_id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  const { anime_id, content, reply_id } = req.body;
  const parentId = reply_id || null;
  if (!anime_id || !content) {
    return res.status(400).json({ message: 'anime_id and content are required' });
  }

  try {
    // 1. Insert the comment
    const [result] = await req.db.query(
      'INSERT INTO comments (anime_id, user_id, content, reply_id) VALUES (?, ?, ?, ?)',
      [anime_id, userId, content, parentId]
    );
    const insertId = result.insertId;

    // 2. Fetch the comment to return
    const [rows] = await req.db.query(
      `SELECT c.id, c.content, c.reply_id, c.created_at AS createdAt, 
              u.username, c.is_suspended AS isSuspended
         FROM comments c 
         JOIN users u ON c.user_id = u.user_id 
        WHERE c.id = ?`,
      [insertId]
    );

    // ✅ 3. Record user operation
    await req.db.query(
      'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
      [userId, 3, 1] // 3 = COMMENT_ADD, status = 1 (success)
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Add comment error:', err);

    // ❌ Also record a failed operation
    if (userId) {
      try {
        await req.db.query(
          'INSERT INTO user_operation_records (user_id, operation_type, status) VALUES (?, ?, ?)',
          [userId, 3, 0] // 3 = COMMENT_ADD, status = 0 (failure)
        );
      } catch (logErr) {
        console.error('Failed to log operation:', logErr);
      }
    }

    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/suspend/:id', async (req, res) => {
  const user = req.session.user;
  if (!user || !user.admin) {
    return res.status(403).json({ message: 'Forbidden: admin only' });
  }
  const commentId = parseInt(req.params.id, 10);
  if (isNaN(commentId)) {
    return res.status(400).json({ message: 'Invalid comment id' });
  }
  try {
    await req.db.query(
      'UPDATE comments SET is_suspended = 1 WHERE id = ?',
      [commentId]
    );
    res.json({ message: 'Comment suspended successfully' });
  } catch (err) {
    console.error('Suspend comment error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;