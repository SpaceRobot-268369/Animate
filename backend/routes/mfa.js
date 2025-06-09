const express   = require('express');
const router    = express.Router();
const speakeasy = require('speakeasy');
const QRCode    = require('qrcode');

// 1) 获取当前用户的 MFA 状态
router.get('/status', async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) return res.status(401).json({ error: 'Not authenticated' });
    const [rows] = await req.db.query(
      'SELECT mfa_enabled FROM users WHERE user_id = ?', [user.user_id]
    );
    res.json({ enabled: !!rows[0]?.mfa_enabled });
  } catch (err) {
    console.error('Get MFA status error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 2) 生成新的 secret 并输出 QRCode
router.post('/setup', async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) return res.status(401).json({ error: 'Not authenticated' });
    const secret = speakeasy.generateSecret({ length: 20 });
    // 将 Base32 secret 存库
    await req.db.query(
      'UPDATE users SET mfa_secret = ? WHERE user_id = ?',
      [secret.base32, user.user_id]
    );
    // 生成 Data URL 格式的二维码
    const qrUrl = await QRCode.toDataURL(secret.otpauth_url);
    res.json({ qrUrl });
  } catch (err) {
    console.error('MFA setup error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 3a) 账户页面启用 MFA 验证
router.post('/enable', async (req, res) => {
  try {
    const { token } = req.body;
    const user = req.session.user;
    if (!user) return res.status(401).json({ error: 'Not authenticated' });

    // 从数据库读取 secret
    const [rows] = await req.db.query(
      'SELECT mfa_secret FROM users WHERE user_id = ?', [user.user_id]
    );
    const secret = rows[0]?.mfa_secret;
    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token
    });
    if (!verified) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    // 验证通过后，标记 MFA 已启用
    await req.db.query(
      'UPDATE users SET mfa_enabled = true WHERE user_id = ?',
      [user.user_id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('MFA enable error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 3) 登录流程里的 MFA 验证并完成登录
router.post('/verify', async (req, res) => {
  try {
    const { token } = req.body;
    const temp = req.session.mfaTemp;
    if (!temp) return res.status(400).json({ error: 'No MFA session in progress' });
    const [rows] = await req.db.query(
      'SELECT mfa_secret FROM users WHERE user_id = ?', [temp.user_id]
    );
    const verified = speakeasy.totp.verify({
      secret:   rows[0]?.mfa_secret,
      encoding: 'base32',
      token
    });
    if (!verified) return res.status(401).json({ error: 'Invalid MFA token' });
    // 首次验证后，标记 MFA 已启用
    await req.db.query(
      'UPDATE users SET mfa_enabled = true WHERE user_id = ?',
      [temp.user_id]
    );
    // 完成登录
    req.session.user = temp;
    delete req.session.mfaTemp;
    res.json({ success: true, user: req.session.user });
  } catch (err) {
    console.error('MFA verify error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 4) 关闭 MFA
router.post('/disable', async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) return res.status(401).json({ error: 'Not authenticated' });
    const { token } = req.body;
    const [rows] = await req.db.query(
      'SELECT mfa_secret FROM users WHERE user_id = ?', [user.user_id]
    );
    const verified = speakeasy.totp.verify({
      secret:   rows[0]?.mfa_secret,
      encoding: 'base32',
      token
    });
    if (!verified) return res.status(401).json({ error: 'Invalid token' });
    // 禁用并清除 secret
    await req.db.query(
      'UPDATE users SET mfa_enabled = false, mfa_secret = NULL WHERE user_id = ?',
      [user.user_id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('MFA disable error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;