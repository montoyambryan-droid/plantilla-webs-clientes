// Genera las demos en el formato "marca" (el de CliniPets y Animal Center): selector de servicios que
// abre WhatsApp, dos bandas destacadas, pasos, ubicación con mapa, reseñas y barra fija en el celular.
// Escribe custom/<slug>.html; luego build.mjs las copia a demos/<slug>/ junto con marca.css y marca.svg.
// La paleta de cada negocio está en MARCAS[slug].pal: cambiarla aquí y volver a generar.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitios } from './sitios.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const filas = JSON.parse(readFileSync(join(here, 'prospectos.json'), 'utf8'));
const fotosRemotas = JSON.parse(readFileSync(join(here, 'fotos-remotas.json'), 'utf8'));

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ico = (id, cls = 'i') => `<svg class="${cls}" aria-hidden="true"><use href="marca.svg#${id}"/></svg>`;
const ext = 'target="_blank" rel="noopener"';

// Pasos y bandas por rubro. {corto}, {dir} se reemplazan por los datos del negocio.
const RUBROS = {
  vet: {
    pasos: [['Escríbenos', 'Por WhatsApp o llamada, cuéntanos qué necesita tu mascota.'], ['Elige el día', 'Te damos los horarios libres y separas el que te acomode.'], ['Te esperamos', 'En {dir}. Si es su primera visita, trae su carné de vacunas.']],
    bandas: [
      { foto: 1, tag: 'Prevención', eyebrow: 'Vacunas', h2: 'Sus vacunas al día lo protegen todo el año.', p: 'Revisamos su carné y te decimos qué le toca y cuándo, desde cachorro hasta adulto.', checks: ['Vacunas para perros y gatos', 'Desparasitación según su peso', 'Recordatorio de la próxima dosis'], cta: 'Revisar sus vacunas', msg: 'quiero revisar las vacunas de mi mascota.' },
      { foto: 2, tag: 'Gatos también', eyebrow: 'Perros y gatos', h2: 'Cada paciente, a su ritmo.', p: 'Un gato no se atiende igual que un perro. Cuéntanos cómo es el tuyo y preparamos su visita.', chips: ['Perros', 'Gatos', 'Cachorros', 'Mascotas mayores'], cta: 'Consultar por mi mascota', msg: 'quiero hacer una consulta por mi mascota.' },
    ],
    cierre: ['¿Agendamos <em>su cita?</em>', 'Escríbenos y te respondemos por WhatsApp con los horarios disponibles.'],
  },
  dental: {
    pasos: [['Escríbenos', 'Cuéntanos qué te molesta o qué tratamiento te interesa.'], ['Tu evaluación', 'Revisamos tu boca y te explicamos las opciones con su costo.'], ['Tu plan', 'Empiezas el tratamiento en {dir}, con fechas claras.']],
    bandas: [
      { foto: 1, tag: 'Evaluación', eyebrow: 'Primera cita', h2: 'Antes de cualquier tratamiento, un buen diagnóstico.', p: 'En la evaluación revisamos dientes y encías y te proponemos un plan por etapas, sin sorpresas.', checks: ['Revisión de dientes y encías', 'Plan de tratamiento explicado', 'Presupuesto antes de empezar'], cta: 'Reservar mi evaluación', msg: 'quiero reservar una evaluación.' },
      { foto: 2, tag: 'Tratamientos', eyebrow: 'Estética y ortodoncia', h2: 'Una sonrisa que te guste ver.', p: 'Pregúntanos por el tratamiento que tienes en mente y te contamos cómo sería en tu caso.', chips: ['Ortodoncia', 'Blanqueamiento', 'Implantes', 'Endodoncia', 'Limpieza'], cta: 'Consultar un tratamiento', msg: 'quiero información sobre un tratamiento.' },
    ],
    cierre: ['¿Reservamos <em>tu evaluación?</em>', 'Escríbenos por WhatsApp y te damos los horarios libres de esta semana.'],
  },
  optica: {
    pasos: [['Escríbenos', 'Cuéntanos si necesitas examen, lentes nuevos o un ajuste.'], ['Examen y elección', 'Medimos tu vista y eliges la montura en {dir}.'], ['Recoge tus lentes', 'Te avisamos por WhatsApp cuando estén listos.']],
    bandas: [
      { foto: 1, tag: 'Examen visual', eyebrow: 'Tu medida', h2: 'Primero medimos bien. Después eliges.', p: 'Un examen visual te dice qué medida necesitas para leer, manejar o trabajar frente a la pantalla.', checks: ['Examen visual', 'Monofocales, bifocales y progresivos', 'Asesoría para elegir la montura'], cta: 'Separar mi examen', msg: 'quiero separar un examen visual.' },
      { foto: 2, tag: 'Lentes de sol', eyebrow: 'Monturas', h2: 'Lentes que dan ganas de usar.', p: 'Monturas para cada rostro y presupuesto, también lentes de sol con tu medida.', chips: ['Monturas', 'Lentes de sol', 'Lentes de contacto', 'Ajuste y reparación'], cta: 'Ver modelos por WhatsApp', msg: 'quiero ver modelos de monturas.' },
    ],
    cierre: ['¿Vemos <em>tu medida?</em>', 'Escríbenos por WhatsApp y separa tu examen visual.'],
  },
  gatos: {
    pasos: [['Llámanos', 'Cuéntanos cómo está tu gato y qué necesita.'], ['Elige el día', 'Separamos una hora tranquila para su visita.'], ['Llega en su transportadora', 'Así viaja más seguro y llega con menos estrés.']],
    bandas: [
      { foto: 1, tag: 'Solo gatos', eyebrow: 'Consulta felina', h2: 'Menos estrés, mejor diagnóstico.', p: 'Un gato tranquilo se deja revisar mejor. Por eso la consulta va a su ritmo, sin apuros.', checks: ['Revisión completa a su ritmo', 'Vacunas y desparasitación', 'Chequeo para gatos mayores'], cta: 'Agendar su consulta', msg: 'quiero agendar una consulta para mi gato.' },
      { foto: 2, tag: 'Gatitos', eyebrow: 'Primeros meses', h2: '¿Llegó un gatito a casa?', p: 'Te ayudamos con sus primeras vacunas, la desparasitación y lo que necesita saber la familia.', chips: ['Primeras vacunas', 'Desparasitación', 'Esterilización', 'Nutrición'], cta: 'Preguntar por su primera visita', msg: 'tengo un gatito y quiero su primera consulta.' },
    ],
    cierre: ['¿Agendamos la visita <em>de tu gato?</em>', 'Llámanos y separamos una hora tranquila para él.'],
  },
  cuna: {
    pasos: [['Llámanos', 'Cuéntanos la edad de tu hijo o hija y tus dudas.'], ['Visita el local', 'Conoce las aulas y al equipo en {dir}.'], ['Separa su vacante', 'Te explicamos los requisitos de matrícula.']],
    bandas: [
      { foto: 1, tag: 'Aprender jugando', eyebrow: 'Día a día', h2: 'Juego, rutinas y mucho cariño.', p: 'Cada día combina juego, arte y movimiento para que aprendan a su ritmo.', checks: ['Estimulación temprana', 'Psicomotricidad', 'Arte y música'], cta: 'Llamar para más información', msg: '' },
      { foto: 2, tag: 'Visítanos', eyebrow: 'Conócenos', h2: 'Ven a conocer el local antes de decidir.', p: 'Agenda una visita y resolvemos tus preguntas en persona.', chips: ['Cuna', 'Jardín', 'Estimulación temprana'], cta: 'Agendar visita', msg: '' },
    ],
    cierre: ['¿Agendamos <em>tu visita?</em>', 'Llámanos y coordinamos el día para que conozcas el local.'],
  },
  fisio: {
    pasos: [['Escríbenos', 'Cuéntanos qué te duele o de qué te estás recuperando.'], ['Evaluación', 'Vemos tu caso y armamos un plan de sesiones.'], ['Tus sesiones', 'En {dir}, con ejercicios para seguir en casa.']],
    bandas: [
      { foto: 1, tag: 'Ejercicio guiado', eyebrow: 'Tu plan', h2: 'Un plan hecho para tu lesión.', p: 'Evaluamos cómo te mueves y armamos sesiones con ejercicios que puedes seguir en casa.', checks: ['Evaluación inicial', 'Plan de sesiones', 'Ejercicios para casa'], cta: 'Reservar mi evaluación', msg: 'quiero reservar una evaluación.' },
      { foto: 2, tag: 'Terapia manual', eyebrow: 'Dolor y lesiones', h2: 'Para la espalda, la rodilla o el hombro.', p: 'Pregúntanos por tu caso y te decimos cómo podemos ayudarte.', chips: ['Columna', 'Lesiones deportivas', 'Posoperatorio', 'Terapia manual', 'Agentes físicos'], cta: 'Consultar mi caso', msg: 'quiero consultar por mi caso.' },
    ],
    cierre: ['¿Empezamos <em>tu recuperación?</em>', 'Escríbenos por WhatsApp y reserva tu evaluación.'],
  },
};

