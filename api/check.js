const crypto = require('crypto');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ valid: false });
  }

  const cookies = (req.headers.cookie || '').split(';').reduce((acc, c) => {
    const [k, v] = c.trim().split('=');
    if (k) acc[k] = v;
    return acc;
  }, {});

  const raw = cookies.session;
  if (!raw) {
    return res.status(200).json({ valid: false });
  }

  const secret = process.env.COOKIE_SECRET || 'fallback-secret';
  let parsed;
  try {
    parsed = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
  } catch {
    return res.status(200).json({ valid: false });
  }

  const { payload, sig } = parsed;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  if (sig !== expected) {
    return res.status(200).json({ valid: false });
  }

  const data = JSON.parse(payload);
  if (Date.now() > data.expires) {
    return res.status(200).json({ valid: false });
  }

  res.status(200).json({ valid: true });
};
