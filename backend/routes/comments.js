// 文件路径：/routes/comments.js

const express = require('express');
const router = express.Router();

/**
 * GET /api/comments
 * 功能：根据 animeId 分页获取该番剧下的评论列表
 * 请求示例：GET /api/comments?animeId=156092&page=1&pageSize=10
 * 
 * Query 参数：
 *   - animeId (Number)   必填，番剧 ID
 *   - page    (Number)   可选，页码，默认为 1
 *   - pageSize(Number)   可选，每页条数，默认为 10
 * 
 * 返回 JSON 示例：
 * {
 *   success: true,
 *   data: {
 *     total: 32,           // 评论总条数
 *     page: 1,
 *     pageSize: 10,
 *     comments: [
 *       {
 *         id: 105,
 *         anime_id: 156092,
 *         user_id: 58,
 *         username: "sutmoeevo",
 *         avatar: "/uploads/avatars/google_123456.jpg",
 *         content: "这部番画风太赞了！",
 *         created_at: "2025-06-01 20:45:12"
 *       },
 *       ...
 *     ]
 *   }
 * }
 */
router.get('/', async (req, res) => {
  try {
    // 1. 解析并校验查询参数
    const animeId = parseInt(req.query.animeId, 10);
    let page     = parseInt(req.query.page, 10)     || 1;
    let pageSize = parseInt(req.query.pageSize, 10) || 10;

    if (isNaN(animeId)) {
      return res
        .status(400)
        .json({ success: false, message: '缺少或无效的 animeId 参数' });
    }
    if (page < 1) page = 1;
    if (pageSize < 1) pageSize = 10;

    // 2. 先查询该 animeId 下的评论总数
    const [countRows] = await req.db.query(
      `SELECT COUNT(*) AS total
         FROM Comments
         WHERE anime_id = ?`,
      [animeId]
    );
    const total = countRows[0]?.total || 0;

    // 3. 计算分页偏移量
    const offset = (page - 1) * pageSize;

    // 4. 分页查询评论，并关联 users 表拿到 username、avatar
    const [rows] = await req.db.query(
      `SELECT
         c.id,
         c.anime_id,
         c.user_id,
         u.username,
         u.avatar,
         c.content,
         DATE_FORMAT(c.created_at, '%Y-%m-%d %H:%i:%s') AS created_at
       FROM Comments AS c
       LEFT JOIN users AS u ON c.user_id = u.user_id
       WHERE c.anime_id = ?
       ORDER BY c.created_at DESC
       LIMIT ?, ?`,
      [animeId, offset, pageSize]
    );

    return res.json({
      success: true,
      data: {
        total,
        page,
        pageSize,
        comments: rows
      }
    });
  } catch (err) {
    console.error('GET /api/comments error:', err);
    return res
      .status(500)
      .json({ success: false, message: '服务器内部错误，获取评论失败' });
  }
});


/**
 * POST /api/comments
 * 功能：当前登录用户针对某部番剧发布新评论
 * 请求示例：POST /api/comments
 * JSON Body：
 *   {
 *     "animeId": 156092,
 *     "content": "这部番真心好看！"
 *   }
 * 
 * 要求：用户必须登录。我们假设登录后，session 中会有 req.session.user，且 user.user_id＝用户 ID
 * 
 * 返回 JSON 示例（成功时，201 Created）：
 * {
 *   success: true,
 *   data: {
 *     id: 120,
 *     anime_id: 156092,
 *     user_id: 58,
 *     username: "sutmoeevo",
 *     avatar: "/uploads/avatars/google_123456.jpg",
 *     content: "这部番真心好看！",
 *     created_at: "2025-06-01 21:10:33"
 *   }
 * }
 */
router.post('/', async (req, res) => {
  try {
    // 1. 校验登录态（假设登录后会在 req.session.user 保存 user_id、username、avatar 等信息）
    const user = req.session?.user;
    if (!user || !user.user_id) {
      return res
        .status(401)
        .json({ success: false, message: '请先登录后再发表评论' });
    }
    const userId = user.user_id;

    // 2. 解析请求体中的 animeId、content
    const animeId = parseInt(req.body.animeId, 10);
    const content = (req.body.content || '').trim();
    if (isNaN(animeId) || !content) {
      return res
        .status(400)
        .json({ success: false, message: 'animeId 或 content 无效' });
    }

    // 3. 往 Comments 表中插入新评论
    const [insertResult] = await req.db.query(
      `INSERT INTO Comments (anime_id, user_id, content)
       VALUES (?, ?, ?)`,
      [animeId, userId, content]
    );
    const newCommentId = insertResult.insertId;

    // 4. 插入成功后，再次查询刚插入的那条评论，把 username、avatar 一并返回
    const [newRows] = await req.db.query(
      `SELECT
         c.id,
         c.anime_id,
         c.user_id,
         u.username,
         u.avatar,
         c.content,
         DATE_FORMAT(c.created_at, '%Y-%m-%d %H:%i:%s') AS created_at
       FROM Comments AS c
       LEFT JOIN users AS u ON c.user_id = u.user_id
       WHERE c.id = ?`,
      [newCommentId]
    );
    if (!newRows || newRows.length === 0) {
      return res
        .status(500)
        .json({ success: false, message: '发表评论后查询失败' });
    }
    const newComment = newRows[0];

    return res.status(201).json({
      success: true,
      data: newComment
    });
  } catch (err) {
    console.error('POST /api/comments error:', err);
    return res
      .status(500)
      .json({ success: false, message: '服务器内部错误，发表评论失败' });
  }
});


/**
 * DELETE /api/comments/:id
 * 功能：删除某条评论。只有评论的发布者本人或拥有管理员权限的用户可以删除。
 * 请求示例：DELETE /api/comments/120
 * 
 * 路径参数：
 *   - id (Number) 要删除的评论主键 ID
 * 
 * 返回示例：
 * { success: true, message: '删除成功' }
 */
router.delete('/:id', async (req, res) => {
  try {
    // 1. 校验登录态
    const user = req.session?.user;
    if (!user || !user.user_id) {
      return res
        .status(401)
        .json({ success: false, message: '请先登录后再删除评论' });
    }
    const userId = user.user_id;

    // 2. 解析评论 ID
    const commentId = parseInt(req.params.id, 10);
    if (isNaN(commentId)) {
      return res
        .status(400)
        .json({ success: false, message: '无效的评论 ID' });
    }

    // 3. 查询这条评论的发布者 user_id
    const [rows] = await req.db.query(
      `SELECT user_id FROM Comments WHERE id = ?`,
      [commentId]
    );
    if (!rows || rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: '该评论不存在或已被删除' });
    }
    const ownerId = rows[0].user_id;

    // 4. 判断当前用户是否有权限删除（本人或管理员）
    //    假设你在 session.user 里还有一个 isAdmin 字段来标识是否为管理员
    if (ownerId !== userId && !user.isAdmin) {
      return res
        .status(403)
        .json({ success: false, message: '无权限删除这条评论' });
    }

    // 5. 删除评论
    await req.db.query(
      `DELETE FROM Comments WHERE id = ?`,
      [commentId]
    );

    return res.json({ success: true, message: '删除成功' });
  } catch (err) {
    console.error('DELETE /api/comments/:id error:', err);
    return res
      .status(500)
      .json({ success: false, message: '服务器内部错误，删除评论失败' });
  }
});

module.exports = router;