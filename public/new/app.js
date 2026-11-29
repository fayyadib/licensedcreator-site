{
const R = 3.6725;
const PLAN = {co:[3500,3999], visa:[9000,9999], team:[16500,18500]};
const FLY = {la:[677,677], ea:[171,347], wa:[151,151]};
const HOME = {shared:[2000,3000], studio:[3500,5000]};
const SRC = [
  ["Middle East Briefing: advertiser permit from February 1, 2026","https://www.middleeastbriefing.com/news/uae-influencers-must-obtain-advertiser-permit-under-new-media-law/"],
  ["Gulf News: who needs the advertiser permit","https://gulfnews.com/living-in-uae/telephone-internet/advertiser-permit-uae-who-needs-it-and-how-to-apply-online-1.500278441"],
  ["Khaleej Times: shared-room rents in Dubai","https://www.khaleejtimes.com/regulated-shared-housing-could-cut-dubai-tenants-rent-by-half-say-experts"],
  ["Expedia: Amman to Dubai fares","https://expedia.com/lp/vols/amm/dxb/amman-a-dubai"],
  ["Momondo: Bogotá to Dubai fares","https://momondo.com/flights/bogota/dubai"],
  ["IMI Daily: Dubai's golden visa for creators","https://www.imidaily.com/mena/dubais-golden-visa-for-creators-attracts-2415-individuals-and-78-firms-in-six-months/"]
];
const ICON = {
  check: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  spark: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.8 2.7 6.9 7.5 7.5-4.8.6-6.9 2.7-7.5 7.5-.6-4.8-2.7-6.9-7.5-7.5 4.8-.6 6.9-2.7 7.5-7.5Z" fill="currentColor"/></svg>'
};
const T = {
en:{
  title:"Work as a creator in the UAE",
  lead:"The licenses, the real costs and the steps for 2026. Free and independent.",
  est_h:"Estimate your start", q_from:"Where are you now?",
  r_la:"Latin America", r_ea:"East Africa", r_wa:"West Asia", r_uae:"Already in the UAE",
  q_need:"What do you need?", p_co:"Company only", p_visa:"Company + residence visa", p_team:"Team (2 visas)",
  q_home:"Housing", h_shared:"Shared room", h_studio:"Studio",
  res_h:"Starting at about",
  row_co:"License, 1 year", row_visa:"License + visa, 1 year", row_team:"License + 2 visas, 1 year",
  row_flight:"Flight, one way (lowest fare found)", row_home:"First month of housing in Dubai",
  note_move:"Medical test, Emirates ID and health insurance may be charged on top. Food and transport are not included. We confirm the exact amount before you pay.",
  note_co:"No move needed: you keep living where you are and run your UAE company from there.",
  note_uae:"You already live in the UAE, so no flight or new housing is counted. You may also be able to pay in instalments.",
  lic_h:"You need two licenses",
  lic_p:"Under the UAE media law, creators who earn from content in the UAE need both.",
  l1_t:"Business license", l1_d:"Your company. It lets you sign brand deals and invoice as a business.",
  l2_t:"Advertiser permit", l2_d:"Since February 1, 2026, every promotional post made in the UAE needs it, paid or unpaid. It is free for 3 years for residents. Visiting creators get a visiting permit through an accredited agency.",
  fine:"Posting ads without a permit: fines start at AED 5,000 per violation.",
  pk_h:"Pick the package that fits you",
  pk_note:"Approximate yearly prices from an official government free zone, checked in November 2026. We send you the exact prices and the free zone's name by message, before you decide anything.",
  per:" / year",
  chk_h:"Check before you pay",
  idea_h:"What creators build there",
  idea_p:"The license covers media production, advertising, online selling through social media, and import and export.",
  prog_h:"Programs that help you grow",
  how_h:"How it works with us", trust_h:"Our promise",
  cta_h:"See if you qualify", cta_p:"Three quick questions by message. No cost, no commitment.", cta_b:"Message @licensed.creator",
  upd:"Last checked November 2026. Prices and rules change, so we confirm everything before you pay.",
  stats:"We count visits with Google Analytics to see which parts help. No ad tracking.",
  src_h:"Sources include",
  from:"From about",
  e_hero:"Independent guide · 2026", title_a:"Work as a creator", title_b:"in the UAE", cap:"Your content, licensed.",
  f1n:"2", f1t:"licenses you need", f2n:"4", f2t:"simple steps with us", f3n:"$0", f3t:"our fee to you",
  stk_loc:"UAE", best:"Best for moving",
  hero_b:"See if you qualify", hero_m:"Estimate your cost", a_marina:"Dubai Marina towers at sunset",
  stk_lic:"Licensed", stk_night:"Your brand, your rules", stk_dunes:"Freedom to create",
  niches:["Beauty","Travel","Food","Fashion","Fitness","Tech","Music","Comedy","Gaming","Lifestyle"],
  niches_sr:"For creators in beauty, travel, food, fashion, fitness, tech, music, comedy, gaming and lifestyle.",
  e_lic:"The rules", e_pk:"The cost", e_chk:"No surprises", e_idea:"Your business", e_prog:"Grow", e_how:"With us",
  a_hero:"A smiling woman setting up her phone on a tripod to film outdoors", a_lic:"A woman setting up her phone and ring light to film",
  a_dunes:"A woman with her arms raised on a sand dune", a_night:"A smiling woman in the city at night",
  pk:[
    {t:"Company only", w:"You stay in your country and want a UAE company for your brand deals.", i:"Several business activities · flexible desk · no visa"},
    {t:"Move to the UAE", w:"You want to live and create in the UAE.", i:"Company + 1 residence visa"},
    {t:"Build a team", w:"You want an agency, or an assistant with you.", i:"Company + 2 visas, with room to add more"}],
  chk:[
    {t:"Your nationality", d:"Some nationalities reportedly can't get new UAE visas right now, including Lebanon, Yemen, Sudan, Somalia, Libya and Afghanistan. Tell us yours first and we check before you spend anything."},
    {t:"Paying in instalments", d:"Tabby needs UAE residency, an Emirates ID and a +971 number, so it only works if you already live in the UAE."},
    {t:"Visa extras", d:"Ask what the package covers: the medical test, Emirates ID and insurance can be separate."},
    {t:"Platform payouts", d:"Moving doesn't unlock TikTok's Creator Rewards, which aren't offered in the UAE. Plan on brand deals."}],
  ideas:["A production company that signs your brand deals","A product brand from your culture, such as Ethiopian coffee, habesha dresses or Latin American crafts, sold online","An agency that manages creators from your country","A photo and video studio for brands"],
  progs:[
    {t:"Creators HQ, Dubai", d:"Help with the golden visa, relocation and company setup, plus about 300 events and workshops a year."},
    {t:"1 Billion Followers Summit", d:"January 8 to 10, 2027 in Dubai, with a day for Instagram creators. A place to meet brands."},
    {t:"Golden visa", d:"A later step: it is designed for leading creators."}],
  steps:["Message us on Instagram, or comment GUIDE on any of our reels.","Answer three questions: your nationality, where you live, and your brand deals.","If it fits, we tell you which free zone it is and, with your OK, register you through its official referral program.","The free zone contacts you. You deal with them and pay them directly. We stay with you, free."],
  trust:["We're an independent guide, not the free zone","Our help is free for you","We may receive a referral reward. Your price stays the same","We never ask for money, passwords or documents"]
},
es:{
  title:"Crea contenido desde los EAU",
  lead:"Las licencias, los costos reales y los pasos para 2026. Gratis e independiente.",
  est_h:"Calcula tu comienzo", q_from:"¿Dónde estás ahora?",
  r_la:"América Latina", r_ea:"África Oriental", r_wa:"Asia Occidental", r_uae:"Ya vivo en los EAU",
  q_need:"¿Qué necesitas?", p_co:"Solo la empresa", p_visa:"Empresa + visa de residencia", p_team:"Equipo (2 visas)",
  q_home:"Vivienda", h_shared:"Habitación compartida", h_studio:"Estudio",
  res_h:"Desde aproximadamente",
  row_co:"Licencia, 1 año", row_visa:"Licencia + visa, 1 año", row_team:"Licencia + 2 visas, 1 año",
  row_flight:"Vuelo de ida (tarifa más baja encontrada)", row_home:"Primer mes de vivienda en Dubái",
  note_move:"El examen médico, el Emirates ID y el seguro médico pueden cobrarse aparte. No incluye comida ni transporte. Confirmamos el monto exacto antes de que pagues.",
  note_co:"Sin mudanza: sigues viviendo donde estás y manejas tu empresa en los EAU desde allí.",
  note_uae:"Ya vives en los EAU, así que no contamos vuelo ni vivienda nueva. Quizás también puedas pagar a plazos.",
  lic_h:"Necesitas dos licencias",
  lic_p:"Según la ley de medios de los EAU, quien gana dinero con contenido en los EAU necesita ambas.",
  l1_t:"Licencia comercial", l1_d:"Tu empresa. Te permite firmar con marcas y facturar como negocio.",
  l2_t:"Permiso de anunciante", l2_d:"Desde el 1 de febrero de 2026, toda publicación promocional hecha en los EAU lo necesita, pagada o no. Es gratis por 3 años para residentes. Quien está de visita obtiene un permiso de visitante a través de una agencia acreditada.",
  fine:"Publicar anuncios sin permiso: multas desde 5,000 AED por infracción.",
  pk_h:"Elige el paquete que te conviene",
  pk_note:"Precios anuales aproximados de una zona franca oficial del gobierno, revisados en noviembre de 2026. Te enviamos los precios exactos y el nombre de la zona franca por mensaje, antes de que decidas nada.",
  per:" / año",
  chk_h:"Revisa antes de pagar",
  idea_h:"Lo que las creadoras construyen allí",
  idea_p:"La licencia cubre producción de medios, publicidad, venta en línea por redes sociales, e importación y exportación.",
  prog_h:"Programas que te ayudan a crecer",
  how_h:"Cómo funciona con nosotros", trust_h:"Nuestra promesa",
  cta_h:"Mira si calificas", cta_p:"Tres preguntas rápidas por mensaje. Sin costo y sin compromiso.", cta_b:"Escribir a @licensed.creator",
  upd:"Revisado en noviembre de 2026. Los precios y las reglas cambian, así que confirmamos todo antes de que pagues.",
  stats:"Contamos las visitas con Google Analytics para ver qué partes ayudan. Sin seguimiento publicitario.",
  src_h:"Algunas fuentes",
  from:"Desde unos",
  e_hero:"Guía independiente · 2026", title_a:"Crea contenido", title_b:"desde los EAU", cap:"Tu contenido, con licencia.",
  f1n:"2", f1t:"licencias que necesitas", f2n:"4", f2t:"pasos sencillos con nosotros", f3n:"$0", f3t:"lo que te cobramos",
  stk_loc:"EAU", best:"Ideal para mudarte",
  hero_b:"Mira si calificas", hero_m:"Calcula tu costo", a_marina:"Torres de Dubai Marina al atardecer",
  stk_lic:"Con licencia", stk_night:"Tu marca, tus reglas", stk_dunes:"Libertad para crear",
  niches:["Belleza","Viajes","Comida","Moda","Fitness","Tecnología","Música","Comedia","Gaming","Estilo de vida"],
  niches_sr:"Para creadoras de belleza, viajes, comida, moda, fitness, tecnología, música, comedia, gaming y estilo de vida.",
  e_lic:"Las reglas", e_pk:"El costo", e_chk:"Sin sorpresas", e_idea:"Tu negocio", e_prog:"Crece", e_how:"Con nosotros",
  a_hero:"Una mujer sonriente prepara su teléfono en un trípode para grabar al aire libre", a_lic:"Una mujer prepara su teléfono y su aro de luz para grabar",
  a_dunes:"Una mujer con los brazos en alto sobre una duna", a_night:"Una mujer sonriente en la ciudad de noche",
  pk:[
    {t:"Solo la empresa", w:"Sigues en tu país y quieres una empresa en los EAU para tus colaboraciones.", i:"Varias actividades · escritorio flexible · sin visa"},
    {t:"Mudarte a los EAU", w:"Quieres vivir y crear en los EAU.", i:"Empresa + 1 visa de residencia"},
    {t:"Armar un equipo", w:"Quieres una agencia, o una asistente contigo.", i:"Empresa + 2 visas, con espacio para crecer"}],
  chk:[
    {t:"Tu nacionalidad", d:"Según informes, algunas nacionalidades no pueden obtener nuevas visas de los EAU por ahora, entre ellas Líbano, Yemen, Sudán, Somalia, Libia y Afganistán. Dinos la tuya primero y lo verificamos antes de que gastes nada."},
    {t:"Pagar a plazos", d:"Tabby exige residencia en los EAU, Emirates ID y un número +971, así que solo sirve si ya vives en los EAU."},
    {t:"Extras de la visa", d:"Pregunta qué incluye el paquete: el examen médico, el Emirates ID y el seguro pueden ir aparte."},
    {t:"Pagos de las plataformas", d:"Mudarte no activa las Creator Rewards de TikTok, que no están disponibles en los EAU. Cuenta con tus colaboraciones con marcas."}],
  ideas:["Una productora que firma tus colaboraciones con marcas","Una marca de productos de tu cultura, como café etíope, vestidos habesha o artesanías latinoamericanas, vendidos en línea","Una agencia que representa a creadoras de tu país","Un estudio de foto y video para marcas"],
  progs:[
    {t:"Creators HQ, Dubái", d:"Ayuda con la golden visa, la mudanza y la creación de empresa, además de unos 300 eventos y talleres al año."},
    {t:"1 Billion Followers Summit", d:"Del 8 al 10 de enero de 2027 en Dubái, con un día para creadores de Instagram. Un lugar para conocer marcas."},
    {t:"Golden visa", d:"Un paso posterior: está pensada para creadores destacados."}],
  steps:["Escríbenos por Instagram, o comenta GUIA en cualquiera de nuestros reels.","Responde tres preguntas: tu nacionalidad, dónde vives y tus colaboraciones con marcas.","Si encaja, te decimos qué zona franca es y, con tu permiso, te registramos por su programa oficial de referidos.","La zona franca te contacta. Tratas y pagas directamente con ellos. Te acompañamos, gratis."],
  trust:["Somos una guía independiente, no la zona franca","Nuestra ayuda es gratis para ti","Podemos recibir una recompensa por referido. Tu precio no cambia","Nunca pedimos dinero, contraseñas ni documentos"]
}
};

let lang = 'en';
const $ = s => document.querySelector(s);
const val = n => document.querySelector('input[name="' + n + '"]:checked').value;
const loc = () => lang === 'es' ? 'es-MX' : 'en-US';
const r10 = x => Math.round(x / 10) * 10;
const num = x => r10(x).toLocaleString(loc());
const usd = (a, b) => {
  const s = r10(a) === r10(b) ? num(a) : num(a) + '–' + num(b);
  return lang === 'es' ? s + ' USD' : '$' + s;
};
const aed = (a, b) => {
  const s = num(a) + '–' + num(b);
  return lang === 'es' ? '≈ ' + s + ' AED' : '≈ AED ' + s;
};
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

function calc() {
  const t = T[lang], from = val('from'), need = val('need'), home = val('home');
  const move = need !== 'co' && from !== 'uae';
  $('#f-home').classList.toggle('hide', !move);
  const p = PLAN[need];
  const rows = [{k: t['row_' + need], lo: p[0] / R, hi: p[1] / R, aLo: p[0], aHi: p[1]}];
  if (move) {
    const f = FLY[from], h = HOME[home];
    rows.push({k: t.row_flight, lo: f[0], hi: f[1], aLo: f[0] * R, aHi: f[1] * R});
    rows.push({k: t.row_home, lo: h[0] / R, hi: h[1] / R, aLo: h[0], aHi: h[1]});
  }
  const sum = key => rows.reduce((s, r) => s + r[key], 0);
  const hi = sum('hi');
  countTo(sum('lo'), hi);
  $('#aed').textContent = aed(sum('aLo'), sum('aHi'));
  const box = $('#rows');
  box.textContent = '';
  for (const r of rows) {
    const d = el('div', 'row');
    const bar = el('div', 'bar'), i = el('i');
    i.style.width = (100 * r.hi / hi).toFixed(1) + '%';
    bar.appendChild(i);
    d.append(el('span', '', r.k), el('b', '', usd(r.lo, r.hi)), bar);
    box.appendChild(d);
  }
  $('#note').textContent = need === 'co' ? t.note_co : (from === 'uae' ? t.note_uae : t.note_move);
}

function fill(id, items, make) {
  const box = $(id);
  box.textContent = '';
  items.forEach((it, n) => box.appendChild(make(it, n)));
}

function apply(l) {
  lang = l;
  const t = T[l];
  document.documentElement.lang = l;
  for (const e of document.querySelectorAll('[data-i]')) {
    const v = t[e.dataset.i];
    if (typeof v === 'string') e.textContent = v;
  }
  for (const e of document.querySelectorAll('[data-ia]')) {
    const v = t[e.dataset.ia];
    if (typeof v === 'string') e.alt = v;
  }
  $('#b-en').setAttribute('aria-pressed', String(l === 'en'));
  $('#b-es').setAttribute('aria-pressed', String(l === 'es'));
  const keys = ['co', 'visa', 'team'];
  fill('#pks', t.pk, (k, n) => {
    const c = el('div', 'card pad pk' + (n === 1 ? ' feat' : ''));
    const pr = PLAN[keys[n]];
    // rounded on purpose: exact prices would let anyone search out the free zone; we send them by message
    const from = Math.round(pr[0] / R / 500) * 500;
    const p = el('div', 'price');
    p.append(el('span', 'pfrom', t.from), usd(from, from), el('span', 'per', t.per));
    if (n === 1) c.appendChild(el('span', 'badge', t.best));
    c.append(el('h3', '', k.t), p, el('p', '', k.w), el('p', 'inc', k.i));
    return c;
  });
  fill('#chks', t.chk, k => {
    const c = el('div', 'card pad chk');
    c.insertAdjacentHTML('afterbegin', ICON.info);
    const d = el('div');
    d.append(el('h3', '', k.t), el('p', '', k.d));
    c.appendChild(d);
    return c;
  });
  fill('#ideas', t.ideas, k => {
    const c = el('div', 'card pad idea');
    c.insertAdjacentHTML('afterbegin', ICON.spark);
    c.appendChild(el('span', '', k));
    return c;
  });
  fill('#progs', t.progs, k => {
    const c = el('div', 'card pad prog');
    c.append(el('h3', '', k.t), el('p', '', k.d));
    return c;
  });
  fill('#steps', t.steps, k => { const li = el('li'); li.appendChild(el('span', '', k)); return li; });
  fill('#trust', t.trust, k => {
    const li = el('li');
    li.insertAdjacentHTML('afterbegin', ICON.check);
    li.appendChild(el('span', '', k));
    return li;
  });
  // two copies side by side, so the ribbon loops without a seam
  fill('#marq', [...t.niches, ...t.niches], k => el('span', '', k));
  calc();
  watch();
}

// motion: the total counts to its new value; cards and photos float up into place as you scroll
const still = matchMedia('(prefers-reduced-motion: reduce)');
let shown = null, anim = 0, done = 0;
function countTo(lo, hi) {
  const out = $('#total');
  $('#total-sr').textContent = usd(lo, hi);
  cancelAnimationFrame(anim);
  clearTimeout(done);
  const land = () => { cancelAnimationFrame(anim); shown = [lo, hi]; out.textContent = usd(lo, hi); };
  if (!shown || still.matches) { land(); return; }
  done = setTimeout(land, 520);  // lands on the exact value even where animation frames are paused
  const [a, b] = shown, t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3);
    shown = [a + (lo - a) * e, b + (hi - b) * e];
    out.textContent = usd(shown[0], shown[1]);
    if (k < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
const io = !still.matches && 'IntersectionObserver' in window
  ? new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, {rootMargin: '0px 0px -6% 0px'})
  : null;
if (io) document.documentElement.classList.add('rv-on');
function watch() {
  if (!io) return;
  for (const e of document.querySelectorAll('main .card, main .pic, main .sh, .fine, .steps li, .trust')) {
    if (e.classList.contains('rv')) continue;
    e.classList.add('rv');
    e.style.setProperty('--d', ([...e.parentElement.children].indexOf(e) % 4) * 0.08 + 's');
    io.observe(e);
  }
}

fill('#src', SRC, s => {
  const li = el('li'), a = el('a', '', s[0]);
  a.href = s[1];
  a.rel = 'noopener';
  li.appendChild(a);
  return li;
});
for (const input of document.querySelectorAll('.seg input')) input.addEventListener('change', calc);
const fromHash = () => { const h = location.hash.slice(1); return h === 'es' || h === 'en' ? h : null; };
$('#b-en').addEventListener('click', () => { location.hash = 'en'; apply('en'); });
$('#b-es').addEventListener('click', () => { location.hash = 'es'; apply('es'); });
window.addEventListener('hashchange', () => { const h = fromHash(); if (h && h !== lang) apply(h); });
apply(fromHash() || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'));

// ---- Visitor statistics: Google Analytics 4, linked to the Firebase project "Licensed Creator" ----
// Nothing loads while GA_ID is empty. Europe, the UK and Switzerland get no analytics cookies
// (this page has no consent banner); everywhere else analytics cookies only, never ads.
const GA_ID = '';
if (/^G-[A-Z0-9]+$/.test(GA_ID)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  const noAds = {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'};
  gtag('consent', 'default', {...noAds, analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE',
    'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI',
    'ES', 'SE', 'GB', 'CH']});
  gtag('consent', 'default', {...noAds, analytics_storage: 'granted'});
  gtag('js', new Date());
  gtag('config', GA_ID, {allow_google_signals: false, allow_ad_personalization_signals: false});
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(tag);

  // what matters: who taps "Message", what people pick in the estimator, which language they read
  for (const a of document.querySelectorAll('a[data-lead]')) {
    a.addEventListener('click', () => gtag('event', 'generate_lead', {method: 'instagram_dm', placement: a.dataset.lead}));
  }
  let picked = 0;
  for (const input of document.querySelectorAll('.seg input')) input.addEventListener('change', () => {
    clearTimeout(picked);
    picked = setTimeout(() => gtag('event', 'estimate', {from: val('from'), need: val('need'), home: val('home')}), 1500);
  });
  $('#b-en').addEventListener('click', () => gtag('event', 'select_language', {language: 'en'}));
  $('#b-es').addEventListener('click', () => gtag('event', 'select_language', {language: 'es'}));
} else {
  // no ID yet: don't claim in the footer that visits are counted
  const note = document.querySelector('[data-i="stats"]');
  if (note) note.hidden = true;
}
}
