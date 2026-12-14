'use strict';

const repository = slug => `https://github.com/FranciscoCV2707/snoot-game-${slug}`;
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escapeHTML = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Capturas en assets/shots/<nombre>-<ancho>.webp. Para agregar una, expórtala con esos anchos y regístrala aquí. */
const shots = {
  'ps1-escena':   {widths:[320], height:240},
  'ps1-titulo':   {widths:[320], height:240},
  'ps2-escena-1': {widths:[640], height:480},
  'ps2-menu':     {widths:[640], height:480},
  'psp-escena-1': {widths:[480], height:272},
  'psp-menu':     {widths:[480], height:272},
  'vita-menu':    {widths:[640, 960], height:544},
  'ps3-escena-1': {widths:[640, 1280], height:720},
  'ps3-menu':     {widths:[640, 1280], height:720},
  'ps4-escena-1': {widths:[640, 1280], height:720},
  'ps4-menu':     {widths:[640, 1280], height:720},
  'ps5-escena-1': {widths:[640, 1280], height:720},
  'ps5-menu':     {widths:[640, 1280], height:720}
};
const CARD_SIZES = '(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 34px), (max-width: 1150px) calc(33vw - 37px), 430px';
const DIALOG_SIZES = '(max-width: 640px) calc(100vw - 24px), 760px';

function shotImage(name, className, alt, sizes, lazy) {
  const shot = shots[name];
  const largest = shot.widths[shot.widths.length - 1];
  const srcset = shot.widths.length > 1 ? ` srcset="${shot.widths.map(w => `assets/shots/${name}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img class="${className}" src="assets/shots/${name}-${largest}.webp"${srcset} alt="${escapeHTML(alt)}" width="${largest}" height="${shot.height}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
}

