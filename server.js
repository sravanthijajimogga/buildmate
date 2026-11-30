// Zero-dependency Node server: static files + /api/chat + /api/health. Starts with no keys.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { respond } = require('./engine');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1e5) { req.destroy(); reject(new Error('too large')); } });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
  });
}

// Optional: improve the explanation with an LLM when a key exists. Falls back silently on any error.
async function enhance(message, lang, base) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || base.clarify) return base;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6', max_tokens: 400,
        system: `You are BuildMate, a patient mentor for beginner college students in India. Answer in ${lang === 'te' ? 'simple Telugu' : 'simple English'}, under 90 words, no jargon without explanation. The student may have been misheard by speech recognition: if the question is unclear, ask one short clarifying question.`,
        messages: [{ role: 'user', content: message }],
      }),
    });
    const j = await r.json();
    const t = j && j.content && j.content[0] && j.content[0].text;
    if (t) base.reply = t;
  } catch (e) { /* keep offline answer */ }
  return base;
}

const server = http.createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => { res.writeHead(code, { 'content-type': type }); res.end(typeof body === 'string' ? body : JSON.stringify(body)); };
  try {
    if (req.url === '/api/health') return send(200, { ok: true, llm: !!process.env.ANTHROPIC_API_KEY });
    if (req.url === '/api/chat' && req.method === 'POST') {
      const { message = '', lang = 'en' } = await readBody(req);
      return send(200, await enhance(message, lang, respond(message, lang)));
    }
    const file = path.join(PUBLIC, req.url === '/' ? 'index.html' : path.normalize(req.url.split('?')[0]).replace(/^(\.\.[/\\])+/, ''));
    if (!file.startsWith(PUBLIC)) return send(403, 'Forbidden', 'text/plain');
    fs.readFile(file, (err, buf) => err ? send(404, 'Not found', 'text/plain') : send(200, buf, TYPES[path.extname(file)] || 'application/octet-stream'));
  } catch (e) { send(400, { error: 'bad request' }); }
});
server.listen(PORT, () => console.log(`BuildMate running on http://localhost:${PORT}`));
