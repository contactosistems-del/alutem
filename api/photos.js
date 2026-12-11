import { list } from '@vercel/blob';
import { CATEGORIAS } from '../lib/auth.js';

// Lista pública de fotos de la galería, la más nueva primero.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método no permitido' });
  try {
    const fotos = [];
    let cursor;
    do {
      const r = await list({ prefix: 'trabajos/', limit: 1000, cursor });
      for (const b of r.blobs) {
        const [, cat = 'otros', archivo = ''] = b.pathname.split('/');
        // archivo: <fecha>__<titulo en base64url>__-<sufijo>.jpg
        const m = archivo.match(/^(\d+)__([A-Za-z0-9_-]*)__(?:-[A-Za-z0-9]+)?\.jpg$/);
        fotos.push({
          url: b.url,
          categoria: CATEGORIAS.includes(cat) ? cat : 'otros',
          titulo: m ? Buffer.from(m[2], 'base64url').toString('utf8') : '',
          fecha: m ? Number(m[1]) : new Date(b.uploadedAt).getTime(),
        });
      }
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
    fotos.sort((a, b) => b.fecha - a.fecha);
    res.status(200).json({ fotos });
  } catch (e) {
    res.status(500).json({ error: 'No se pudo leer la galería', detalle: String(e.message || e) });
  }
}