const ports = [
  {id:'ps1',name:'PlayStation',tag:'PS1',family:'sony',state:'release',version:'v1.0',slug:'ps1',image:'ps1-escena',detailImage:'ps1-titulo',pixelated:true,format:'BIN / CUE',type:'Consola de sobremesa',description:'La historia completa, ahora en la primera PlayStation.',summary:'El viaje a Volcano High en la PlayStation original. Incluye la historia en español, las cuatro rutas, diez capítulos extra y guardado en Memory Card.',validation:'La release incluye instrucciones para emulador y consola. Las capturas del repositorio corresponden al port de PlayStation.',install:'Descarga y extrae el ZIP de la release. En un emulador, abre snoot_game.cue y configura una Memory Card en la ranura 1. Las instrucciones para consola están en GitHub.',terms:'ps1 psx play1 play 1 playstation 1 sony'},
  {id:'ps2',name:'PlayStation 2',tag:'PS2',family:'sony',state:'release',version:'v1.1.0',slug:'ps2',image:'ps2-escena-1',detailImage:'ps2-menu',format:'ISO / ELF + datos',type:'Consola de sobremesa',description:'Una nueva partida en un clásico de toda la vida.',summary:'Snoot Game para PlayStation 2, en español, con las cuatro rutas, capítulos extra y guardado en Memory Card. La release ofrece una ISO y un paquete para USB.',validation:'La ruta 1 fue revisada en PCSX2. La validación en una PlayStation 2 física sigue pendiente según las notas de esta versión.',install:'Elige la ISO para PCSX2 u Open PS2 Loader, o el ZIP para USB. Sigue las instrucciones de la release para instalar el paquete completo y conservar la estructura de carpetas.',terms:'ps2 play2 play 2 playstation 2 sony'},
  {id:'psp',name:'PSP',tag:'PSP',family:'sony',state:'release',version:'v1.1.0',slug:'psp',image:'psp-escena-1',detailImage:'psp-menu',format:'EBOOT + datos',type:'Consola portátil',description:'Volcano High cabe en tu mochila. Y en tu PSP.',summary:'La versión portátil para PSP y PSP Go reúne el ejecutable, los datos completos del juego, audio y avisos de licencia en un mismo paquete.',validation:'Revisado en PPSSPP con la ruta 1 completa. La validación en PSP y PSP Go físicas sigue pendiente según la release.',install:'Extrae el ZIP y copia la carpeta PSP/GAME/SNOOT a la raíz de la Memory Stick. Revisa las notas si actualizas desde una versión anterior.',terms:'psp playstation portable sony'},
  {id:'ps3',name:'PlayStation 3',tag:'PS3',family:'sony',state:'release',version:'v1.0.0',slug:'ps3',image:'ps3-escena-1',detailImage:'ps3-menu',format:'PKG',type:'Consola de sobremesa',description:'Fang y compañía, en una nueva generación.',summary:'Port para PlayStation 3 con la historia en español, cuatro rutas, capítulos extra, guardado y los menús del juego original. Los datos van incluidos en el paquete.',validation:'Revisado en RPCS3 con la ruta 1 completa. La validación en una PlayStation 3 física sigue pendiente según la release.',install:'La release incluye un archivo PKG y sus instrucciones para RPCS3 o una PS3 con el entorno homebrew compatible indicado en el repositorio.',terms:'ps3 play3 play 3 playstation 3 sony'},
  {id:'vita',name:'PS Vita',tag:'PS VITA',family:'sony',state:'release',version:'v0.2.0',slug:'psp-vita',image:'vita-menu',detailImage:'vita-menu',format:'VPK + datos',type:'Consola portátil',description:'Una historia para llevar a todas partes.',summary:'Snoot Game adaptado a PS Vita. El paquete incluye snoot.vpk, los datos completos del juego y los avisos de licencia.',validation:'Revisado en Vita3K con la ruta 1 completa. La validación en una PS Vita física sigue pendiente según las notas de la release.',install:'Instala snoot.vpk con VitaShell o Vita3K. Copia el contenido de DATA a ux0:data/snoot/. Consulta las indicaciones de actualización antes de reemplazar una versión anterior.',terms:'psvita pspvita ps vita psp vita playstation vita sony'},
  {id:'ps4',name:'PlayStation 4',tag:'PS4',family:'sony',state:'release',version:'v1.0.0',slug:'ps4',image:'ps4-escena-1',detailImage:'ps4-menu',format:'PKG',type:'Consola de sobremesa',description:'El mismo universo, listo para otra pantalla.',summary:'Versión para PlayStation 4 con la historia completa en español, arte a 1920 × 1080 y controles adaptados al mando. El paquete incluye los datos del juego.',validation:'Revisado en shadPS4 con la ruta 1 completa y los menús de guardar y cargar. La validación en PS4 física sigue pendiente según la release.',install:'Abre las notas de la release para consultar el entorno homebrew compatible y las instrucciones del paquete PKG para tu consola.',terms:'ps4 play4 play 4 playstation 4 sony'},
  {id:'pspgo',name:'PSP Go',tag:'PSP GO',family:'sony',state:'release',version:'v1.1.0',slug:'psp',image:'psp-menu',detailImage:'psp-escena-1',format:'EBOOT + datos',type:'Consola portátil',description:'Desliza la pantalla. Continúa tu historia.',summary:'La edición de PSP también incluye soporte para PSP Go. Ambas consolas comparten la misma release y los mismos archivos de juego.',validation:'Revisado en PPSSPP. La validación en PSP Go física sigue pendiente. Esta ficha muestra capturas del port compartido con PSP.',install:'Usa el paquete de PSP / PSP Go. Puedes copiar PSP/GAME/SNOOT a la memoria interna ef0: de la PSP Go; revisa las instrucciones completas de la release.',terms:'pspgo psp go playstation portable go sony'},
  {id:'ps5',name:'PlayStation 5',tag:'PS5',family:'sony',state:'preview',version:'v0.1.0',slug:'ps5',image:'ps5-escena-1',detailImage:'ps5-menu',format:'ELF + datos',type:'Consola de sobremesa',description:'Una nueva frontera. Versión preliminar.',summary:'Una primera versión del port para PlayStation 5. Incluye ejecutable ELF, datos del juego y carpeta homebrew con icono; no es un PKG instalable.',validation:'Versión preliminar, sin probar en PS5. Se verificó en PC con el perfil de datos y resolución del port. Las imágenes mostradas son de esa ejecución en PC.',install:'Consulta el archivo LEEME y las notas de la release para conocer los requisitos de firmware, el cargador y la ubicación de los datos antes de probarla.',terms:'ps5 play5 play 5 playstation 5 sony'},
  {id:'gba',name:'Game Boy Advance',tag:'GBA',family:'nintendo',state:'development',type:'Consola portátil',color:'#e3e7f7',description:'Un gran reto para una pequeña gran portátil.',summary:'El port de Snoot Game para Game Boy Advance está en desarrollo. Un nuevo proyecto para llevar esta historia al hardware portátil de Nintendo.',terms:'gameboy gba game boy advance nintendo'},
  {id:'gamecube',name:'GameCube',tag:'GAMECUBE',family:'nintendo',state:'development',type:'Consola de sobremesa',color:'#e5e7fa',description:'El pequeño cubo tiene una historia pendiente.',summary:'El port de Snoot Game para Nintendo GameCube está en desarrollo. Esta ficha reunirá sus capturas, novedades e instrucciones cuando estén disponibles.',terms:'gamecube gc nintendo game cube ngc'},
  {id:'wii',name:'Wii',tag:'WII',family:'nintendo',state:'development',type:'Consola de sobremesa',color:'#e5edf6',description:'Una nueva manera de volver a Volcano High.',summary:'El port de Snoot Game para Nintendo Wii está en desarrollo. Aquí se publicarán su versión, las capturas y el enlace de descarga cuando exista una release.',terms:'nintendo wii'},
  {id:'switch',name:'Nintendo Switch',tag:'SWITCH',family:'nintendo',state:'development',type:'Consola híbrida',color:'#f7ead7',description:'En la tele o contigo. El siguiente capítulo.',summary:'El port de Snoot Game para Nintendo Switch está en desarrollo. Su estado de compatibilidad y las instrucciones se añadirán con la primera versión publicada.',terms:'switch nintendo switch nx'}
];

