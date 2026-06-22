const crypto = require('crypto');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { password } = req.body || {};
  const correct = process.env.SITE_PASSWORD;

  if (!correct) {
    return res.status(500).json({ success: false, message: 'Server not configured' });
  }

  if (password !== correct) {
    return res.status(401).json({ success: false, message: 'Invalid password' });
  }

  const secret = process.env.COOKIE_SECRET || 'fallback-secret';
  const expires = Date.now() + 24 * 60 * 60 * 1000;
  const payload = JSON.stringify({ expires });
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const token = Buffer.from(JSON.stringify({ payload, sig })).toString('base64');

  res.setHeader('Set-Cookie', `session=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400`);
  res.status(200).json({ success: true });
};
