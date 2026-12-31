{
/* Al dar los 10 informes, pon QUEDAN en false: la página deja de ofrecerlo y pasa a pedir la llamada. */
const QUEDAN = true;
const VISTA_PREVIA = false;
const CONTACTO = 'https://xjrioswyfzxbxtyxpcgq.supabase.co/functions/v1/contacto';

const $ = (i) => document.getElementById(i);
const V = '<svg viewBox="0 0 28 28" fill="none" stroke="#b1571d" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15l6 6L23 8"/></svg>';
$('lista').innerHTML = [
  ['Lo que ve la gente cuando te busca', 'Tu Instagram, TikTok, Google y tu web, vistos desde fuera.'],
  ['Lo que ya tienes a favor', 'Casi siempre hay algo que no estás enseñando.'],
  ['Un arreglo para hoy', 'Lo haces tú, gratis y en unos minutos.'],
  ['Dos cosas que te cuento por teléfono', 'Qué grabaría yo primero y cuánto tiempo te llevaría.'],
].map(([a, b]) => `<li>${V}<div><b>${a}</b>${b}</div></li>`).join('');
$('casos').innerHTML = [
  ['caso-1.webp', '938.200', 'visualizaciones, Expediente 360', 'Vídeo de Expediente 360: qué meter en la bolsa si mañana entras en prisión', '7697354551577349398'],
  ['caso-2.webp', '407.100', 'visualizaciones, Expediente 360', 'Vídeo de Expediente 360: tienes 10 días para entrar en prisión', '7695074391725477143'],
  ['caso-3.webp', '+40.000', 'su primer vídeo, El Funcionario', 'Vídeo de El Funcionario: mitos y realidad de trabajar en prisiones'],
].map(([f, n, t, a, v]) => `<figure><img src="${f}" loading="lazy" width="360" height="640" alt="${a}"><figcaption><b${v ? ` data-video="${v}"` : ''}>${n}</b>${t}</figcaption></figure>`).join('');
$('dudas').innerHTML = [
  ['¿Es gratis de verdad?', 'Sí. No pagas nada y no te comprometes a nada. Si lo que tienes ya funciona, también te lo digo.'],
  ['¿Y si no tengo Instagram?', 'Te sirve igual: ves qué sale cuando alguien te busca y por dónde empezar.'],
  ['¿Me vais a llamar?', 'Sí, te llamo yo, Andrés, para enseñártelo. Si no te interesa, me lo dices y no insisto.'],
  ['¿Por qué solo 10?', 'Porque miro cada cuenta una a una.'],
].map(([p, r]) => `<details><summary>${p}</summary><p>${r}</p></details>`).join('');

if (!QUEDAN) {
  $('titulo').textContent = 'Los 10 informes ya están dados';
  $('oferta').textContent = 'Pide información igualmente: miro tus redes y te llamo.';
  $('enviar').textContent = 'Que me llame Andrés';
  document.querySelectorAll('[data-sube]').forEach((a) => { a.textContent = 'Pedir información'; });
}

/* Une el «sí» del final con su registro. Sirve una vez y media hora. */
const VALE = crypto.randomUUID?.() || '';
const inicio = Date.now(), url = new URLSearchParams(location.search), corta = (t, n) => (t || '').trim().slice(0, n);
const origen = { campana: corta(url.get('utm_campaign'), 80), anuncio: corta(url.get('utm_content'), 80), termino: corta(url.get('utm_term'), 80), pagina: 'informe' };
/* Cuenta visitas y quién empieza, por anuncio. Sin cookies y sin identificar a nadie. */
const apunta = (que) => { if (!VISTA_PREVIA && origen.campana) fetch(CONTACTO, { method: 'POST', keepalive: true, body: JSON.stringify({ que, ...origen }) }).catch(() => {}); };
let visto = false, empezo = false;
const mira1 = () => { if (!visto && document.visibilityState === 'visible') { visto = true; setTimeout(() => apunta('visita'), 900); } };
mira1(); document.addEventListener('visibilitychange', mira1);
/* Avisar a Meta, solo si vino por un anuncio suyo y dice que sí al terminar. Hasta entonces no se carga nada de Meta. */
const PIXEL = '2769496480136175', deMeta = !!url.get('fbclid') || /^(meta|facebook|instagram|fb|ig)$/i.test(url.get('utm_source') || '');
const avisa = () => {
  if (VISTA_PREVIA || window.fbq) return;
  const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
  window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
  f('set', 'autoConfig', false, PIXEL); f('init', PIXEL); f('track', 'PageView'); f('track', 'Lead', { content_name: 'Informe gratis' });
  const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/es_ES/fbevents.js'; document.head.append(s);
};
document.querySelectorAll('[data-mide]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.mide === 'si') {
    avisa();
    const clic = url.get('fbclid') || '';
    if (!VISTA_PREVIA && VALE && /^[\w-]{10,500}$/.test(clic)) fetch(CONTACTO, { method: 'POST', keepalive: true, body: JSON.stringify({ que: 'medir', vale: VALE, fbclid: clic }) }).catch(() => {});
  }
  $('mide-que').hidden = true; $('mide-fin').hidden = false; $('mide-fin').focus({ preventScroll: true });
}));
const N = { ig: 1, despacho: 2, quien: 2, tamano: 3, datos: 4 };
const SUBE = { ig: 0, despacho: .5, quien: .5, tamano: .73, datos: .9, hecho: 1 };
const escena = $('escena'), persiana = (p, clase = '') => { escena.className = 'escena ' + clase; escena.style.setProperty('--p', p); };
let d = { paso: 'ig', tiene: true, ig: '', despacho: '', quien: '', tamano: '' };

