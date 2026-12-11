import { del } from '@vercel/blob';
import { autorizado, leerCuerpo } from '../lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!autorizado(req)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  try {
    const datos = typeof req.body === 'object' && req.body && !Buffer.isBuffer(req.body)
      ? req.body : JSON.parse((await leerCuerpo(req)).toString() || '{}');
    const url = String(datos.url || '');
    const u = new URL(url);
    if (!u.hostname.endsWith('.blob.vercel-storage.com') || !u.pathname.startsWith('/trabajos/'))
      return res.status(400).json({ error: 'Foto no válida' });
    await del(url);
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'No se pudo borrar', detalle: String(e.message || e) });
  }
}