// Paletas provisionales, tomadas de los colores actuales de cada demo (se cambian al confirmar sus redes).
// c1 oscuro de marca, c2 color principal, acc botón principal, t1/t2 tintes claros.
const MARCAS = {
  'veterhouse': { rubro: 'vet', tema: 'dark', logo: 'house', pal: { c1: '#3a1d10', c2: '#b4532a', acc: '#f4b740', accD: '#c98a17', accInk: '#2b1d14', t1: '#fbf2e7', t2: '#efdcc7', ink: '#2b1d14', ink2: '#5e4a3d' },
    fuentes: ['Fraunces', 'Figtree', 'family=Fraunces:opsz,wght@9..144,700&family=Figtree:wght@400;600;700;800', '700'],
    h1: 'Una casa para la salud de <em>tu mascota.</em>', iconos: ['steth', 'syringe', 'scalpel', 'flask', 'bath', 'bag'] },
  'perfect-smile': { rubro: 'dental', tema: 'light', logo: 'tooth', pal: { c1: '#0b3a36', c2: '#0f6b63', acc: '#ffcf5c', accD: '#d9a52b', accInk: '#0b3a36', t1: '#eef7f4', t2: '#d3e8e2', ink: '#0f2a2e', ink2: '#45605f' },
    fuentes: ['Instrument Serif', 'Manrope', 'family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;600;700;800', '400'],
    h1: 'Sonríe sin <em>pensarlo dos veces.</em>', iconos: ['sparkle', 'brace', 'smile', 'implant', 'root', 'tooth'] },
  'wimavet': { rubro: 'vet', tema: 'dark', logo: 'paw', pal: { c1: '#0a3a40', c2: '#0e7c86', acc: '#ffb84d', accD: '#d98d1a', accInk: '#13302f', t1: '#ecf6f5', t2: '#cfe5e3', ink: '#13302f', ink2: '#45605e' },
    fuentes: ['Bricolage Grotesque', 'Karla', 'family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Karla:wght@400;600;700;800', '800'],
    h1: 'Sale del spa oliendo a limpio. <em>Y sano.</em>', iconos: ['bath', 'scissors', 'steth', 'syringe', 'scalpel', 'bag'],
    bandas: [
      { foto: 1, tag: 'Spa canino', eyebrow: 'Baño y peluquería', h2: 'Baño, corte y uñas en una sola visita.', p: 'Productos según su tipo de pelo y piel, y un corte de raza o a tu gusto.', checks: ['Baño medicado o de rutina', 'Corte de raza o a gusto', 'Uñas y limpieza de oídos'], cta: 'Reservar su baño', msg: 'quiero reservar un baño para mi perro.' },
      { foto: 2, tag: 'Huanchaco', eyebrow: 'Ubicación', h2: 'A pasos del mar, en Av. Túpac Amaru.', p: 'Después de la playa, un buen baño. Y si algo no anda bien, la consulta está en el mismo lugar.', chips: ['Spa canino', 'Consulta', 'Vacunas', 'Tienda'], cta: 'Cómo llegar', maps: true },
    ] },
  'mi-mascota': { rubro: 'vet', tema: 'light', logo: 'heart', pal: { c1: '#123a22', c2: '#1f6b3a', acc: '#f2c230', accD: '#c99a12', accInk: '#14301f', t1: '#f4f8ef', t2: '#dbe8d3', ink: '#14301f', ink2: '#4c5f50' },
    fuentes: ['Archivo', 'Archivo', 'family=Archivo:wdth,wght@75..100,400;75..100,600;75..100,800;75..100,900', '900'],
    h1: 'Medicina veterinaria para <em>la familia trujillana.</em>', iconos: ['steth', 'syringe', 'scalpel', 'flask', 'bath', 'bag'] },
  'vision-lab': { rubro: 'optica', tema: 'light', logo: 'glasses', pal: { c1: '#0c1a4d', c2: '#1d3fbf', acc: '#ffd23f', accD: '#d4a90f', accInk: '#0c1a4d', t1: '#f1f3fb', t2: '#d9def3', ink: '#111827', ink2: '#4a5068' },
    fuentes: ['Cormorant Garamond', 'Karla', 'family=Cormorant+Garamond:ital,wght@0,700;1,700&family=Karla:wght@400;600;700;800', '700'],
    h1: 'Ver bien, <em>verse mejor.</em>', iconos: ['eye', 'lens', 'frame', 'sun', 'glasses', 'wrench'] },
  'clinicat': { rubro: 'gatos', tema: 'dark', logo: 'cat', pal: { c1: '#40121f', c2: '#9a3b52', acc: '#ffb8a1', accD: '#e08a6f', accInk: '#40121f', t1: '#fbf1ee', t2: '#efd9d2', ink: '#2a2023', ink2: '#685a5d' },
    fuentes: ['Young Serif', 'Nunito Sans', 'family=Young+Serif&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700;6..12,800', '400'],
    h1: 'Una clínica que <em>habla gato.</em>', iconos: ['cat', 'syringe', 'heart', 'flask', 'smile', 'bag'] },
  'cuna-jardin-california': { rubro: 'cuna', tema: 'light', logo: 'star', pal: { c1: '#1b2a66', c2: '#2a63c9', acc: '#ffc53d', accD: '#d99c12', accInk: '#1d2b4a', t1: '#fff8e8', t2: '#f3e4bd', ink: '#1d2b4a', ink2: '#55607a' },
    fuentes: ['Fredoka', 'Nunito', 'family=Fredoka:wght@600;700&family=Nunito:wght@400;700;800', '700'],
    h1: 'Sus primeros años, <em>en buenas manos.</em>', iconos: ['baby', 'block', 'star', 'run', 'palette', 'chat'] },
  'artrocentro': { rubro: 'fisio', tema: 'dark', logo: 'spine', pal: { c1: '#08263a', c2: '#0d5c8c', acc: '#b5d334', accD: '#8aa61a', accInk: '#0d1f2b', t1: '#eef3f6', t2: '#d3dfe6', ink: '#0d1f2b', ink2: '#4a5b66' },
    fuentes: ['Barlow Condensed', 'Barlow', 'family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;600;700;800', '800'],
    h1: 'Vuelve a moverte <em>sin dolor.</em>', iconos: ['run', 'bolt', 'spine', 'knee', 'hand', 'wave'] },
  'mr-guau': { rubro: 'vet', tema: 'dark', logo: 'paw', pal: { c1: '#1b2540', c2: '#b8332b', acc: '#f0b93a', accD: '#c48f16', accInk: '#1b2540', t1: '#faf4ea', t2: '#ecdfc6', ink: '#1b2540', ink2: '#56607a' },
    hero: 'radial-gradient(90% 80% at 95% 0%,rgba(184,51,43,.55),transparent 60%),linear-gradient(160deg,#25325a,#1b2540 70%)',
    fuentes: ['Abril Fatface', 'Work Sans', 'family=Abril+Fatface&family=Work+Sans:wght@400;600;700;800', '400'],
    h1: 'Atención de primera para <em>el señor de la casa.</em>', iconos: ['steth', 'syringe', 'scalpel', 'flask', 'bath', 'bag'] },
  'veterinaria-canes': { rubro: 'vet', tema: 'dark', logo: 'paw', pal: { c1: '#141414', c2: '#2f7d32', acc: '#c6f05a', accD: '#93bf2a', accInk: '#121212', t1: '#f1f5ea', t2: '#dbe5cc', ink: '#121212', ink2: '#4f5249' },
    hero: 'radial-gradient(90% 80% at 95% 0%,rgba(47,125,50,.75),transparent 60%),linear-gradient(160deg,#1f2a1f,#121212 70%)',
    fuentes: ['Anton', 'Work Sans', 'family=Anton&family=Work+Sans:wght@400;600;700;800', '400'],
    h1: 'Tu perro corre feliz. <em>Nosotros lo cuidamos.</em>', iconos: ['steth', 'syringe', 'scalpel', 'flask', 'bath', 'bag'] },
};

