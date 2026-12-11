import { autorizado } from '../lib/auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!process.env.ADMIN_PASSWORD) return res.status(500).json({ error: 'Falta configurar ADMIN_PASSWORD en Vercel' });
  if (!autorizado(req)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  res.status(200).json({ ok: true });
}
