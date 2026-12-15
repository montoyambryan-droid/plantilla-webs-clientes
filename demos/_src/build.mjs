// Genera una landing estática por prospecto en demos/<slug>/ (index.html, styles.css, img/).
// Uso: node demos/_src/build.mjs [--lib /tmp/lib]
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitios } from './sitios.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const libArg = process.argv.indexOf('--lib');
const LIB = libArg > -1 ? process.argv[libArg + 1] : '/tmp/lib';
const prospectos = JSON.parse(readFileSync(join(here, 'prospectos.json'), 'utf8'));
const baseCss = readFileSync(join(here, 'base.css'), 'utf8');

// Índice de fotos descargadas (photos.mjs fetch) con sus créditos.
const REMOTE = process.argv.includes('--remote');
const OUT = REMOTE ? '/tmp/deploy' : root;
const urls = {};
for (const t of readdirSync('/tmp/ph')) {
  const fj = join('/tmp/ph', t, '.taste-skill/found.json');
  if (existsSync(fj)) for (const p of JSON.parse(readFileSync(fj, 'utf8')).photos) urls[p.id] = p;
}
const fotos = {};
for (const t of readdirSync(LIB)) {
  const cj = join(LIB, t, 'assets/img/credits.json');
  if (!existsSync(cj)) continue;
  for (const p of JSON.parse(readFileSync(cj, 'utf8')).photos) fotos[p.id] = { ...p, dir: join(LIB, t, 'assets/img') };
}

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const digits = (s) => s.replace(/\D/g, '');

function telHref(tel) {
  const d = digits(tel);
  if (tel.trim().startsWith('+')) return '+' + d;
  if (tel.trim().startsWith('(044)')) return '+5144' + d.slice(3);
  return '+51' + d;
}

const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.1c0-1.5-.5-2.8-1.5-3.7-1-1-2.2-1.4-3.7-1.5H8.2C6.7 3 5.4 3.4 4.5 4.4 3.5 5.3 3 6.6 3 8.1v7.8c0 1.5.5 2.8 1.5 3.7 1 1 2.2 1.4 3.7 1.5h7.6c1.5 0 2.8-.5 3.7-1.5 1-1 1.4-2.2 1.5-3.7V8.1Zm-2 9.6a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 17.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5.4c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 7.1c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3Z"/></svg>',
  tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3h-3v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.5a5.8 5.8 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3A4.3 4.3 0 0 1 16.6 3Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 17.3 6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18v14H3V5Zm2 2v.5l7 4.6 7-4.6V7H5Zm14 2.9-7 4.6-7-4.6V17h14V9.9Z"/></svg>',
};

const SPRITE = '<svg xmlns="http://www.w3.org/2000/svg">' + Object.entries(ICON).map(([k, v]) => v.replace('<svg viewBox="0 0 24 24" aria-hidden="true">', `<symbol id="${k}" viewBox="0 0 24 24">`).replace('</svg>', '</symbol>')).join('') + '</svg>';
for (const k of Object.keys(ICON)) ICON[k] = `<svg aria-hidden="true"><use href="icons.svg#${k}"/></svg>`;