const telHref = (t) => 'tel:' + (t.startsWith('+') ? t.replace(/[^\d+]/g, '') : '+51' + t.replace(/\D/g, '').replace(/^0/, ''));
const telCorto = (t) => t.replace(/^\+51\s*/, '');

function pagina(s) {
  const m = MARCAS[s.slug];
  const r = filas.find((f) => f['N°'] === String(s.n));
  const R = RUBROS[m.rubro];
  const fotos = fotosRemotas[s.slug].fotos;
  const nombre = r.Negocio;
  const dir = r.Dirección;
  const wa = (r.WhatsApp || '').replace('https://wa.me/', '');
  const tel = r.Teléfono;
  const contacto = (msg) => wa
    ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hola ${s.corto}, ${msg}`)}`
    : telHref(tel);
  const verbo = wa ? 'Escríbenos' : 'Llámanos';
  const ctaTxt = s.cta || (m.rubro === 'dental' || m.rubro === 'fisio' ? 'Reservar evaluación' : m.rubro === 'optica' ? 'Separar examen' : 'Agendar cita');
  const msgCita = m.rubro === 'vet' ? 'quiero agendar una cita para mi mascota.' : m.rubro === 'dental' || m.rubro === 'fisio' ? 'quiero reservar una evaluación.' : m.rubro === 'optica' ? 'quiero separar un examen visual.' : 'quiero agendar una cita.';
  const cta = contacto(msgCita);
  const ctaIco = wa ? 'wa' : 'tel';
  const btn = (cls, href, txt, icon = ctaIco) => `<a class="btn ${cls}" href="${esc(href)}"${href.startsWith('http') ? ' ' + ext : ''}>${ico(icon)}${txt}</a>`;
  const maps = r['Ficha en Google Maps'];
  const rating = r.Rating;
  const reseñas = r['N° reseñas'];
  const lleno = Math.round(parseFloat(rating.replace(',', '.')));
  const estrellas = '★'.repeat(lleno) + '☆'.repeat(5 - lleno);
  const P = m.pal;
  const radio = s.radio === '0px' || parseInt(s.radio) <= 6 ? ['10px', '16px', '10px', '12px'] : ['20px', '28px', '14px', '999px'];
  const fill = (t) => t.replace('{dir}', dir.replace(/, (Trujillo|Huanchaco|Víctor Larco Herrera)$/, '')).replace('{corto}', s.corto);
  const bandas = m.bandas || R.bandas;
  const usadas = [0, ...bandas.map((b) => b.foto)];

  const tiles = s.servicios.map(([t, d], i) => `<li data-in><a class="tile${i === 0 ? ' tile--hot' : ''}" href="${esc(contacto(`quiero información sobre ${t.toLowerCase()}.`))}"${wa ? ' ' + ext : ''}><span class="ico">${ico(m.iconos[i], '')}</span><span><h3>${esc(t)}</h3><p>${esc(d)}</p></span>${ico('arrow', 'i go')}</a></li>`).join('\n    ');

  const banda = (b, i) => {
    const f = fotos[b.foto];
    const lista = b.checks ? `<ul class="checks">${b.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : `<ul class="chips">${b.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`;
    const accion = b.maps ? btn('btn--main', maps, b.cta, 'pin') : btn('btn--main', b.msg ? contacto(b.msg) : telHref(tel), b.cta);
    return `<section class="band${i === 0 ? ' band--tint' : ' band--flip'}"${i === 1 ? ' id="destacado"' : ''}><div class="wrap band__grid">
  <figure class="band__media" data-in><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"><span class="tag">${esc(b.tag)}</span></figure>
  <div data-in>
    <p class="eyebrow">${esc(b.eyebrow)}</p>
    <h2>${esc(b.h2)}</h2>
    <p>${esc(b.p)}</p>
    ${lista}
    ${accion}
  </div>
</div></section>`;
  };

  const redes = [['Facebook', 'fb'], ['Instagram', 'ig'], ['TikTok', 'tt']].filter(([k]) => r[k]).map(([k, i]) => `<a class="social" href="${esc(r[k])}" ${ext}>${ico(i)}${k}</a>`).join('');
  const seguidores = r['Seguidores FB'];
  const sticker = seguidores && /mil/.test(seguidores) ? `<span class="sticker">${esc(seguidores)} nos siguen en Facebook</span>` : '';
  const creditos = usadas.map((i) => fotos[i].credito).join(', ');
  const mapaQ = encodeURIComponent(`${nombre}, ${dir}`);
  const telVisible = telCorto(tel);
  const [cierreH, cierreP] = R.cierre;
  const kicker = s.kicker;
  const heroBg = m.hero ? `.dark .hero{background:${m.hero}}` : '';

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(nombre)} · ${esc(kicker.split('·')[0].trim())}</title>
<meta name="description" content="${esc(s.bajada)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${P.c1}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${m.fuentes[2]}&display=swap">
<link rel="stylesheet" href="marca.css">
<style>:root{--c1:${P.c1};--c2:${P.c2};--acc:${P.acc};--acc-d:${P.accD};--acc-ink:${P.accInk};--t1:${P.t1};--t2:${P.t2};--ink:${P.ink};--ink2:${P.ink2};--display:'${m.fuentes[0]}',Georgia,serif;--body:'${m.fuentes[1]}',system-ui,sans-serif;--dw:${m.fuentes[3]};--r:${radio[0]};--r-lg:${radio[1]};--ri:${radio[2]};--rb:${radio[3]};--ease:cubic-bezier(.2,.8,.2,1)}${heroBg}</style>
</head>
<body class="${m.tema}">
<p class="ribbon"><span class="l">Propuesta de web para ${esc(s.corto)} · versión demo</span><span class="s">Versión demo</span></p>

<header class="top"><div class="wrap top__bar">
  <a class="logo" href="#" aria-label="${esc(s.corto)}, inicio">${ico(m.logo, '')}<span>${esc(s.corto)}</span></a>
  <nav class="nav" aria-label="Secciones"><a href="#servicios">Servicios</a><a href="#destacado">${esc(bandas[1].tag)}</a><a href="#ubicacion">Ubicación</a></nav>
  ${btn('btn--acc btn--sm', cta, `<span>${esc(ctaTxt)}</span>`)}
</div></header>

<main>
<section class="hero"><div class="wrap hero__grid">
  <div>
    <span class="chip" data-in>${ico(m.logo)}${esc(kicker)}</span>
    <h1 data-in>${m.h1}</h1>
    <p class="lede" data-in>${esc(s.bajada)}</p>
    <div class="actions" data-in>
      ${btn('btn--acc', cta, wa ? `${esc(ctaTxt)} por WhatsApp` : `Llamar al ${esc(telVisible)}`)}
      ${wa ? btn(m.tema === 'dark' ? 'btn--white' : 'btn--ghost', telHref(tel), 'Llamar', 'tel') : btn(m.tema === 'dark' ? 'btn--white' : 'btn--ghost', '#ubicacion', 'Ver ubicación', 'pin')}
    </div>
    <ul class="facts" data-in>
      <li><a href="${esc(maps)}" ${ext}><span class="stars" aria-hidden="true">${estrellas}</span> ${rating} · ${reseñas} reseñas en Google</a></li>
      <li>${ico('pin')}<a href="#ubicacion">${esc(dir)}</a></li>
    </ul>
  </div>
  <figure class="hero__media" data-in>
    <img src="${esc(fotos[0].src)}" alt="${esc(fotos[0].alt)}" fetchpriority="high" decoding="async">
    ${sticker}
    <span class="badge"><b>${rating}</b><span><span class="stars" aria-hidden="true">${estrellas}</span><br>${reseñas} reseñas en Google</span></span>
  </figure>
</div></section>

<section class="picker" id="servicios"><div class="wrap">
  <div class="head" data-in>
    <p class="eyebrow">${esc(s.serviciosTitulo)}</p>
    <h2>¿En qué te ayudamos hoy?</h2>
    <p>${wa ? 'Toca una opción y se abre WhatsApp con tu consulta ya escrita.' : 'Toca una opción y te comunicamos directo con nosotros.'}</p>
  </div>
  <ul class="tiles">
    ${tiles}
  </ul>
  <p class="note">[PENDIENTE] Servicios referenciales del rubro: confirmar la lista y los precios con el negocio.</p>
</div></section>

${bandas.map(banda).join('\n\n')}

<section class="steps"><div class="wrap">
  <div class="head" data-in><p class="eyebrow">Así de fácil</p><h2>${m.rubro === 'cuna' ? 'Tu visita en tres pasos' : m.rubro === 'optica' ? 'Tus lentes en tres pasos' : m.rubro === 'vet' || m.rubro === 'gatos' ? 'Tu cita en tres pasos' : 'Empieza en tres pasos'}</h2></div>
  <ol>
    ${R.pasos.map(([h, p]) => `<li data-in><h3>${esc(h)}</h3><p>${esc(fill(p))}</p></li>`).join('\n    ')}
  </ol>
</div></section>

<section class="visit" id="ubicacion"><div class="wrap">
  <div class="head" data-in><p class="eyebrow">Ubicación</p><h2>Visítanos en ${esc(r.Distrito)}</h2></div>
  <div class="sede" data-in>
    <div class="sede__info">
      <h3>${esc(s.corto)}</h3>
      <p class="addr">${esc(dir === 'Trujillo' ? 'Trujillo · [PENDIENTE] dirección exacta' : dir)}</p>
      <ul class="rows">
        <li><span>Horario</span><b>[PENDIENTE] Por confirmar</b></li>
        <li><span>${wa ? 'Teléfono y WhatsApp' : 'Teléfono'}</span><b><a href="${telHref(tel)}">${esc(telVisible)}</a></b></li>
        ${r.Correo ? `<li><span>Correo</span><b><a href="mailto:${esc(r.Correo)}">${esc(r.Correo)}</a></b></li>` : ''}
      </ul>
      <div class="actions">
        ${btn('btn--main', maps, 'Cómo llegar', 'pin')}
        ${btn('btn--acc', cta, wa ? 'WhatsApp' : 'Llamar')}
      </div>
    </div>
    <div class="sede__map"><iframe title="Mapa de ${esc(nombre)}" src="https://maps.google.com/maps?q=${mapaQ}&amp;z=16&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</div></section>

<section class="rev"><div class="wrap">
  <div class="rev__card" data-in>
    <span class="rev__big">${rating}<span class="stars" role="img" aria-label="${rating} de 5 estrellas">${estrellas}</span></span>
    <div><h2>${reseñas} personas ya nos calificaron en Google.</h2><p>Lee sus opiniones y deja la tuya después de tu visita.</p></div>
    <a class="btn btn--acc" href="${esc(maps)}" ${ext}>Leer reseñas</a>
  </div>
</div></section>

<section class="closing"><div class="wrap">
  <h2 data-in>${cierreH}</h2>
  <p data-in>${esc(cierreP)}</p>
  <div class="actions" data-in>
    ${btn('btn--acc', cta, wa ? `${esc(ctaTxt)} por WhatsApp` : `Llamar al ${esc(telVisible)}`)}
    ${wa ? btn('btn--white', telHref(tel), `Llamar al ${esc(telVisible)}`, 'tel') : ''}
  </div>
  ${redes ? `<div class="socials" data-in>${redes}</div>` : ''}
</div></section>
</main>

<footer class="foot"><div class="wrap">
  <p class="logo">${ico(m.logo, '')}<span>${esc(s.corto)}</span></p>
  <p>${esc(nombre)} · ${esc(dir)}</p>
  <p>Demo de propuesta, no es la web oficial del negocio. [PENDIENTE] Logo oficial, horario y fotos propias. Fotos de referencia (Wikimedia Commons): ${creditos}.</p>
</div></footer>

<nav class="mbar" aria-label="Contacto rápido">
  ${wa ? `<a class="wa" href="${esc(cta)}" ${ext}>${ico('wa')}WhatsApp</a>` : ''}
  <a${wa ? '' : ' class="wa"'} href="${telHref(tel)}">${ico('tel')}Llamar</a>
  <a href="#ubicacion">${ico('pin')}Ubicación</a>
</nav>

<script>
(function(){
  document.documentElement.classList.add('js');
  var n=document.querySelectorAll('[data-in]');
  if(!('IntersectionObserver' in window)){n.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  n.forEach(function(e){io.observe(e)});
})();
</script>
</body>
</html>
`;
}

for (const s of sitios.filter((x) => MARCAS[x.slug])) {
  writeFileSync(join(here, 'custom', `${s.slug}.html`), pagina(s));
  console.log('custom/' + s.slug + '.html');
}
