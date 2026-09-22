// hmac-server.js
const express = require('express');
const crypto = require('crypto');
const bodyParser = require('body-parser');

const app = express();
const BODY_LIMIT = process.env.HMAC_BODY_LIMIT || '10mb';
app.use(bodyParser.json({ limit: BODY_LIMIT }));

app.post('/hmac', (req, res) => {
  const { message, secret, algorithm } = req.body;
  if (!message || !secret) {
    return res.status(400).json({ error: 'message et secret requis' });
  }
  const algo = algorithm || 'sha256';
  try {
    const hmac = crypto
      .createHmac(algo, secret)
      .update(message)
      .digest('hex');
    res.json({ hmac });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3010;
app.listen(PORT,'0.0.0.0', () => {
  console.log(`HMAC server listening on port ${PORT} (body limit: ${BODY_LIMIT})`);
});