function img(id, { alt, sizes = '(max-width: 760px) 100vw, 50vw', eager = false, cls = '' } = {}) {
  const p = fotos[id];
  if (!p) throw new Error('foto no descargada: ' + id);
  const big = existsSync(join(p.dir, `photo-${id}-1280.webp`)) ? 1920 : 1280;
  const fileOf = (w) => (w === big ? `photo-${id}.webp` : `photo-${id}-${w}.webp`);
  const sizesAvail = [500, 960, 1280, 1920].filter((w) => w <= big && existsSync(join(p.dir, fileOf(w))));
  const name = (w) => {
    if (!REMOTE) return 'img/' + fileOf(w);
    const u = urls[id];
    if (!u) throw new Error('sin url remota: ' + id);
    if (w >= u.width) return u.url;
    const m = u.url.match(/\/commons\/(.\/..)\/([^/?]+)/);
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${m[1]}/${m[2]}/${w}px-${m[2]}`;
  };
  const srcset = sizesAvail.map((w) => `${name(w)} ${w}w`).join(', ');
  const largest = sizesAvail.at(-1);
  if (REMOTE) { const w = sizes === '100vw' ? largest : Math.min(largest, 960); return `<img class="${cls}" src="${name(w)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`; }
  return `<img class="${cls}" src="${name(largest)}" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-source="stand-in">`;
}

function autor(by) {
  const t = by.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const m = t.match(/by (.+?) on /);
  return (m ? m[1] : t).split(/[,(]/)[0].trim();
}

function copiarFotos(ids, dest) {
  mkdirSync(join(dest, 'img'), { recursive: true });
  for (const id of ids) {
    const p = fotos[id];
    for (const f of p.files) if (existsSync(join(p.dir, f))) copyFileSync(join(p.dir, f), join(dest, 'img', f));
  }
}

function rating(r) {
  const v = parseFloat(r.replace(',', '.'));
  const row = '★★★★★';
  return `<span class="stars__bg">${row}</span><span class="stars__fg" style="width:${Math.round((v / 5) * 100)}%">${row}</span>`;
}

const ALT_EXTRA = {
  f112242866: 'Perro blanco junto a una veterinaria con estetoscopio',
  f68608952: 'Gato atigrado de ojos azules',
  f199649566: 'Equipos de análisis de laboratorio veterinario',
  f84420303: 'Golden retriever descansando sobre una alfombra',
  f196715621: 'Sala de tratamiento dental iluminada',
  f54234784: 'Instrumental dental ordenado en una bandeja',
  f137407235: 'Sillón dental azul',
  f52914909: 'Peluquera cepillando a un perro en la mesa de grooming',
  f19608349: 'Playa de Huanchaco con el cerro al fondo',
  f60007827: 'Golden retriever sentado entre plantas',
  f98985589: 'Cachorro de golden retriever descansando',
  f184752527: 'Gato gris echado en el pasto',
  f199649577: 'Sala de procedimientos de una clínica veterinaria',
  f199649557: 'Perro bulldog francés en la mesa de examen',
  f15511775: 'Gato atigrado plateado de ojos ámbar',
  f199649569: 'Microscopio en un carrito de laboratorio',
  f194443103: 'Perro negro sentado en el jardín',
  f73471816: 'Gato atigrado mirando de frente',
  f7638456: 'Gatito negro echado',
  f83124698: 'Lentes de montura dorada y redonda',
  f159536703: 'Lentes de sol en forma de corazón',
  f199649562: 'Veterinaria examinando a un gato naranja',
  f169774582: 'Primer plano del rostro de un gato blanco y negro',
  f94885224: 'Gatito pequeño en las manos de una persona',
  f194387633: 'Niña dibujando en una pizarra rodeada de juguetes',
  f192224413: 'Manos de niños jugando con arena y juguetes',
  f203273537: 'Mano sosteniendo un bloque amarillo de juguete',
  f97036893: 'Fisioterapeuta guiando un ejercicio con pelota',
  f16699811: 'Terapia manual sobre el hombro',
  f104570990: 'Equipos de rehabilitación y caminadora',
  f19002220: 'Golden retriever echado en el pasto',
  f147230400: 'Gato naranja jugando con una pelota',
  f85841020: 'Gato negro caminando sobre una mesa',
  f126144013: 'Gatito durmiendo boca arriba',
  f112642543: 'Gato gris durmiendo sobre una silla',
  f79967029: 'Cirugía veterinaria en un gato',
};

function build(s) {
  const p = prospectos.find((x) => Number(x['N°']) === s.n);
  const dest = join(OUT, s.slug);
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  // Páginas rediseñadas a mano (p. ej. con la marca del cliente): se copian tal cual.
  const custom = join(dirname(fileURLToPath(import.meta.url)), 'custom', `${s.slug}.html`);
  if (existsSync(custom)) {
    copyFileSync(custom, join(dest, 'index.html'));
    // Las páginas del formato "marca" (generadas con marca.mjs) comparten hoja de estilos e iconos.
    if (readFileSync(custom, 'utf8').includes('marca.css')) {
      for (const f of ['marca.css', 'marca.svg']) copyFileSync(join(dirname(fileURLToPath(import.meta.url)), 'marca', f), join(dest, f));
    }
    return s;
  }
  const nombre = p.Negocio;
  const tel = p['Teléfono'];
  const wa = p.WhatsApp ? `${p.WhatsApp}?text=${encodeURIComponent(`Hola ${s.corto}, quisiera información y agendar una cita.`)}` : '';
  const telLink = `tel:${telHref(tel)}`;
  const ctaLabel = s.cta || (wa ? 'Agendar por WhatsApp' : 'Llamar para agendar');
  const primary = wa
    ? `<a class="btn btn--primary" href="${esc(wa)}" target="_blank" rel="noopener">${ICON.wa}<span>${esc(ctaLabel)}</span></a>`
    : `<a class="btn btn--primary" href="${telLink}">${ICON.tel}<span>${esc(ctaLabel)}</span></a>`;
  const secondary = wa ? `<a class="btn btn--ghost" href="${telLink}">${ICON.tel}<span>${esc(tel)}</span></a>` : '';
  const direccion = p['Dirección'] && p['Dirección'] !== 'Trujillo' ? p['Dirección'] : '';
  const mapsQuery = encodeURIComponent(`${nombre}, ${direccion || p.Distrito + ', La Libertad, Perú'}`);
  const mapSrc = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
  const ficha = p['Ficha en Google Maps'];
  const redes = [
    p.Facebook && ['Facebook', p.Facebook, ICON.fb],
    p.Instagram && ['Instagram', p.Instagram, ICON.ig],
    p.TikTok && ['TikTok', p.TikTok, ICON.tt],
  ].filter(Boolean);
  const redesHtml = redes.map(([n, u, i]) => `<a class="social" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n} de ${esc(s.corto)}">${i}<span>${n}</span></a>`).join('');
  const seguidores = p['Seguidores FB'] ? `<p class="reviews__extra">${esc(p['Seguidores FB'])} seguidores en Facebook</p>` : '';
  const ids = [s.fotos.hero, ...s.fotos.extra];
  if (!REMOTE) copiarFotos(ids, dest);
  const ex = s.fotos.extra;
  const alt = (id) => ALT_EXTRA[id] || '';

  const rat = `<a class="rating" href="${esc(ficha)}" target="_blank" rel="noopener"><span class="stars" role="img" aria-label="${esc(p.Rating)} de 5 estrellas">${rating(p.Rating)}</span><strong>${esc(p.Rating)}</strong><span>· ${esc(p['N° reseñas'])} reseñas en Google</span></a>`;

  const heroText = `
      <p class="kicker" data-enter>${esc(s.kicker)}</p>
      <h1 data-enter>${s.titulo}</h1>
      <p class="lede" data-enter>${esc(s.bajada)}</p>
      <div class="actions" data-enter>${primary}${secondary}</div>
      <div data-enter>${rat}</div>`;

  let hero;
  if (s.layout === 'split') {
    hero = `<section class="hero hero--split${s.flip ? ' is-flipped' : ''}"><div class="wrap hero__grid"><div class="hero__text">${heroText}</div><figure class="hero__media" data-enter>${img(s.fotos.hero, { alt: s.altHero, eager: true })}</figure></div></section>`;
  } else if (s.layout === 'full') {
    hero = `<section class="hero hero--full"><figure class="hero__band" data-enter>${img(s.fotos.hero, { alt: s.altHero, eager: true, sizes: '100vw' })}</figure><div class="wrap hero__grid"><div class="hero__head"><p class="kicker" data-enter>${esc(s.kicker)}</p><h1 data-enter>${s.titulo}</h1></div><div class="hero__side"><p class="lede" data-enter>${esc(s.bajada)}</p><div class="actions" data-enter>${primary}${secondary}</div><div data-enter>${rat}</div></div></div></section>`;
  } else if (s.layout === 'type') {
    hero = `<section class="hero hero--type"><div class="wrap"><p class="kicker" data-enter>${esc(s.kicker)}</p><h1 data-enter>${s.titulo}</h1><div class="hero__row"><figure class="hero__media" data-enter>${img(s.fotos.hero, { alt: s.altHero, eager: true, sizes: '(max-width: 760px) 100vw, 60vw' })}</figure><div class="hero__side"><p class="lede" data-enter>${esc(s.bajada)}</p><div class="actions" data-enter>${primary}${secondary}</div><div data-enter>${rat}</div></div></div></div></section>`;
  } else {
    hero = `<section class="hero hero--editorial"><div class="wrap hero__grid"><div class="hero__text">${heroText}</div><figure class="hero__media" data-enter>${img(s.fotos.hero, { alt: s.altHero, eager: true })}</figure></div></section>`;
  }

  const servicios = `<section class="services" id="servicios"><div class="wrap services__grid">
      <div class="services__head"><h2>${esc(s.serviciosTitulo)}</h2><p class="note">Servicios referenciales del rubro: se ajustan con ${esc(s.corto)} antes de publicar.</p>${ex[0] ? `<figure class="services__media">${img(ex[0], { alt: alt(ex[0]), sizes: '(max-width: 760px) 100vw, 40vw' })}</figure>` : ''}</div>
      <ol class="services__list">${s.servicios.map(([t, d], i) => `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
    </div></section>`;

  const galeria = ex.length > 1 ? `<section class="gallery" aria-label="Fotos"><div class="wrap gallery__grid g${Math.min(ex.length - 1, 3)}">${ex.slice(1, 4).map((id) => `<figure>${img(id, { alt: alt(id), sizes: '(max-width: 760px) 100vw, 33vw' })}</figure>`).join('')}</div></section>` : '';

  const reseñas = `<section class="reviews" id="resenas"><div class="wrap reviews__grid">
      <div class="reviews__score"><span class="big">${esc(p.Rating)}</span><span class="stars" role="img" aria-label="${esc(p.Rating)} de 5 estrellas">${rating(p.Rating)}</span></div>
      <div class="reviews__text"><h2>${esc(p['N° reseñas'])} personas ya nos calificaron en Google.</h2>
        <p>Lee lo que dicen quienes ya nos visitaron y deja tu opinión después de tu cita.</p>${seguidores}
        <a class="link" href="${esc(ficha)}" target="_blank" rel="noopener">Leer las reseñas en Google Maps</a></div>
    </div></section>`;

  const correo = p.Correo ? `<a class="contact__line" href="mailto:${esc(p.Correo)}">${ICON.mail}<span>${esc(p.Correo)}</span></a>` : '';
  const ubicacion = `<section class="visit" id="ubicacion"><div class="wrap visit__grid">
      <div class="visit__text"><h2>Visítanos</h2>
        <p class="address">${direccion ? esc(direccion.replace(/, (Trujillo|Huanchaco|Víctor Larco Herrera)$/, '')) : esc(p.Distrito)}</p>
        <p class="district">${esc(p.Distrito === 'Trujillo' ? 'Trujillo, La Libertad' : p.Distrito + ', Trujillo')}</p>
        <dl class="facts"><div><dt>Horario</dt><dd>[Por confirmar con el negocio]</dd></div><div><dt>Teléfono</dt><dd><a href="${telLink}">${esc(tel)}</a></dd></div></dl>
        <div class="actions"><a class="btn btn--ghost" href="${esc(ficha)}" target="_blank" rel="noopener">${ICON.pin}<span>Cómo llegar</span></a></div>
      </div>
      <div class="visit__map"><iframe title="Mapa de ${esc(nombre)}" src="${esc(mapSrc)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div></section>`;

  const cierre = `<section class="closing" id="contacto"><div class="wrap closing__grid">
      <h2>${s.n === 9 ? '¿Quieres conocer el nido?' : '¿Agendamos tu cita?'}</h2>
      <div><div class="actions">${primary}${secondary}</div>${correo}<div class="socials">${redesHtml}</div></div>
    </div></section>`;

  const creditos = ids.map((id) => {
    const f = fotos[id];
    return `<a href="${esc(f.page)}" target="_blank" rel="noopener">${esc(autor(f.by))}</a> (${esc(f.licence)})`;
  }).join(', ');

  const mobileBar = `<nav class="mbar" aria-label="Contacto rápido">${wa ? `<a href="${esc(wa)}" target="_blank" rel="noopener">${ICON.wa}<span>WhatsApp</span></a>` : ''}<a href="${telLink}">${ICON.tel}<span>Llamar</span></a></nav>`;

  const c = s.color;
  const vars = `:root{--bg:${c.bg};--surface:${c.surface};--ink:${c.ink};--muted:${c.muted};--accent:${c.accent};--accent-ink:${c.accentInk};--line:${c.line};--pop:${c.pop || c.accent};--radius:${s.radio};--btn-radius:${s.radioBtn || s.radio};--display:'${s.fuentes.display}',Georgia,serif;--body:'${s.fuentes.body}',system-ui,sans-serif;--display-w:${s.fuentes.displayW};--display-stretch:${s.displayStretch || '100%'}}`;

  const html = `<!doctype html>
<html lang="es-PE" data-layout="${s.layout}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(nombre)} · ${esc(p.Rubro)} en ${esc(p.Distrito)}</title>
<meta name="description" content="${esc(s.bajada)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="${c.bg}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${s.fuentes.url}&display=swap">
<link rel="stylesheet" href="styles.css">
<style>${vars}.stars{font:1.1rem/1 system-ui,sans-serif;letter-spacing:.06em}.reviews .stars{font-size:1.75rem}</style>
</head>
<body>
<p class="ribbon"><span class="r-long">Propuesta de web para ${esc(s.corto)} · versión demo</span><span class="r-short">Versión demo</span></p>
<header class="top"><div class="wrap top__bar">
  <a class="brand" href="#">${esc(s.corto)}</a>
  <nav class="top__nav" aria-label="Secciones"><a href="#servicios">Servicios</a><a href="#resenas">Reseñas</a><a href="#ubicacion">Ubicación</a></nav>
  ${wa ? `<a class="btn btn--small" href="${esc(wa)}" target="_blank" rel="noopener">${ICON.wa}<span>WhatsApp</span></a>` : `<a class="btn btn--small" href="${telLink}">${ICON.tel}<span>Llamar</span></a>`}
</div></header>
<main>
${hero}
${servicios}
${galeria}
${reseñas}
${ubicacion}
${cierre}
</main>
<footer class="foot"><div class="wrap foot__grid">
  <p class="brand">${esc(s.corto)}</p>
  <p>${esc(nombre)} · ${esc(direccion || p.Distrito)}</p>
  <p class="small">Demo de propuesta, no es la web oficial del negocio. Servicios y horarios referenciales. Fotos de referencia (Wikimedia Commons): ${creditos}.</p>
</div></footer>
${mobileBar}
<script>
document.documentElement.classList.add('js');
requestAnimationFrame(()=>document.documentElement.classList.add('ready'));
</script>
</body>
</html>
`;
  writeFileSync(join(dest, 'index.html'), REMOTE ? html.replace(/\n\s*/g, '\n') : html);
  writeFileSync(join(dest, 'styles.css'), REMOTE ? baseCss.replace(/\/\*[^*]*\*\//g, '').replace(/\n+/g, '') : baseCss);
  writeFileSync(join(dest, 'icons.svg'), SPRITE);
  return { slug: s.slug, nombre };
}

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
for (const s of sitios) if (!only || only.split(',').includes(s.slug)) console.log('ok', build(s).slug);