function consoleArt(id) {
  const screen = '<rect x="66" y="40" width="108" height="66" rx="5" fill="#292d44"/><path d="m104 62-12 11 12 11m32-22 12 11-12 11m-12-29-8 36" fill="none" stroke="#ffdb91" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  const drawings = {
    gba:`<path d="M29 30h182c15 0 23 13 25 29l6 43c1 18-14 32-32 32H30C12 134-3 120-2 102l6-43C6 43 14 30 29 30Z" fill="#7b65bc" stroke="#574788" stroke-width="3"/><path d="M30 35h180" stroke="#a48dd4" stroke-width="3" stroke-linecap="round"/>${screen}<path d="M30 59v32M14 75h32" stroke="#303047" stroke-width="10" stroke-linejoin="round"/><circle cx="204" cy="64" r="8" fill="#303047"/><circle cx="219" cy="84" r="8" fill="#303047"/><path d="m184 114 21-3M45 114h12" stroke="#51406c" stroke-width="4" stroke-linecap="round"/><text x="120" y="119" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" font-weight="700" fill="#ddd0ff">GAME BOY ADVANCE</text>`,
    switch:`<rect x="8" y="31" width="224" height="105" rx="22" fill="#262b39"/><path d="M31 31H50v105H31c-15 0-23-10-23-23V54c0-13 8-23 23-23Z" fill="#62b8cc"/><path d="M190 31h19c15 0 23 10 23 23v59c0 13-8 23-23 23h-19Z" fill="#e97c75"/>${screen}<circle cx="29" cy="60" r="9" fill="#313341"/><path d="M29 88v16m-8-8h16" stroke="#313341" stroke-width="5"/><circle cx="211" cy="103" r="9" fill="#313341"/><circle cx="205" cy="60" r="3" fill="#313341"/><circle cx="217" cy="60" r="3" fill="#313341"/><circle cx="211" cy="54" r="3" fill="#313341"/><circle cx="211" cy="66" r="3" fill="#313341"/>`,
    gamecube:`<path d="M63 42V24c0-14 80-14 80 0v16" fill="none" stroke="#70618c" stroke-width="9"/><path d="m47 51 103-28 65 33-100 33Z" fill="#b19bdf" stroke="#72589e" stroke-width="2"/><path d="m47 51 68 38v66l-68-38Z" fill="#71569c" stroke="#5a407d" stroke-width="2"/><path d="m115 89 100-33v67l-100 32Z" fill="#9375bf" stroke="#5a407d" stroke-width="2"/><ellipse cx="130" cy="54" rx="36" ry="15" fill="#544360"/><ellipse cx="130" cy="53" rx="22" ry="8" fill="#352a44"/><path d="m59 82 44 25m-44-16 44 25m-44-16 44 25" stroke="#4e386c" stroke-width="3"/><path d="m130 111 68-22" stroke="#624a87" stroke-width="4"/><g fill="#443457"><ellipse cx="135" cy="132" rx="5" ry="7"/><ellipse cx="153" cy="126" rx="5" ry="7"/><ellipse cx="171" cy="120" rx="5" ry="7"/><ellipse cx="189" cy="114" rx="5" ry="7"/></g>`,
    wii:`<path d="m77 16 62 10-5 121-62-8Z" fill="#f7f8fb" stroke="#b6c5ce" stroke-width="2"/><path d="m139 26 17-9-6 119-16 11Z" fill="#cddae2" stroke="#aebfc9" stroke-width="2"/><path d="m77 16 18-8 61 9-17 9Z" fill="#fff" stroke="#b6c5ce" stroke-width="2"/><path d="m123 46-4 65" stroke="#79c8e5" stroke-width="4" stroke-linecap="round"/><circle cx="87" cy="40" r="3" fill="#a7cbe0"/><path d="m66 139 70 10 17-5-65-12Z" fill="#a7b9c5"/><rect x="177" y="47" width="26" height="94" rx="6" fill="#f9fbfc" stroke="#b7c5cd" stroke-width="2" transform="rotate(8 190 94)"/><path d="M190 64v15m-7-7h14" stroke="#8b9eab" stroke-width="4"/><circle cx="189" cy="92" r="5" fill="#b5c6d1"/><circle cx="188" cy="118" r="2" fill="#91b2c8"/><circle cx="188" cy="128" r="2" fill="#91b2c8"/>`
  };
  return `<svg class="console-art" viewBox="-10 0 260 165" role="img" aria-label="Ilustración de ${escapeHTML(ports.find(p => p.id === id)?.name || 'consola')}">${drawings[id] || drawings.switch}</svg>`;
}