const usuario = (t) => {
  t = t.trim(); const m = t.match(/instagram\.com\/([^/?#\s]+)/i);
  t = (m ? m[1] : t).replace(/^@+/, '');
  return /^[a-z0-9._]{2,30}$/i.test(t) ? t.toLowerCase() : '';
};
const movil = (t) => { const n = t.replace(/\D/g, '').replace(/^(0034|34)(?=\d{9}$)/, ''); return /^[6-9]\d{8}$/.test(n) ? n : ''; };
const mal = (id, si) => { $(id + '-e').hidden = !si; $(id).closest('fieldset,.dato').classList.toggle('mal', si); $(id).setAttribute('aria-invalid', si); return si; };

const pinta = (foco) => {
  document.querySelectorAll('[data-paso]').forEach((e) => { e.hidden = e.dataset.paso !== d.paso; });
  const fin = d.paso === 'hecho', n = N[d.paso];
  $('pie').hidden = $('cabeza').hidden = fin;
  $('atras').hidden = d.paso === 'ig'; $('ayuda').hidden = d.paso !== 'ig';
  if (foco || d.paso !== 'ig') persiana(SUBE[d.paso], fin ? 'fin' : '');
  $('cuenta').textContent = `Paso ${n} de 4`;
  $('barra').style.width = n * 25 + '%';
  document.querySelectorAll('.ops button').forEach((b) => b.setAttribute('aria-pressed', d[b.parentNode.dataset.campo] === b.textContent));
  if (!foco) return;
  const caja = document.querySelector(`[data-paso="${d.paso}"]`);
  (caja.querySelector('legend,h3') || caja.querySelector('input')).focus({ preventScroll: true });
  if (fin) return scrollTo(0, 0);
  const r = $('pide').getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .6) $('pide').scrollIntoView();
};
const ve = (p) => { if (!empezo) { empezo = true; apunta('empieza'); } d.paso = p; pinta(true); };

const pasa = {
  ig() { const u = usuario($('ig').value); if (mal('ig', !u)) return $('ig').focus(); d.ig = u; $('ig').value = u; d.tiene = true; ve('quien'); },
  despacho() { const t = $('despacho').value.trim(); if (mal('despacho', t.length < 2)) return $('despacho').focus(); d.despacho = t; ve('tamano'); },
};
document.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => pasa[b.dataset.ir]()));
$('notengo').addEventListener('click', () => { d.tiene = false; d.ig = ''; d.quien = ''; mal('ig', false); ve('despacho'); });
document.querySelectorAll('.ops button').forEach((b) => b.addEventListener('click', () => { const c = b.parentNode.dataset.campo; d[c] = b.textContent; ve(c === 'quien' ? 'tamano' : 'datos'); }));
$('atras').addEventListener('click', () => ve({ despacho: 'ig', quien: 'ig', tamano: d.tiene ? 'quien' : 'despacho', datos: 'tamano' }[d.paso]));
document.querySelectorAll('#pide input').forEach((i) => i.addEventListener('input', () => { if ($(i.id + '-e')) mal(i.id, false); }));

/* Lo recibe la función «contacto», la misma que usa el resto de la web. No tiene campo para el correo, así que va detrás del nombre:
   los dos se guardan cifrados. El Instagram, o el nombre del despacho, va en «a qué se dedica». */
