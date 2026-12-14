# Snoot Ports

Página de presentación de los ports de Snoot Game de Pako Tako / Francisco Caballero. Es un sitio estático hecho con HTML, CSS y JavaScript, sin dependencias: todo lo que se publica está en `dist/` y no hace falta instalar paquetes ni compilar nada.

Incluye la identidad visual inspirada en Snoot Game, el ícono de Fang, ilustraciones y capturas, fuentes locales, el catálogo con búsqueda y filtros, y ocho íconos de las consolas Sony. Conserva las fichas de Nintendo en desarrollo y el espacio de Xbox por anunciar. Los botones de descarga llevan a los repositorios y releases de cada port; este repositorio contiene la web, no los juegos.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `dist/index.html` | Encabezado, portada, secciones y textos generales. |
| `dist/style.css` | Colores, tipografía, componentes y adaptación a tabletas y teléfonos. |
| `dist/app.js` | Arreglo `ports` (fichas, estados y enlaces), registro de capturas, filtros, menú del teléfono y fichas emergentes. |
| `dist/404.html` | Página que se muestra cuando una dirección no existe. |
| `dist/_headers` | Cabeceras de seguridad y caché para Cloudflare Pages. |
| `dist/favicon.ico`, `dist/apple-touch-icon.png` | Íconos del navegador y de la pantalla de inicio del teléfono. |
| `dist/assets/shots/` | Capturas de los ports en WebP, en uno o dos anchos. |
| `dist/assets/fonts/` | DM Sans y Space Grotesk en WOFF2, con sus licencias OFL. |
| `dist/assets/og-image.jpg` | Imagen de vista previa al compartir el enlace en redes y chats. |
| `dist/assets/sony-consoles.svg` | Íconos vectoriales de PS1, PS2, PS3, PS4, PS5, PSP, PSP Go y PS Vita. |
| `dist/assets/sources.json` | Procedencia, créditos y referencias de los recursos. |

## Ver la página en tu computadora

Abre una terminal en la carpeta que contiene este README. Si tienes Python instalado, en Windows ejecuta:

```powershell
py -m http.server 8080 --directory dist
```

En Linux o macOS:

```bash
python3 -m http.server 8080 --directory dist
```

Abre <http://localhost:8080> y detén el servidor con Ctrl+C. Usa este servidor en lugar de abrir `index.html` con doble clic: algunos navegadores bloquean los íconos del sprite SVG con `file://`.

## Editar el catálogo

Cada consola es un objeto del arreglo `ports` en `dist/app.js`. Los contadores de los filtros («Todos», «PlayStation», «Nintendo») se calculan a partir de ese arreglo.

Para agregar o cambiar una captura:

1. Exporta la imagen en WebP a `dist/assets/shots/` con el nombre `<nombre>-<ancho>.webp`, por ejemplo `ps3-menu-640.webp` y `ps3-menu-1280.webp`. Para capturas grandes conviene un ancho de 640 px y otro de 1280 px; las pequeñas pueden ir en un solo tamaño. [Squoosh](https://squoosh.app/) sirve para convertirlas.
2. Regístrala en el objeto `shots` de `dist/app.js` con sus anchos y la altura de la versión más grande.
3. Usa `<nombre>` en los campos `image` (tarjeta) o `detailImage` (ficha) del port.
4. Añade su procedencia en `dist/assets/sources.json`.

Si cambias `style.css` o `app.js`, sube el número de `?v=4` en sus referencias de `index.html` (y de `style.css` en `404.html`) para que los navegadores descarguen la versión nueva.

## Sitio publicado

La página está en **<https://snoot-ports.pages.dev/>**, en el proyecto `snoot-ports` de Cloudflare Pages.

Se publicó con Wrangler, la herramienta de Cloudflare para la terminal, mediante carga directa (*Direct Upload*). Por eso **un `git push` no actualiza la web**: después de guardar los cambios en GitHub hay que volver a publicar la carpeta `dist`.

### Publicar una actualización

En esta computadora, Node.js portátil está en `C:\Users\Admin\tools\node-v26.15.0-win-x64` y Wrangler ya tiene permiso para usar Pages en tu cuenta. Desde la carpeta del proyecto, en Git Bash:

```bash
export PATH="/c/Users/Admin/tools/node-v26.15.0-win-x64:$PATH"
git add .
git commit -m "Actualizar catálogo de ports"
git push
wrangler pages deploy dist --project-name snoot-ports --branch main
```

En PowerShell, la primera línea es `$env:Path = "C:\Users\Admin\tools\node-v26.15.0-win-x64;" + $env:Path`.

Si Wrangler pide iniciar sesión de nuevo, usa `wrangler login --scopes account:read user:read pages:write`. Así solo pide permiso para Pages, sin facturación ni otros servicios.

### Si prefieres que cada `git push` publique solo

Un proyecto creado por carga directa no se puede conectar después a GitHub. Hay dos caminos:

- **Crear un proyecto nuevo con la integración de GitHub** en el [panel de Cloudflare](https://dash.cloudflare.com/): **Workers & Pages → Create application → Pages → Import an existing Git repository**, con la rama `main`, el comando de compilación `exit 0` y el directorio de salida `dist`. El nombre `snoot-ports` ya está ocupado por el proyecto actual: o se borra primero (la dirección deja de funcionar hasta el nuevo despliegue), o el nuevo proyecto usa otro nombre y otra dirección `pages.dev`.
- **Agregar una GitHub Action** que ejecute `wrangler pages deploy` en cada `push`. Necesita un token de la API de Cloudflare con permiso de Pages y el ID de la cuenta, guardados como secretos del repositorio.

Referencias: [carga directa](https://developers.cloudflare.com/pages/get-started/direct-upload/), [integración con Git](https://developers.cloudflare.com/pages/get-started/git-integration/) y [cabeceras con `_headers`](https://developers.cloudflare.com/pages/configuration/headers/).

## Créditos de los recursos

Ports y capturas de consola: Pako Tako / Francisco Caballero. Juego, personajes y arte original: Cavemanon y colaboradores. La atribución y las referencias de origen se conservan en `dist/assets/sources.json` y en la página. Las licencias OFL de las fuentes están en `dist/assets/fonts/`.

Los recursos originales de Snoot Game conservan su licencia CC BY-SA 4.0, según la atribución del proyecto; consulta el [archivo de licencia original](https://git.cavemanon.xyz/Cavemanon/SnootGame/src/branch/master/LICENSE) para su alcance. Este repositorio conserva los créditos y no asigna una licencia nueva al conjunto de código y recursos.
