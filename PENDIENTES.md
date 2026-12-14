# Pendientes de Snoot Ports

Última actualización: 14 de diciembre de 2026.

## Estado actual

- **La web está publicada:** <https://snoot-ports.pages.dev/> (proyecto `snoot-ports` de Cloudflare Pages).
- El código está en GitHub: <https://github.com/FranciscoCV2707/snoot-ports> (rama `main`).
- Se publicó con Wrangler mediante carga directa, así que **un `git push` no actualiza la web**. Para publicar cambios, sigue el README, sección «Publicar una actualización».
- Herramientas en esta computadora:
  - Node.js portátil v26.15.0 en `C:\Users\Admin\tools\node-v26.15.0-win-x64`, con Wrangler 4 instalado ahí.
  - Wrangler tiene permiso solo para Pages: lectura de cuenta y usuario, y escritura en Pages.
- Comprobado en el sitio en vivo:
  - la página, las fichas, las imágenes, las fuentes y los íconos cargan sin errores, en móvil y en escritorio;
  - la página 404 propia funciona;
  - las cabeceras de seguridad y la caché de fuentes de `_headers` están activas;
  - `og:image` apunta a la dirección completa.

## Hecho

- [x] Mejoras de diseño y responsividad, optimización de imágenes y fuentes (ver el historial de Git).
- [x] Subir el proyecto a GitHub.
- [x] Crear el proyecto en Cloudflare Pages y publicar `dist`.
- [x] Poner la dirección completa en `og:image` y `og:url`, y agregar la URL canónica.

## Pendiente

- [ ] Comprobar la vista previa al compartir el enlace, por ejemplo en <https://www.opengraph.xyz>, WhatsApp o Discord. Las redes guardan la vista previa en caché; si sale una versión vieja, vuelve a probar más tarde.
- [ ] Decidir si quieres que cada `git push` publique solo. Ahora hay que ejecutar `wrangler pages deploy`. Las dos opciones están en el README, sección «Si prefieres que cada `git push` publique solo».

## Ideas opcionales

- [ ] Conectar un dominio propio en Cloudflare: proyecto `snoot-ports` → **Custom domains**. Si lo haces, actualiza `og:url`, `og:image` y `canonical` en `dist/index.html`.
- [ ] Cuando salga una release de Nintendo, agregar sus capturas y su enlace. El README explica cómo, en «Editar el catálogo».

## Cómo retomar con Claude

Abre la carpeta del proyecto y pide, por ejemplo: «Lee PENDIENTES.md y publica los cambios en Cloudflare».