function sonyConsoleIcon(port) {
  if (port.family !== 'sony') return '';
  return `<span class="sony-console-badge" aria-hidden="true"><svg class="sony-console-icon" viewBox="0 0 96 72" focusable="false"><use href="assets/sony-consoles.svg#${port.id}"/></svg></span>`;
}

const releaseUrl = port => `${repository(port.slug)}/releases/tag/${port.version}`;

function card(port) {
  const dev = port.state === 'development';
  const stateLabel = dev ? 'En desarrollo' : port.state === 'preview' ? 'Preliminar' : 'Con descarga';
  const alt = port.id === 'ps5' ? 'Vista previa en PC con perfil PS5' : `Captura del port para ${port.name}`;
  const visual = dev ? consoleArt(port.id) : shotImage(port.image, `card-screenshot${port.pixelated ? ' pixelated' : ''}`, alt, CARD_SIZES, true);
  return `<article class="port-card ${dev?'development-card':''}"><button class="card-media-button" type="button" data-open-port="${port.id}" aria-label="Ver ficha de ${port.name}"><span class="card-media ${dev?'concept-media':''}" style="--card-bg:${port.color || '#e4e9fb'}">${visual}<span class="card-state ${port.state}">${stateLabel}</span><span class="platform-tag">${port.tag}</span></span></button><div class="card-body"><div class="card-title-line ${port.family==='sony'?'has-console-icon':''}">${sonyConsoleIcon(port)}<div class="card-title-copy"><h3>${port.name}</h3>${port.version?`<span class="card-version">${port.version}</span>`:''}</div></div><p class="card-description">${port.description}</p></div><div class="card-footer"><button class="card-details" type="button" data-open-port="${port.id}">Ver ficha ${icon('plus')}</button>${dev?'<span class="development-note">En el taller</span>':`<a class="card-download" href="${releaseUrl(port)}" target="_blank" rel="noopener noreferrer" aria-label="Descargas de ${port.name} en GitHub">${icon('disc')}Descargas</a>`}</div></article>`;
}

/* ---------- Catálogo ---------- */
const state = {family:'all',search:'',status:'all',expanded:false};
const grid = document.getElementById('ports-grid');
const summary = document.getElementById('results-summary');
const loadMore = document.getElementById('load-more');
const normalize = text => text.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();

