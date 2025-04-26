const db = require('../db');

exports.getUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users');
    res.json(rows); // ✅ 这行不能少！
  } catch (err) {
    res.status(500).json({ msg: 'Database error', error: err });
  }
};
