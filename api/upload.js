import { put } from '@vercel/blob';
import { autorizado, leerCuerpo, CATEGORIAS } from '../lib/auth.js';

const MAX = 4 * 1024 * 1024; // el panel comprime antes de subir

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!autorizado(req)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  const cat = String(req.headers['x-categoria'] || 'otros');
  if (!CATEGORIAS.includes(cat)) return res.status(400).json({ error: 'Categoría no válida' });
  let titulo = '';
  try { titulo = decodeURIComponent(String(req.headers['x-titulo'] || '')).trim().slice(0, 60); } catch { titulo = ''; }
  const t64 = Buffer.from(titulo, 'utf8').toString('base64url');
  try {
    const cuerpo = await leerCuerpo(req);
    if (!cuerpo.length) return res.status(400).json({ error: 'No llegó ninguna foto' });
    if (cuerpo.length > MAX) return res.status(413).json({ error: 'La foto es muy pesada' });
    // Solo JPEG (el panel convierte todo a JPEG)
    if (!(cuerpo[0] === 0xff && cuerpo[1] === 0xd8)) return res.status(400).json({ error: 'El archivo no es una foto JPEG' });
    const nombre = `trabajos/${cat}/${Date.now()}__${t64}__.jpg`;
    const blob = await put(nombre, cuerpo, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
    res.status(200).json({ ok: true, url: blob.url });
  } catch (e) {
    res.status(500).json({ error: 'No se pudo guardar la foto', detalle: String(e.message || e) });
  }
}
