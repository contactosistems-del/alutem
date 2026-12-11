import { timingSafeEqual, createHash } from 'node:crypto';

export const CATEGORIAS = ['ventanas', 'puertas', 'canceles-bano', 'mosquiteros', 'cristal-templado', 'domos', 'otros'];

// Compara la contraseña enviada con ADMIN_PASSWORD sin filtrar su largo.
export function autorizado(req) {
  const real = process.env.ADMIN_PASSWORD || '';
  const dada = String(req.headers['x-admin-password'] || '');
  if (!real) return false;
  const a = createHash('sha256').update(real).digest();
  const b = createHash('sha256').update(dada).digest();
  return timingSafeEqual(a, b);
}

export async function leerCuerpo(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const partes = [];
  for await (const p of req) partes.push(p);
  return Buffer.concat(partes);
}