// Los contadores de los filtros salen del arreglo `ports`: no hay que editarlos a mano.
const familyCounts = ports.reduce((counts, p) => ({...counts, [p.family]: (counts[p.family] || 0) + 1}), {all: ports.length});
document.querySelectorAll('[data-count]').forEach(el => { el.textContent = familyCounts[el.dataset.count] || 0; });

function render() {
  const search = normalize(state.search);
  const matches = ports.filter(p => (state.family==='all'||p.family===state.family) && (!search || normalize(`${p.name} ${p.tag} ${p.terms}`).includes(search)) && (state.status==='all'||(state.status==='download'&&p.state!=='development')||(state.status==='development'&&p.state==='development')));
  const visible = state.expanded || search ? matches : matches.slice(0,6);
  document.querySelectorAll('[data-family]').forEach(button => {
    const active = button.dataset.family===state.family;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  if (state.family==='xbox') {
    grid.innerHTML = `<div class="empty-state xbox">${icon('xbox')}<p class="eyebrow">XBOX · POR ANUNCIAR</p><h3>La próxima pantalla está por escribirse.</h3><p>La familia Xbox también tiene su lugar aquí. Todavía no hay ports anunciados para estas consolas.</p><button class="button button-dark" type="button" data-reset-filters>Explorar la colección</button></div>`;
    summary.textContent='Xbox · A la espera de nuevos proyectos';
  } else if (!matches.length) {
    grid.innerHTML = `<div class="empty-state">${icon('search')}<h3>No encontramos esa consola.</h3><p>Prueba con otro nombre o cambia los filtros para explorar el resto de la colección.</p><button class="button button-dark" type="button" data-reset-filters>Restablecer filtros</button></div>`;
    summary.textContent='Sin resultados para estos filtros';
  } else {
    grid.innerHTML=visible.map(card).join('');
    summary.textContent=`${visible.length===matches.length?`${matches.length} ${matches.length===1?'consola':'consolas'}`:`Mostrando ${visible.length} de ${matches.length} consolas`} · ${state.family==='nintendo'?'Ports en desarrollo':state.family==='sony'?'La familia PlayStation':'Explora la colección'}`;
  }
  const canExpand = matches.length > visible.length;
  loadMore.hidden=!canExpand;
  loadMore.parentElement.hidden=!canExpand;
  loadMore.querySelector('span').textContent=`Ver los ${matches.length} ports`;
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setFamily(family, scroll=false) {
  state.family=family;
  state.expanded=false;
  state.status='all';
  state.search='';
  document.getElementById('status-filter').value='all';
  document.getElementById('search').value='';
  render();
  if(scroll) document.getElementById('catalogo').scrollIntoView({behavior:prefersReducedMotion()?'auto':'smooth'});
}

document.querySelectorAll('[data-family]').forEach(b=>b.addEventListener('click',()=>setFamily(b.dataset.family)));
document.querySelectorAll('[data-family-shortcut]').forEach(b=>b.addEventListener('click',()=>setFamily(b.dataset.familyShortcut,true)));
document.getElementById('search').addEventListener('input',event=>{state.search=event.target.value;state.expanded=false;render();});
document.getElementById('status-filter').addEventListener('change',event=>{state.status=event.target.value;state.expanded=false;render();});
loadMore.addEventListener('click',()=>{
  const previouslyShown = grid.querySelectorAll('.port-card').length;
  state.expanded=true;
  render();
  grid.querySelectorAll('.port-card')[previouslyShown]?.querySelector('button')?.focus({preventScroll:true});
});

/* ---------- Ficha de cada port ---------- */
const dialog=document.getElementById('port-dialog');
let previousFocus=null;
function openPort(id) {
  const p=ports.find(item=>item.id===id);
  if(!p) return;
  previousFocus=document.activeElement;
  const dev=p.state==='development';
  const label=dev?'En desarrollo':p.state==='preview'?'Versión preliminar':'Release disponible';
  const alt=p.id==='ps5'?'Captura en PC con perfil de PS5':`Captura del port de ${p.name}`;
  const visual=dev?`<div class="dialog-art" style="--card-bg:${p.color}">${consoleArt(p.id)}</div>`:shotImage(p.detailImage, `dialog-image${p.pixelated ? ' pixelated' : ''}`, alt, DIALOG_SIZES, false);
  document.getElementById('dialog-content').innerHTML=`${visual}<div class="dialog-main"><div class="dialog-label">${p.family==='sony'?'SONY / PLAYSTATION':'NINTENDO'}<span class="pill">${label}</span></div><div class="dialog-title-line">${sonyConsoleIcon(p)}<h2 id="dialog-title">Snoot Game · ${p.name}</h2></div><p class="dialog-description">${p.summary}</p><dl class="dialog-meta"><div><dt>Versión</dt><dd>${p.version||'En desarrollo'}</dd></div><div><dt>Plataforma</dt><dd>${p.type}</dd></div><div><dt>${dev?'Lanzamiento':'Formato'}</dt><dd>${p.format||'Sin fecha anunciada'}</dd></div><div><dt>${dev?'Descarga':'Idioma incluido'}</dt><dd>${dev?'Todavía no disponible':'Español'}</dd></div></dl>${dev?'<div class="dialog-section"><h3>El proyecto sigue tomando forma</h3><p>Cuando haya novedades, esta ficha tendrá capturas del port, información de compatibilidad y un enlace a su primera versión. Por ahora no hay un repositorio público enlazado.</p></div>':`<div class="dialog-section"><h3>Estado de validación</h3><p>${p.validation}</p></div><div class="dialog-section"><h3>Antes de comenzar</h3><p>${p.install}</p></div>${p.state==='preview'?'<div class="dialog-note">Esta versión de PS5 aún no se ha probado en la consola. Consulta las notas antes de descargarla.</div>':''}<div class="dialog-actions"><a class="button button-dark" href="${releaseUrl(p)}" target="_blank" rel="noopener noreferrer">${icon('disc')}Ver descargas</a><a class="button button-outline" href="${repository(p.slug)}" target="_blank" rel="noopener noreferrer">${icon('code')}Código fuente</a></div><p class="dialog-caption">Fuente: <a href="${releaseUrl(p)}" target="_blank" rel="noopener noreferrer">notas de la release ${p.version}</a>${p.id==='ps5'?' · Vista previa en PC.':''}${p.id==='pspgo'?' · PSP y PSP Go comparten paquete y capturas.':''}</p>`}</div>`;
  closeMenu();
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  document.body.classList.add('dialog-open');
  dialog.querySelector('.dialog-close').focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  const portButton=event.target.closest('[data-open-port]');
  if(portButton) openPort(portButton.dataset.openPort);
  if(event.target.closest('[data-reset-filters]')) setFamily('all');
});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
  if(event.target!==dialog) return;
  const bounds=dialog.getBoundingClientRect();
  if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom) dialog.close();
});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');previousFocus?.focus({preventScroll:true});});

