// ---- Datos que se cambian aquí ----
const WHATSAPP = '523329408266';
const SERVICIOS = {
  integral: 'Fisioterapia integral',
  recuperacion: 'Recuperación muscular',
  deportiva: 'Terapia deportiva',
  puncion: 'Punción seca',
  piedras: 'Masaje con piedras volcánicas',
  ceremonia: 'Ceremonia de cumpleaños',
};

const $ = (id) => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const wa = (texto) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);

// ---- Calendario y mensaje de WhatsApp ----
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const cita = { servicio: 'integral', salto: 0, fecha: null, momento: null };
const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const largo = (f) => SEMANA[f.getDay()] + ' ' + f.getDate() + ' de ' + MESES[f.getMonth()];

function pintaMes() {
  const ahora = new Date();
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const ini = new Date(hoy.getFullYear(), hoy.getMonth() + cita.salto, 1);
  const total = new Date(ini.getFullYear(), ini.getMonth() + 1, 0).getDate();
  $('mes').textContent = mayus(MESES[ini.getMonth()]) + ' ' + ini.getFullYear();
  $('mes-anterior').disabled = cita.salto === 0;
  document.querySelectorAll('.dia').forEach((d) => d.remove());
  for (let n = 1; n <= total; n++) {
    const f = new Date(ini.getFullYear(), ini.getMonth(), n);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dia';
    b.textContent = n;
    b.disabled = f < hoy;
    b.setAttribute('aria-label', largo(f));
    b.setAttribute('aria-pressed', String(cita.fecha === f.getTime()));
    if (n === 1) b.style.gridColumnStart = ((ini.getDay() + 6) % 7) + 1;
    b.addEventListener('click', () => {
      cita.fecha = f.getTime();
      document.querySelectorAll('.dia').forEach((d) => d.setAttribute('aria-pressed', String(d === b)));
      actualiza();
    });
    $('dias').append(b);
  }
}

