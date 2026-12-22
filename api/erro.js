// Recebe avisos de erro no conteúdo e sugestões (tipo "sugestao") e guarda no armazenamento privado do EnfBase (Vercel Blob),
// nas pastas "erros/" e "sugestoes/". Guarda só o nome da ficha, a seção, o texto escrito e a data. Não guarda usuário nem IP.
const crypto = require('crypto');
const { put } = require('@vercel/blob');
const MAX = 4 * 1024;

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX) throw new Error('grande'); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}
const txt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Use POST.' });
  try {
    const b = await readBody(req);
    if (b.site) return res.status(200).json({ ok: true }); // campo-isca contra robôs
    const item = txt(b.item, 120), area = txt(b.area, 40), texto = txt(b.texto, 1500);
    if (!item || texto.length < 5) return res.status(400).json({ erro: 'Escreva um pouco mais.' });
    const quando = new Date().toISOString();
    const pasta = b.tipo === 'sugestao' ? 'sugestoes' : 'erros';
    const key = `${pasta}/${quando.slice(0, 10)}/${Date.now()}-${crypto.randomBytes(4).toString('hex')}.json`;
    await put(key, JSON.stringify({ item, area, texto, quando }), { access: 'private', contentType: 'application/json', addRandomSuffix: false });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ erro: 'Não foi possível enviar agora. Tente de novo.' });
  }
};