/* ---------- Encabezado: menú en teléfonos y sección activa ---------- */
const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const mobileQuery = window.matchMedia('(max-width: 640px)');

function closeMenu(returnFocus=false) {
  if (!header.classList.contains('menu-open')) return;
  header.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded','false');
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener('click',()=>{
  const open = !header.classList.contains('menu-open');
  header.classList.toggle('menu-open',open);
  menuToggle.setAttribute('aria-expanded',String(open));
});
document.getElementById('header-panel').addEventListener('click',event=>{ if(event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown',event=>{ if(event.key==='Escape') closeMenu(true); });
document.addEventListener('click',event=>{ if(!header.contains(event.target)) closeMenu(); });
mobileQuery.addEventListener('change',()=>closeMenu());

// Marca en el menú la sección que se está leyendo. El catálogo es también la sección de inicio.
const navSections = navLinks.map(link => ({link, section: document.querySelector(link.hash)}));
let navFrame = 0;
function updateHeader() {
  navFrame = 0;
  header.classList.toggle('is-scrolled', window.scrollY > 8);
  const line = window.scrollY + header.offsetHeight + window.innerHeight * 0.3;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = navSections[0];
  for (const item of navSections) if (item.section.offsetTop <= line) current = item;
  if (atBottom) current = navSections[navSections.length - 1];
  for (const item of navSections) {
    if (item === current) item.link.setAttribute('aria-current','location');
    else item.link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',()=>{ if(!navFrame) navFrame = requestAnimationFrame(updateHeader); },{passive:true});
window.addEventListener('resize',()=>{ if(!navFrame) navFrame = requestAnimationFrame(updateHeader); });

render();
updateHeader();
