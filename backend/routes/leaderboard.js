var express = require('express');
var router = express.Router();

router.get('/top-commenters', async (req, res) => {
  try {
    const [rows] = await req.db.query(`
      SELECT u.user_id, u.username, u.avatar, COUNT(c.id) AS comment_count
      FROM users u
      JOIN comments c ON u.user_id = c.user_id
      GROUP BY u.user_id
      ORDER BY comment_count DESC
      LIMIT 3
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching top commenters:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


router.get('/top-favoriters', async (req, res) => {
  try {
    const [rows] = await req.db.query(`
      SELECT u.user_id, u.username, u.avatar, COUNT(f.anime_id) AS favorite_count
      FROM users u
      JOIN favorites f ON u.user_id = f.user_id
      GROUP BY u.user_id
      ORDER BY favorite_count DESC
      LIMIT 3
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching top favoriters:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;