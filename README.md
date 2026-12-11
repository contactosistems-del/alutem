# Alutem Templados – página web

Página de Alutem con galería de trabajos que el negocio llena solo desde `/admin`.

## Publicar en Vercel (una sola vez)

1. Sube esta carpeta a un repo de GitHub (por ejemplo `alutem`) e impórtalo en Vercel.
2. En el proyecto de Vercel: **Storage → Create → Blob**, elige acceso **Public** y conéctalo al proyecto.
   Esto agrega solo la variable `BLOB_READ_WRITE_TOKEN`.
3. En **Settings → Environment Variables** agrega `ADMIN_PASSWORD` con la contraseña del panel.
4. Haz **Redeploy** para que tome las variables.

## Uso

- Página: `https://TU-PROYECTO.vercel.app`
- Panel para subir fotos: `https://TU-PROYECTO.vercel.app/admin`
  Entra con la contraseña, elige la categoría, toma o elige fotos y se suben solas.
  Desde ahí mismo se pueden borrar.

Las fotos se reducen a 1800 px en el celular antes de subirse, para que carguen rápido.