function actualiza() {
  const nombre = SERVICIOS[cita.servicio];
  const fecha = cita.fecha ? largo(new Date(cita.fecha)) : null;
  const momento = cita.momento ? ' ' + cita.momento : '';
  $('servicio').textContent = nombre;
  $('resumen').textContent = fecha ? mayus(fecha) + (cita.momento ? ', ' + cita.momento : '') : 'Marca un día en el calendario';
  document.querySelectorAll('[data-chip]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.chip === cita.servicio)));
  document.querySelectorAll('[data-momento]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.momento === cita.momento)));
  const pregunta = fecha ? '¿Tienes espacio el ' + fecha + momento + '?' : '¿Qué días tienes disponibles' + momento + '?';
  document.querySelectorAll('[data-enlace]').forEach((a) => { a.href = wa('Hola Adri, vi tu página y me interesa: ' + nombre + '. ' + pregunta); });
}

document.querySelectorAll('[data-chip],[data-servicio]').forEach((el) => el.addEventListener('click', () => {
  cita.servicio = el.dataset.chip || el.dataset.servicio;
  actualiza();
}));
document.querySelectorAll('[data-momento]').forEach((b) => b.addEventListener('click', () => {
  cita.momento = cita.momento === b.dataset.momento ? null : b.dataset.momento;
  actualiza();
}));
$('mes-anterior').addEventListener('click', () => { cita.salto = Math.max(0, cita.salto - 1); pintaMes(); });
$('mes-siguiente').addEventListener('click', () => { cita.salto++; pintaMes(); });

// ---- Tarjeta de regalo ----
function regalo() {
  const para = $('para').value.trim();
  const nombre = SERVICIOS[$('regalo-servicio').value];
  $('para-quien').textContent = para || 'Alguien especial';
  $('servicio-regalo').textContent = nombre;
  $('enlace-regalo').href = wa('Hola Adri, quiero una tarjeta de regalo' + (para ? ' para ' + para : '') + '. Servicio: ' + nombre + '. ¿Cómo le hago?');
}
$('para').addEventListener('input', regalo);
$('regalo-servicio').addEventListener('change', regalo);

// ---- Carruseles ----
document.querySelectorAll('[data-mueve]').forEach((b) => b.addEventListener('click', () => {
  const riel = $(b.dataset.mueve);
  riel.scrollBy({ left: Number(b.dataset.paso) * (riel.children[0].offsetWidth + 20), behavior: quieto.matches ? 'auto' : 'smooth' });
}));

// ---- Reel de Instagram (se carga hasta que le dan play) ----
document.querySelectorAll('[data-reel]').forEach((a) => a.addEventListener('click', (e) => {
  if (!$('visor').showModal) return;
  e.preventDefault();
  const marco = document.createElement('iframe');
  marco.src = a.href.split('?')[0].replace(/\/$/, '') + '/embed/';
  marco.title = 'Reel de Adri Bienestar';
  marco.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  $('visor').append(marco);
  $('visor').showModal();
}));
$('visor').querySelector('button').addEventListener('click', () => $('visor').close());
$('visor').addEventListener('click', (e) => { if (e.target === $('visor')) $('visor').close(); });
$('visor').addEventListener('close', () => { $('visor').querySelector('iframe')?.remove(); });

// ---- Botón flotante: se quita cuando el botón del inicio o el calendario ya están a la vista ----
const tapan = new Set();
const flotanteObs = (el, threshold) => new IntersectionObserver((es) => {
  es[es.length - 1].isIntersecting ? tapan.add(el) : tapan.delete(el);
  $('flotante').style.visibility = tapan.size ? 'hidden' : 'visible';
}, { threshold }).observe(el);
flotanteObs($('agenda'), 0.25);
flotanteObs(document.querySelector('a[href="#agenda"]'), 0);

// ---- Aparición suave al hacer scroll ----
function aparece(el) {
  const tipo = el.getAttribute('data-anima');
  const o = { duration: 1300, delay: Number(el.getAttribute('data-d') || 0), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' };
  if (tipo === 'texto') {
    const m = 'linear-gradient(100deg, #000 36%, transparent 64%)';
    const f = (p, y) => ({ maskImage: m, webkitMaskImage: m, maskSize: '300% 100%', webkitMaskSize: '300% 100%', maskPosition: p, webkitMaskPosition: p, transform: y });
    el.animate([f('100% 0', 'translateY(28px)'), f('0% 0', 'none')], { ...o, duration: 1900, easing: 'cubic-bezier(.3,.6,.3,1)' });
  } else if (tipo === 'letra') {
    el.animate([{ opacity: 0, transform: 'translateY(70px)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { ...o, duration: 1900 });
  } else if (tipo === 'arco') {
    el.animate([{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(50px)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { ...o, duration: 1700 });
  } else {
    el.animate([{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], o);
  }
}

if (!quieto.matches) {
  const vigia = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    vigia.unobserve(e.target);
    aparece(e.target);
  }));
  document.querySelectorAll('[data-anima]').forEach((el) => vigia.observe(el));
}

// ---- Mandala fractal detrás del loto ----
const lienzo = $('mandala');
function petalo(c, l, a) {
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(-a, -l * 0.3, -a * 0.9, -l * 0.7, 0, -l);
  c.bezierCurveTo(a * 0.9, -l * 0.7, a, -l * 0.3, 0, 0);
}
function pinta(t) {
    const c = lienzo.getContext('2d');
  const R = 500, F = 1.42, N = 14;
  const col = ['#F0BC8C', '#DDBF7E', '#F5D0AC', '#C9A761', '#EBA978', '#E3CB97'];
  c.clearRect(0, 0, 1000, 1000);
  const z = t * 0.32, base = Math.floor(z), fr = z - base;
  // anillos autosemejantes: cada uno es el anterior por F y medio giro
  for (let k = 7; k >= 0; k--) {
    const r = 80 * Math.pow(F, k + fr - 0.5);
    const id = k - base;
    const n = r / R;
    const sale = Math.max(0, Math.min(1, (1.04 - n) / 0.3));
    const entra = Math.max(0, Math.min(1, (n - 0.16) / 0.34));
    const al = sale * entra;
    if (al <= 0.01) continue;
    const giro = id * Math.PI / N + t * 0.05;
    const l = r * 0.62, a = r * 0.2;
    for (let p = 0; p < N; p++) {
      c.save();
      c.translate(R, R);
      c.rotate(giro + p * 2 * Math.PI / N);
      c.translate(0, -r * 0.36);
      for (let q = 0; q < 4; q++) {
        const s = Math.pow(0.66, q);
        c.globalAlpha = al * 0.85;
        c.fillStyle = col[(((id + q) % 6) + 6) % 6];
        petalo(c, l * s, a * s);
        c.fill();
        c.lineWidth = Math.max(1, r * 0.012 * s);
        c.strokeStyle = '#FDF1E2';
        c.stroke();
      }
      c.restore();
    }
  }
  c.globalAlpha = 1;
}

let tiempo = 0, antes = 0, raf = 0, visible = true;
function cuadro(ahora) {
  raf = 0;
  if (quieto.matches || !visible) return;
  if (ahora - antes > 30) {
    tiempo += Math.min(0.1, (ahora - antes) / 1000);
    antes = ahora;
    pinta(tiempo);
  }
  raf = requestAnimationFrame(cuadro);
}
function arranca() { if (!raf && visible && !quieto.matches) raf = requestAnimationFrame(cuadro); }
quieto.addEventListener('change', arranca);
new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; arranca(); }).observe(lienzo);
pinta(0);

pintaMes();
actualiza();
regalo();
arranca();
