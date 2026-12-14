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

## Publicar en Cloudflare Pages (con GitHub)

El repositorio ya está preparado: la raíz contiene `README.md`, `.gitignore` y `dist/`.

En el [panel de Cloudflare](https://dash.cloudflare.com/), abre **Workers & Pages → Create application → Pages → Import an existing Git repository**. Conecta GitHub, autoriza el acceso al repositorio `snoot-ports` y selecciónalo. Si la interfaz muestra primero las opciones de Workers, busca el enlace **Pages** o **Continue to Pages**.

Usa estos valores:

| Campo | Valor |
| --- | --- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `dist` |
| Root directory | Vacío (raíz del repositorio) |
| Environment variables | Ninguna |

Selecciona **Save and Deploy**. Cloudflare asignará una dirección terminada en `pages.dev`; `exit 0` solo termina el paso de compilación, porque los archivos ya están listos.

Después del primer despliegue, cambia en `dist/index.html` el valor de `og:image` por la dirección completa de la imagen (por ejemplo `https://snoot-ports.pages.dev/assets/og-image.jpg`): algunas redes sociales no aceptan rutas relativas para la vista previa.

Cada `git push` a `main` vuelve a publicar la página automáticamente:

```bash
git add .
git commit -m "Actualizar catálogo de ports"
git push
```

Referencias: [integración con Git](https://developers.cloudflare.com/pages/get-started/git-integration/), [configuración de compilación](https://developers.cloudflare.com/pages/configuration/build-configuration/) y [cabeceras con `_headers`](https://developers.cloudflare.com/pages/configuration/headers/).

## Créditos de los recursos

Ports y capturas de consola: Pako Tako / Francisco Caballero. Juego, personajes y arte original: Cavemanon y colaboradores. La atribución y las referencias de origen se conservan en `dist/assets/sources.json` y en la página. Las licencias OFL de las fuentes están en `dist/assets/fonts/`.

Los recursos originales de Snoot Game conservan su licencia CC BY-SA 4.0, según la atribución del proyecto; consulta el [archivo de licencia original](https://git.cavemanon.xyz/Cavemanon/SnootGame/src/branch/master/LICENSE) para su alcance. Este repositorio conserva los créditos y no asigna una licencia nueva al conjunto de código y recursos.
