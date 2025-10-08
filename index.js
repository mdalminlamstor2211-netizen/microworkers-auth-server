const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
app.use(bodyParser.json());

let store = { pwHash: null, version: 0 };
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'my_admin_1234';

function safeCompare(a, b) {
  try { return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b)); }
  catch { return false; }
}

app.get('/status', (req, res) => {
  res.json({ version: store.version, passwordSet: !!store.pwHash });
});

app.post('/verify', (req, res) => {
  const { pwHash } = req.body;
  if (!pwHash) return res.status(400).json({ ok:false, error:'missing pwHash' });
  if (!store.pwHash) return res.json({ ok:false, error:'no password set on server' });

  const match = safeCompare(Buffer.from(pwHash), Buffer.from(store.pwHash));
  if (match) {
    const token = crypto.randomBytes(24).toString('hex');
    res.json({ ok:true, token, version:store.version });
  } else res.json({ ok:false, error:'invalid password' });
});

app.post('/admin/set-password', (req, res) => {
  const auth = req.headers['x-admin-secret'];
  if (auth !== ADMIN_SECRET) return res.status(403).json({ ok:false });
  const { pwHash } = req.body;
  if (!pwHash) return res.status(400).json({ ok:false, error:'missing pwHash' });
  store.pwHash = pwHash; store.version += 1;
  res.json({ ok:true, version:store.version });
});

app.post('/admin/revoke', (req, res) => {
  const auth = req.headers['x-admin-secret'];
  if (auth !== ADMIN_SECRET) return res.status(403).json({ ok:false });
  store.version += 1;
  res.json({ ok:true, version:store.version });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Auth server running on port ${PORT}`));