const envia = async (datos) => {
  if (VISTA_PREVIA) return new Promise((r) => setTimeout(() => r(200), 700));
  const r = await fetch(CONTACTO, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(datos) });
  return r.status;
};
$('pide').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (d.paso !== 'datos') return pasa[d.paso]?.();
  const nombre = $('nombre').value.trim(), correo = $('correo').value.trim(), telefono = movil($('telefono').value);
  const fallos = [mal('nombre', nombre.length < 2) && 'nombre', mal('correo', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) && 'correo', mal('telefono', !telefono) && 'telefono', mal('acepta', !$('acepta').checked) && 'acepta'].filter(Boolean);
  if (fallos.length) return $(fallos[0]).focus();
  const b = $('enviar'), antes = b.textContent; b.disabled = true; b.textContent = 'Enviando…'; $('fallo').hidden = true;
  let estado = 0;
  try {
    estado = await envia({ nombre: nombre.slice(0, 98 - correo.length) + ' ' + correo, telefono, oficio: corta('Informe gratis: ' + (d.ig ? '@' + d.ig : d.despacho), 80), quien: d.tiene ? d.quien : 'No tiene Instagram', tamano: d.tamano, acepta: true, web: $('web').value, vale: VALE, tardo: Date.now() - inicio, ...origen });
  } catch { /* sin conexión: se avisa abajo */ }
  b.disabled = false; b.textContent = antes;
  if (estado !== 200) {
    $('fallo').textContent = (estado === 429 ? 'Ya hemos recibido varios envíos tuyos. Prueba más tarde.' : estado ? 'No se ha podido enviar. Revisa tus datos.' : 'No hay conexión. Prueba otra vez.') + ' También puedes escribir a admin@algoramedia.es.';
    $('fallo').hidden = false; return;
  }
  $('h-nombre').textContent = nombre.split(/\s+/)[0]; $('h-que').textContent = d.ig ? 'Voy a mirar' : 'Voy a ver qué sale al buscar'; $('h-cual').textContent = d.ig ? '@' + d.ig : d.despacho;
  $('h-tel').textContent = telefono.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4'); $('h-correo').textContent = correo;
  $('mide').hidden = !deMeta; ve('hecho'); $('pide').reset(); $('fija').classList.remove('ver');
});

document.querySelectorAll('[data-sube]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); $('pide').scrollIntoView(); }));
const mira = new IntersectionObserver(([x]) => $('fija').classList.toggle('ver', !x.isIntersecting && x.boundingClientRect.top < 0 && d.paso !== 'hecho'));
mira.observe($('pide'));

/* Al entrar, la persiana cae: el despacho abierto, las redes cerradas. */
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const cierra = async () => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return persiana(0, 'ya');
  const e = getComputedStyle(escena), fotos = ['--cer', '--abi'].map((v) => { const i = new Image(); i.src = e.getPropertyValue(v).replace(/^\s*url\(["']?|["']?\)\s*$/g, ''); return i.decode().catch(() => {}); });
  persiana(.92, 'ya');
  await Promise.race([Promise.all(fotos), espera(3500)]); await espera(420);
  for (const [p, c, t] of [[0, 'cae', 500], [.045, 'bota', 130], [0, 'bota', 130], [.012, 'bota', 90], [0, 'bota', 0]]) { if (d.paso !== 'ig') return; persiana(p, c); await espera(t); }
};

/* Cifras del día, las mismas que enseña el resto de la web: nunca dice más de lo que hay. */
const cifras = (x) => {
  if (!(x?.abogado > 0)) return;
  const m = Math.floor(x.abogado / 1e5) / 10, es = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });
  $('cuantas').textContent = (m % 1 > .85 ? 'Unos ' : 'Más de ') + es.format(m % 1 > .85 ? Math.ceil(m) : m) + ' millones';
  document.querySelectorAll('[data-video]').forEach((e) => { const n = +(x.videos || {})[e.dataset.video]; if (n > 0) e.textContent = es.format(n); });
};
if (!VISTA_PREVIA) fetch(CONTACTO).then((r) => (r.ok ? r.json() : null)).then(cifras).catch(() => {});

const CAMPOS = ['ig', 'despacho', 'nombre', 'correo', 'telefono'];
const arranca = (g) => {
  if (g?.d && g.d.paso !== 'hecho') { d = { ...d, ...g.d }; CAMPOS.forEach((c) => { $(c).value = g.v?.[c] || ''; }); $('acepta').checked = !!g.a; }
  pinta(false);
  if (d.paso === 'ig') cierra();
};
arranca();
}
