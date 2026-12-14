# Pendientes de Snoot Ports

Última actualización: 13 de diciembre de 2026.

## Estado actual

- La web está mejorada y subida a GitHub: <https://github.com/FranciscoCV2707/snoot-ports> (rama `main`).
- Cambios ya hechos: menú en teléfonos, encabezado fijo con la sección activa, CSS reescrito y limpio, botones táctiles de 44 px, imágenes WebP y fuentes WOFF2 (~70 % menos peso), contadores automáticos de los filtros, vista previa para redes (`og:image`), favicon, ícono para iPhone, página 404 y `_headers` para Cloudflare.
- La página se probó en Chrome en 16 anchos de pantalla, de 320 a 1920 px: sin errores, sin recursos rotos ni desbordes horizontales.
- **Todavía no está publicada en Cloudflare.**

## 1. Publicar en Cloudflare Pages

Hay dos caminos. Elige uno.

### Opción A — Panel de Cloudflare con GitHub (recomendada)

Publica sola cada vez que haces `git push`. Hay que hacerla desde el navegador, con tu sesión iniciada:

1. Entra a <https://dash.cloudflare.com> → **Workers & Pages → Create application → Pages → Import an existing Git repository**.
2. Conecta GitHub y elige el repositorio `snoot-ports`.
3. Configura:

   | Campo | Valor |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | None |
   | Build command | `exit 0` |
   | Build output directory | `dist` |
   | Root directory | vacío |

4. Pulsa **Save and Deploy** y anota la dirección `https://….pages.dev` que te asigne.

### Opción B — Desde la terminal con Wrangler

Requiere Node.js, que **no está instalado** en esta computadora. Se intentó descargar la versión portátil, pero quedó pendiente de autorización.

1. Descargar Node.js LTS portátil (v26.15.0, `node-v26.15.0-win-x64.zip`) desde <https://nodejs.org/dist/v26.15.0/>, comprobar su SHA-256 con `SHASUMS256.txt` y descomprimirlo en `C:\Users\Admin\tools\`.
2. Instalar Wrangler: `npm install -g wrangler`.
3. Conectar la cuenta: `wrangler login`. Se abre el navegador y tú apruebas el acceso.
4. Crear el proyecto: `wrangler pages project create snoot-ports --production-branch main`.
5. Publicar: `wrangler pages deploy dist --project-name snoot-ports --branch main`.

Importante: un proyecto creado así (*Direct Upload*) **no se puede pasar después** a la integración con GitHub. Cada actualización habría que publicarla de nuevo con el paso 5, o bien agregar una GitHub Action con un token de la API de Cloudflare.

## 2. Después del primer despliegue

- [ ] En `dist/index.html`, cambiar `<meta property="og:image" content="assets/og-image.jpg">` por la dirección completa, por ejemplo `https://snoot-ports.pages.dev/assets/og-image.jpg`. Algunas redes no aceptan rutas relativas.
- [ ] Hacer commit y `git push`. Con la opción B, volver a publicar.
- [ ] Revisar en el sitio publicado:
  - que abran la página, las fichas y las descargas;
  - que una dirección inexistente muestre la página 404;
  - que al compartir el enlace aparezca la vista previa con Fang (se puede probar en <https://www.opengraph.xyz>).

## 3. Ideas opcionales

- [ ] Conectar un dominio propio en Cloudflare (**Custom domains** del proyecto).
- [ ] Cuando salga una release de Nintendo, agregar sus capturas y su enlace. El README explica cómo («Editar el catálogo»).

## Cómo retomar con Claude

Abre la carpeta del proyecto y pide: «Lee PENDIENTES.md y continúa con la publicación en Cloudflare».
