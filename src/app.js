(function(){
'use strict';
/* ================= contenido ================= */
const BASE = CONTENT;
const BASE_PIDS = new Set(BASE.players.map(p => p.id));
let CT = mergeContent(BASE, []);
let CH = {}, RD = {}, PL = {};
function reindex(){ CH = {}; CT.chunks.forEach(c => { CH[c.id] = c; }); RD = {}; CT.readings.forEach(r => { RD[r.id] = r; }); PL = {}; CT.players.forEach(p => { PL[p.id] = p; }); }
reindex();
let PACKS = [];

/* ================= estado y guardado ================= */
const KEY = 'hoops-english-v1', PKEY = 'hoops-english-packs-v1';
/* ¿Puede este sitio guardar el avance? Abierta como archivo (file:, content:…) el almacenamiento no sobrevive al cierre en las tabletas. */
const STORE = (function(){ let ok = false; const proto = (typeof location !== 'undefined' && location.protocol) || ''; try { const k = 'hoops-english-probe'; localStorage.setItem(k, '1'); ok = localStorage.getItem(k) === '1'; localStorage.removeItem(k); } catch(e) {} return {ok: ok, web: proto === 'https:' || proto === 'http:', persisted: null}; })();
function askPersist(){ try { if (STORE.web && STORE.ok && navigator.storage && navigator.storage.persist) navigator.storage.persist().then(v => { STORE.persisted = !!v; if (view === 'parents') render(); }).catch(() => {}); } catch(e) {} }
/* Versión instalable (GitHub Pages): service worker para funcionar sin conexión */
const PWA = typeof HOOPS_PWA !== 'undefined' && HOOPS_PWA === true;
function regSW(){ try { if (PWA && window.isSecureContext && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch(e) {} }
function isInstalled(){ try { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; } catch(e) { return false; } }
function installHelp(){
  if (!PWA) return '';
  if (isInstalled()) return '<p class="muted">Instalada en este dispositivo. Ábrela siempre desde su icono.</p>';
  return '<details class="paste"><summary>Instalarla en la tableta</summary>' +
    '<p><b>Android (Chrome):</b> menú ⋮ → «Instalar aplicación» o «Añadir a pantalla de inicio».</p>' +
    '<p><b>iPad (Safari):</b> botón Compartir → «Añadir a pantalla de inicio».</p>' +
    '<p>Ábrela siempre desde ese icono: así guarda el avance y funciona sin conexión. En iPad, el icono y Safari guardan cada uno su propio avance.</p></details>';
}
function storeWarn(){
  if (!STORE.web) return '<div class="warn" role="alert"><p><b>Así no se guarda el avance.</b> La app está abierta como archivo: al cerrarla se pierde lo hecho y no llegan lecturas nuevas.</p><p>Ábrela desde su enlace en el navegador. Más detalles en la Zona de adultos.</p></div>';
  if (!STORE.ok) return '<div class="warn" role="alert"><p><b>Este navegador no deja guardar el avance</b> (quizá está en modo incógnito). Al cerrar se perderá lo hecho.</p></div>';
  return '';
}
const DEF_FAVS = ['luka','wemby','sga','jokic','curry','lebron','ant','mara'];
function defaultState(){ return {v:1, name:'', items:{}, reads:{}, trucos:{}, talk:{n:0, cmp:0, log:[]}, sessions:0, answers:0, correct:0, stars:0, log:[],
  settings:{pace:'normal', listen:true, autoread:true, sound:true, voice:'en-US', rate:0.85, favs:DEF_FAVS.slice(), favsAt:0, off:[]}, updatedAt:0}; }
function merge(def, s){
  if (!s || typeof s !== 'object') return def;
  const o = Object.assign({}, def, s);
  o.settings = Object.assign({}, def.settings, s.settings || {});
  ['favs','off'].forEach(k => { if (!Array.isArray(o.settings[k])) o.settings[k] = def.settings[k].slice(); });
  ['items','reads','trucos'].forEach(k => { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; });
  o.talk = Object.assign({n:0, cmp:0, log:[]}, s.talk || {}); if (!Array.isArray(o.talk.log)) o.talk.log = [];
  const num = (v, d) => (typeof v === 'number' && isFinite(v)) ? v : d;
  const clean = {}; Object.keys(o.items).slice(0, 2000).forEach(id => { const v = o.items[id]; if (!/^[a-z0-9-]{1,40}$/.test(id) || !v || typeof v !== 'object') return; const n0 = newItem(); const r = {}; Object.keys(n0).forEach(k => { r[k] = num(v[k], n0[k]); }); r.b = Math.max(-1, Math.min(5, Math.round(r.b))); clean[id] = r; }); o.items = clean;
  ['reads','trucos'].forEach(k => { const c = {}; Object.keys(o[k]).slice(0, 500).forEach(id => { const v = o[k][id]; if (/^[a-z0-9-]{1,40}$/.test(id) && v && typeof v === 'object') c[id] = v; }); o[k] = c; });
  ['sessions','answers','correct','stars','updatedAt','lastTrain'].forEach(k => { o[k] = num(o[k], 0); });
  o.name = typeof o.name === 'string' ? o.name.slice(0, 24) : '';
  if (!Array.isArray(o.log)) o.log = []; o.log = o.log.filter(x => x && typeof x === 'object' && typeof x.t === 'number').slice(-400);
  o.talk.log = o.talk.log.filter(x => x && typeof x === 'object' && typeof x.t === 'number').slice(-100); o.talk.n = num(o.talk.n, 0); o.talk.cmp = num(o.talk.cmp, 0);
  const st = o.settings; st.favs = st.favs.filter(x => typeof x === 'string').slice(0, 30); st.off = st.off.filter(x => typeof x === 'string').slice(0, 200);
  if (!PACE[st.pace]) st.pace = 'normal'; if (st.voice !== 'en-GB') st.voice = 'en-US'; if ([0.75, 0.85, 1].indexOf(st.rate) < 0) st.rate = 0.85;
  ['listen','autoread','sound'].forEach(k => { st[k] = st[k] !== false; }); st.favsAt = num(st.favsAt, 0);
  return o;
}
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s ? merge(defaultState(), s) : defaultState(); } catch(e) { return defaultState(); } }
let state = load();
function item(id){ return state.items[id] || (state.items[id] = newItem()); }
let db = null, uid = null, synced = false, saveT = null, cloudTried = false, dlP = null;
const docPath = () => 'data/users/' + uid + '/hoops-english';
function save(){ state.updatedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e) {} clearTimeout(saveT); saveT = setTimeout(pushRemote, 1200); }
async function pushRemote(){ if (!db || !uid) return; try { await db.doc(docPath()).set(JSON.parse(JSON.stringify(state))); synced = true; } catch(e) { synced = false; } }
function withTimeout(p, ms){ return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }

/* Contenido nuevo: 1) incrustado en la página, 2) archivo packs.json del artefacto (lo renueva la tarea semanal), 3) base de datos si hay sesión, 4) copia local para usar sin conexión. */
const PSRC = {cache: [], embed: [], file: [], db: []};
function recomputePacks(){ const byId = {}; ['cache','embed','file','db'].forEach(k => PSRC[k].forEach(p => { byId[p.id] = p; })); PACKS = Object.keys(byId).map(k => byId[k]); CT = mergeContent(BASE, PACKS); reindex(); }
function cachePacks(){ try { localStorage.setItem(PKEY, JSON.stringify(PSRC.file.concat(PSRC.db))); } catch(e) {} }
const cleanPacks = arr => (Array.isArray(arr) ? arr : []).map(p => sanitizePack(p, BASE_PIDS)).filter(Boolean);
(function initPacks(){
  try { PSRC.cache = cleanPacks(JSON.parse(localStorage.getItem(PKEY) || '[]')); } catch(e) {}
  try { PSRC.embed = cleanPacks(typeof EMBEDDED_PACKS !== 'undefined' ? EMBEDDED_PACKS : []); } catch(e) {}
  recomputePacks();
})();
async function fetchFilePacks(){
  try {
    if (typeof fetch !== 'function' || location.protocol === 'file:') return;
    const r = await withTimeout(fetch('packs.json', {cache: 'no-store'}), 10000); if (!r || !r.ok) return;
    const j = await r.json(); PSRC.file = cleanPacks(Array.isArray(j) ? j : (j && j.packs));
    recomputePacks(); cachePacks(); if (view !== 'train' && view !== 'reader') render();
  } catch(e) {}
}
function docsOf(snap){
  const out = [];
  if (!snap) return out;
  const push = d => { try { const data = typeof d.data === 'function' ? d.data() : (d.data || d); if (data) out.push(JSON.parse(JSON.stringify(data))); } catch(e) {} };
  if (Array.isArray(snap)) snap.forEach(push);
  else if (Array.isArray(snap.docs)) snap.docs.forEach(push);
  else if (typeof snap.forEach === 'function') snap.forEach(push);
  return out;
}
async function fetchPacks(){
  if (!db) return;
  try {
    const snap = await withTimeout(db.collection('packs').get(), 10000);
    const list = cleanPacks(docsOf(snap));
    if (list.length) { PSRC.db = list; recomputePacks(); cachePacks(); if (view !== 'train' && view !== 'reader') render(); }
  } catch(e) {}
}
async function syncFavs(push){
  if (!db) return;
  try {
    const ref = db.doc('config/favorites');
    if (push) { await ref.set({favs: state.settings.favs.slice(), updatedAt: state.settings.favsAt || Date.now()}); return; }
    const snap = await withTimeout(ref.get(), 10000);
    if (snap && snap.exists) { const d = JSON.parse(JSON.stringify(snap.data() || {}));
      if (Array.isArray(d.favs) && (d.updatedAt || 0) > (state.settings.favsAt || 0)) { state.settings.favs = d.favs.filter(x => typeof x === 'string').slice(0, 20); state.settings.favsAt = d.updatedAt; save(); }
      else if ((state.settings.favsAt || 0) > (d.updatedAt || 0)) await ref.set({favs: state.settings.favs.slice(), updatedAt: state.settings.favsAt});
    } else if (state.settings.favsAt) await ref.set({favs: state.settings.favs.slice(), updatedAt: state.settings.favsAt});
  } catch(e) {}
}
async function initCloud(){
  cloudTried = true;
  try {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    dlP = window.claude.use('downloads').catch(() => null);
    const r = await Promise.all([window.claude.use('db'), window.claude.use('user')]); const d = r[0], u = r[1]; if (!d) return;
    db = d; fetchPacks(); syncFavs(false);
    if (!u) return; const id = await u.id(); if (!id) return; uid = id;
    const snap = await withTimeout(db.doc(docPath()).get(), 10000);
    if (snap && snap.exists) { const remote = JSON.parse(JSON.stringify(snap.data() || {}));
      if ((remote.updatedAt || 0) > (state.updatedAt || 0)) { state = merge(defaultState(), remote); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e) {} synced = true; if (view !== 'train' && view !== 'reader') render(); return; } }
    if (state.updatedAt) await pushRemote(); else synced = true;
    if (view === 'parents') render();
  } catch(e) {}
}

/* ================= voz y sonido ================= */
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
let voices = [], spTok = 0;
function loadVoices(){ try { voices = speechSynthesis.getVoices() || []; } catch(e) { voices = []; } }
if (canSpeak) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch(e) {} }
function mkUtter(text, lang){
  const u = new SpeechSynthesisUtterance(lang && lang.indexOf('es') === 0 ? text : sayText(text));
  const L = lang || state.settings.voice || 'en-US'; u.lang = L; u.rate = L.indexOf('es') === 0 ? 0.95 : (state.settings.rate || 0.85);
  const prefs = L === 'en-GB' ? [/^en[-_]GB/i, /^en[-_]US/i, /^en/i] : L === 'en-US' ? [/^en[-_]US/i, /^en[-_]GB/i, /^en/i] : [/^es[-_]ES/i, /^es/i];
  for (const re of prefs) { const v = voices.find(x => re.test(x.lang)); if (v) { u.voice = v; break; } }
  return u;
}
function stopSpeak(){ spTok++; if (!canSpeak) return; try { speechSynthesis.cancel(); } catch(e) {} clearReadMark(); }
function speak(text, lang){ if (!canSpeak || !text) return; stopSpeak(); const my = spTok; setTimeout(() => { if (my !== spTok) return; try { speechSynthesis.speak(mkUtter(text, lang)); } catch(e) {} }, 60); }
function speakSeq(list, onIdx, onDone){
  if (!canSpeak || !list.length) return; stopSpeak(); const my = spTok; let i = 0;
  const next = () => { if (my !== spTok) return; if (i >= list.length) { clearReadMark(); if (onDone) onDone(); return; }
    if (onIdx) onIdx(i); let u; try { u = mkUtter(list[i].text, list[i].lang); } catch(e) { return; }
    u.onend = () => { if (my !== spTok) return; i++; next(); }; u.onerror = () => { if (my !== spTok) return; i++; next(); };
    try { speechSynthesis.speak(u); } catch(e) {} };
  setTimeout(next, 80);
}
let reading = false;
function clearReadMark(){ reading = false; document.querySelectorAll('.sn.now').forEach(el => el.classList.remove('now')); const b = document.querySelector('[data-a="readstop"]'); if (b) { b.dataset.a = 'readall'; b.innerHTML = SPK + '<span>Escuchar</span>'; } }
let actx = null;
function unlockAudio(){ if (actx) return; try { const Ctor = window.AudioContext || window.webkitAudioContext; if (Ctor) actx = new Ctor(); } catch(e) {} }
function ding(){ if (!actx || !state.settings.sound) return; try { const t = actx.currentTime; [660, 990].forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t0 = t + i * 0.09;
  o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.15, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
  o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + 0.3); }); } catch(e) {} }

/* ================= utilidades de dibujo ================= */
const $app = document.getElementById('app'), $sheet = document.getElementById('sheet');
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function spk(text, label, lang){ return canSpeak ? '<button class="speak" data-a="say" data-t="' + esc(text) + '"' + (lang ? ' data-l="' + lang + '"' : '') + ' aria-label="' + esc(label || 'Escuchar') + '">' + SPK + '</button>' : ''; }
const JCOL = [['#2E4A8C','#FFFFFF'],['#C9501A','#FFFFFF'],['#1F6E66','#FFFFFF'],['#5B3E96','#FFFFFF'],['#A3283A','#FFFFFF'],['#E2B33C','#16223F'],['#2F6B33','#FFFFFF'],['#3D78C4','#FFFFFF'],['#3A3A3A','#FFB23F']];
function jersey(pid, cls){
  const p = PL[pid] || {num:'?', short:'?'}; let h = 0; String(pid).split('').forEach(ch => { h = (h * 31 + ch.charCodeAt(0)) >>> 0; });
  const c = JCOL[h % JCOL.length]; const n = String(p.num || ''); const fs = n.length > 1 ? 24 : 28;
  return '<svg class="jersey' + (cls ? ' ' + cls : '') + '" viewBox="0 0 60 64" aria-hidden="true"><path d="M17 3h8q5 7 10 0h8l2 11q3 5 8 5v41q0 2-2 2H9q-2 0-2-2V19q5 0 8-5z" fill="' + c[0] + '" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/><path d="M25 3q5 7 10 0" fill="none" stroke="' + c[1] + '" stroke-width="2.5"/><text x="30" y="49" text-anchor="middle" font-size="' + fs + '" fill="' + c[1] + '">' + esc(n) + '</text></svg>';
}
function fmtDate(d){ const m = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC']; const p = String(d).split('-'); return p.length === 3 ? (+p[2]) + ' ' + m[(+p[1]) - 1] : d; }
function ledCells(box){ return (box || []).map(x => '<div><b' + (String(x[1]).length > 4 ? ' class="long"' : '') + '>' + esc(x[1]) + '</b><small>' + esc(x[0]) + '</small></div>').join(''); }
function heat(r){ return !r || r.b < 0 ? 'hn' : r.b <= 1 ? 'h1' : r.b === 2 ? 'h2' : r.b === 3 ? 'h3' : 'h4'; }
function lemma(c){ return c.en + (c.past && c.past !== c.en ? ' → ' + c.past : ''); }
function courtTag(c){ return c.court ? '<span class="tag">🏀 sobre todo de baloncesto</span>' : '<span class="tag">💬 de uso diario</span>'; }
function markEx(ex){ const p = splitEx(ex); return p ? esc(p.pre) + '<mark>' + esc(p.ans) + '</mark>' + esc(p.post) : esc(ex); }
function exOne(c){ const src = c.ev || c.ex, es = c.ev ? c.evEs : c.exEs; return '<div class="ex2"><span class="say-row"><span><span lang="en">' + markEx(src) + '</span><span class="es">' + esc(es) + '</span></span>' + spk(plainEx(src), 'Escuchar la frase') + '</span></div>'; }
function exBlock(c){
  let h = '<div class="ex2"><span class="say-row"><span><span lang="en">' + markEx(c.ex) + '</span><span class="es">' + esc(c.exEs) + '</span></span>' + spk(plainEx(c.ex), 'Escuchar la frase') + '</span></div>';
  if (c.ev) h += '<div class="ex2"><span class="say-row"><span><span lang="en">' + markEx(c.ev) + '</span><span class="es">' + esc(c.evEs) + '</span></span>' + spk(plainEx(c.ev), 'Escuchar la frase') + '</span></div>';
  return h;
}
const PRAISE = ['¡Bien!','¡Canasta!','¡Eso es!','¡Correcto!','¡De tres!'];
let view = 'home', S = null, RS = null, TS = null, TK = {tab:'opina', fid:null, fill:{}, slot:null, cmp:null}, G = null, P = {resetAsk:false}, flash = '', sheet = null, RF = 'all';
function go(v){ stopSpeak(); view = v; sheet = null; render(); window.scrollTo(0, 0); }

/* ================= recomendaciones ================= */
function readingDone(id){ const r = state.reads[id]; return !!(r && r.done); }
function readingOrder(){
  const favs = new Set(state.settings.favs || []); const idx = {}; CT.readings.forEach((r, i) => { idx[r.id] = i; });
  const pr = r => (r.src !== 'base' ? 0 : 1) * 4 + (r.players.some(p => favs.has(p) || (PL[p] && PL[p].es)) ? 0 : 1);
  return CT.readings.slice().sort((a, b) => pr(a) - pr(b) || (a.src !== 'base' && b.src !== 'base' ? (a.date < b.date ? 1 : -1) : idx[a.id] - idx[b.id]));
}
function nextReading(){ const list = readingOrder(); return list.find(r => !readingDone(r.id)) || list[0]; }
function newPackReadings(){ return CT.readings.filter(r => r.src !== 'base' && !readingDone(r.id)).length; }
function mastered(){ return CT.chunks.filter(c => state.items[c.id] && state.items[c.id].b >= 3).length; }
function seenChunk(id){ const r = item(id); if (!r.seen && r.b < 0) { r.seen = Date.now(); return true; } return false; }

/* ================= movimiento: el marcador cuenta al abrir; la estrella salta al ganarla ================= */
let counted = false, shownStars = state.stars;
const reduceMotion = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) { return false; } };
function homeMotion(){
  const pill = document.querySelector('.starpill');
  if (pill && state.stars > shownStars && !reduceMotion()) pill.classList.add('bump');
  shownStars = state.stars;
  if (counted || reduceMotion()) { counted = true; return; } counted = true;
  const cells = Array.from(document.querySelectorAll('.board .led b')).filter(el => /^\d+(\.\d)?$/.test(el.textContent));
  const targets = cells.map(el => ({el, v: parseFloat(el.textContent), dec: el.textContent.indexOf('.') >= 0}));
  const t0 = performance.now(), dur = 900;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    targets.forEach(x => { if (document.contains(x.el)) x.el.textContent = x.dec ? (x.v * e).toFixed(1) : String(Math.round(x.v * e)); });
    if (k < 1) requestAnimationFrame(step); };
  targets.forEach(x => { x.el.textContent = x.dec ? '0.0' : '0'; }); requestAnimationFrame(step);
}

/* ================= vistas ================= */
function render(){
  const f = {home:vHome, readings:vReadings, reader:vReader, train:vTrain, end:vEnd, trucos:vTrucos, truco:vTruco, talk:vTalk, progress:vProgress, gate:vGate, parents:vParents}[view] || vHome;
  $app.innerHTML = f(); renderSheet();
  if (view === 'home') homeMotion();
  if (view === 'gate') { const g = document.getElementById('gate'); if (g) g.focus(); }
}

function vHome(){
  const r = nextReading(); const pv = buildSession(state, CT.chunks, Date.now(), {rnd: () => 0.5});
  let sub = 'No hay expresiones activas.';
  if (pv) { const nq = pv.steps.filter(s => s.t === 'q').length, nn = pv.newIds.length, rev = nq - nn;
    sub = (pv.due === 0 && nn === 0) ? '¡Todo al día! Si quieres, repaso extra.' : [rev > 0 ? rev + ' para repasar' : '', nn > 0 ? nn + (nn === 1 ? ' nueva' : ' nuevas') : ''].filter(Boolean).join(' · ') + ' · unos 6 minutos'; }
  const reads = CT.readings.filter(x => readingDone(x.id)).length, tdone = CT.trucos.filter(t => state.trucos[t.id] && state.trucos[t.id].done).length;
  const np = newPackReadings();
  let h = '<header class="top"><div><p class="logo">Hoops<b>English</b></p><p class="hello">' + (state.name ? 'Hola, ' + esc(state.name) + ' · ' : '') + 'Lee la NBA en inglés</p></div><span class="starpill" aria-label="' + state.stars + ' estrellas">★ ' + state.stars + '</span></header>';
  if (flash) h += '<p class="flash" role="status">' + esc(flash) + '</p>';
  h += storeWarn();
  const today = sod(Date.now());
  const didTrain = (state.lastTrain || 0) >= today, didRead = Object.keys(state.reads).some(id => (state.reads[id].t || 0) >= today), didTalk = (state.talk.log || []).some(x => x.t >= today);
  h += '<div class="today" role="group" aria-label="Plan de hoy"><span class="tl">Hoy</span>' + [[didTrain, 'Entreno'], [didRead, 'Lectura'], [didTalk, 'Habla']].map(x => '<span class="tp' + (x[0] ? ' y' : '') + '">' + (x[0] ? '✓ ' : '') + x[1] + (x[0] ? '<span class="sr"> hecho</span>' : '<span class="sr"> pendiente</span>') + '</span>').join('') + '</div>';
  if (r) {
    const p0 = r.players[0]; const done = readingDone(r.id);
    h += '<section class="board" aria-label="Próxima lectura"><div class="board-top"><span class="kind' + (r.src !== 'base' ? ' new' : '') + '">' + (r.src !== 'base' ? 'NUEVA · ' : '') + KINDS[r.kind] + '</span><span class="bdate">' + fmtDate(r.date) + '</span></div>' +
      '<div class="board-main">' + jersey(p0) + '<div><p class="who">' + esc(r.players.map(p => PL[p] ? PL[p].name : p).join(' · ')) + '</p><h1 class="headline" lang="en">' + esc(r.title) + '</h1><p class="kicker">' + esc(r.kicker) + '</p></div></div>' +
      (r.box && r.box.length ? '<div class="led">' + ledCells(r.box) + '</div>' : '') +
      '<button class="primary wide" data-a="read" data-id="' + r.id + '">' + (done ? 'Volver a leer' : 'Leer la ' + (r.kind === 'bio' ? 'biografía' : 'crónica')) + '</button></section>';
  }
  h += '<button class="mission" data-a="train"><span><b>Entreno de hoy</b><small>' + esc(sub) + '</small></span><span class="go">Empezar</span></button>';
  const more = readingOrder().filter(x => !readingDone(x.id) && (!r || x.id !== r.id)).slice(0, 3);
  if (more.length) h += '<section class="shelf" aria-label="Otras lecturas"><h2 class="sec-h">Otras lecturas</h2><div class="shelf-row">' + more.map(x => '<button class="scard" data-a="read" data-id="' + x.id + '">' + jersey(x.players[0], 'sm') + '<span><span class="k">' + KINDS[x.kind] + ' · ' + esc(PL[x.players[0]] ? PL[x.players[0]].short : '') + '</span><b lang="en">' + esc(x.title) + '</b></span></button>').join('') + '</div></section>';
  h += '<nav class="navgrid" aria-label="Secciones">' +
    '<button class="navtile" data-a="nav" data-v="readings"><span class="num">' + reads + '/' + CT.readings.length + '</span><b>Lecturas</b><small>leídas' + (np ? ' · ' + np + (np === 1 ? ' nueva' : ' nuevas') : '') + '</small></button>' +
    '<button class="navtile" data-a="nav" data-v="trucos"><span class="num">' + tdone + '/' + CT.trucos.length + '</span><b>Trucos</b><small>aprendidos</small></button>' +
    '<button class="navtile" data-a="nav" data-v="talk"><span class="num">' + state.talk.n + '</span><b>Habla</b><small>' + (state.talk.n === 1 ? 'frase dicha' : 'frases dichas') + ' en voz alta</small></button>' +
    '<button class="navtile" data-a="nav" data-v="progress"><span class="num">' + mastered() + '/' + CT.chunks.length + '</span><b>Mi progreso</b><small>expresiones dominadas</small></button></nav>';
  h += '<div class="foot"><button class="link" data-a="gate">Zona de adultos</button></div>';
  return h;
}

/* ----- lecturas ----- */
function vReadings(){
  const favs = new Set(state.settings.favs || []);
  const withR = CT.players.filter(p => CT.readings.some(r => r.players.includes(p.id)));
  const chips = [['all','Todas'],['es','Españoles 🇪🇸'],['fav','Favoritos ★']].concat(withR.map(p => [p.id, p.short]));
  let list = readingOrder();
  if (RF === 'es') list = list.filter(r => r.players.some(p => PL[p] && PL[p].es));
  else if (RF === 'fav') list = list.filter(r => r.players.some(p => favs.has(p)));
  else if (RF !== 'all') list = list.filter(r => r.players.includes(RF));
  let h = '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Lecturas</h2></div>' +
    '<div class="chips" role="group" aria-label="Filtrar lecturas">' + chips.map(c => '<button class="chip' + (RF === c[0] ? ' on' : '') + '" aria-pressed="' + (RF === c[0]) + '" data-a="rf" data-f="' + c[0] + '">' + esc(c[1]) + '</button>').join('') + '</div>';
  if (!list.length) h += '<p class="muted">No hay lecturas con este filtro todavía.</p>';
  h += '<div class="rlist">' + list.map(r => {
    const st = state.reads[r.id] || {}; const isNew = r.src !== 'base' && !st.done;
    const marks = [['Rookie', st.rookie], ['Preguntas' + (st.q ? ' ' + st.q.ok + '/' + st.q.n : ''), st.q], ['Pro', st.pro], ['nba.com', st.real]];
    return '<button class="rcard' + (st.done ? ' done' : '') + '" data-a="read" data-id="' + r.id + '">' + jersey(r.players[0], 'sm') + '<span><span class="rmeta"><span class="k' + (isNew ? ' new' : '') + '">' + (isNew ? 'NUEVA · ' : '') + KINDS[r.kind] + '</span><span>' + fmtDate(r.date) + '</span><span>' + esc(r.players.map(p => PL[p] ? PL[p].short : p).join(' · ')) + '</span></span><h3 lang="en">' + esc(r.title) + '</h3><span class="sub">' + esc(r.kicker) + '</span>' +
      (st.rookie ? '<span class="marks">' + marks.map(m => '<span class="' + (m[1] ? 'y' : '') + '">' + (m[1] ? '✓ ' : '') + esc(m[0]) + '</span>').join('') + '</span>' : '') + '</span></button>';
  }).join('') + '</div>';
  return h;
}

const STEPS = ['Calienta','Lee','Comprueba','Modo Pro','nba.com'];
const STEPDESC = ['calienta con los números','lee la versión Rookie','comprueba lo que has entendido','lee la versión Pro','abre el artículo de verdad'];
function openReading(id){
  const r = RD[id]; if (!r) return;
  RS = {id, step:0, pred:null, qi:0, qo:r.questions.map(() => shuffle([0,1,2,3], Math.random)), ans:[], showEs:{}, self:null};
  const st = state.reads[id]; if (st && st.done) RS.step = 1;
  go('reader');
}
function readingChunks(r){ const ids = []; r.rookie.concat(r.pro || []).forEach(p => parseMarkup(p).forEach(t => { if (t.k === 'c' && CH[t.id] && ids.indexOf(t.id) < 0) ids.push(t.id); })); return ids; }
function renderTokens(toks){
  return toks.map(t => {
    if (t.k === 't') return esc(t.s);
    if (t.k === 'c') { if (!CH[t.id]) return esc(t.s); const r = state.items[t.id]; return '<button class="ck' + (r && r.b >= 0 ? ' known' : '') + '" data-a="gloss" data-id="' + t.id + '" data-s="' + esc(t.s) + '">' + esc(t.s) + '</button>'; }
    return '<button class="gl" data-a="gl" data-s="' + esc(t.s) + '" data-es="' + esc(t.es) + '">' + esc(t.s) + '</button>';
  }).join('');
}
function renderText(pars, key){
  return '<div class="text" lang="en" id="txt-' + key + '">' + pars.map((par, pi) => '<p>' + splitSentences(par).map((s, si) => '<span class="sn" data-sn="' + key + pi + '-' + si + '">' + renderTokens(parseMarkup(s)) + '</span>').join(' ') + '</p>').join('') + '</div>';
}
function textTools(key, lvl){ return '<div class="texttools"><span class="lvl">' + esc(lvl || '') + '</span>' + (canSpeak ? '<button class="ghost" data-a="readall" data-k="' + key + '">' + SPK + '<span>Escuchar</span></button>' : '') +
  '<p class="legendline"><span><i class="a">amarillo</i> expresión para tu entreno</span><span><i class="b">punteado</i> ayuda</span></p></div>'; }
function vReader(){
  const r = RD[RS.id]; if (!r) return vReadings();
  const st = state.reads[r.id] || {};
  let h = '<div class="backrow"><button class="iconbtn" data-a="nav" data-v="readings" aria-label="Volver a las lecturas">←</button><h2>' + esc(r.title) + '</h2></div>';
  h += '<div class="steps" aria-hidden="true">' + STEPS.map((s, i) => '<span class="' + (i < RS.step ? 'd' : i === RS.step ? 'c' : '') + '"></span>').join('') + '</div><p class="stepnow">Paso ' + (RS.step + 1) + ' de 5: ' + STEPDESC[RS.step] + '</p>';
  if (RS.step === 0) {
    h += '<section class="board"><div class="board-top"><span class="kind">' + KINDS[r.kind] + '</span><span class="bdate">' + fmtDate(r.date) + '</span></div><div class="board-main">' + jersey(r.players[0]) + '<div><p class="who">' + esc(r.players.map(p => PL[p] ? PL[p].name : p).join(' · ')) + '</p><p class="kicker">' + esc(r.kicker) + '</p></div></div>' +
      (r.box && r.box.length ? '<div class="led">' + ledCells(r.box) + '</div>' + (r.boxNote ? '<p class="boardnote">' + esc(r.boxNote) + '</p>' : '') : '') + '</section>';
    if (r.predict) {
      h += '<div class="card"><p class="qtitle">' + esc(r.predict.q) + '</p><div class="opts g2">' + r.predict.o.map((o, i) => '<button class="opt c' + (RS.pred === i ? ' sel' : '') + '" data-a="pred" data-i="' + i + '"><span>' + esc(o) + '</span></button>').join('') + '</div>' +
        '<p class="note">Aquí no hay acierto ni fallo: es tu apuesta. Lo comprobarás leyendo.</p></div>';
    }
    h += '<div class="actionbar"><button class="primary wide" data-a="rstep" data-s="1"' + (r.predict && RS.pred == null ? ' disabled' : '') + '>Empezar a leer</button></div>';
    return h;
  }
  if (RS.step === 1) {
    h += '<div class="card">' + textTools('r', 'Rookie') + renderText(r.rookie, 'r') + '</div>' +
      '<div class="actionbar flow"><button class="primary wide" data-a="rstep" data-s="2">Ya lo he leído</button></div>';
    return h;
  }
  if (RS.step === 2) {
    const n = r.questions.length;
    if (RS.qi >= n) {
      const ok = RS.ans.filter(a => a && a.ok).length;
      h += '<div class="card"><p class="score"><b>' + ok + ' de ' + n + '</b> bien</p>' +
        (r.predict && RS.pred != null ? '<p>Tu apuesta: <b>' + esc(r.predict.o[RS.pred]) + '</b>. El dato real: <b>' + esc(r.predict.o[r.predict.a]) + '</b>.</p>' : '') +
        '<p class="muted">' + (ok === n ? 'Lo has entendido todo. ¿Te atreves con la versión Pro, escrita como en nba.com?' : 'Las respuestas estaban en el texto. La versión Pro cuenta lo mismo con palabras de periodista.') + '</p></div>' +
        '<div class="actionbar"><button class="primary wide" data-a="rstep" data-s="3">Pasar al modo Pro</button></div>';
      return h;
    }
    const q = r.questions[RS.qi], a = RS.ans[RS.qi], order = RS.qo[RS.qi];
    h += '<div class="card"><p class="eyebrow">Pregunta ' + (RS.qi + 1) + ' de ' + n + '</p><div class="say-row"><p class="qtitle" lang="en">' + esc(q.q) + '</p>' + spk(q.q, 'Escuchar la pregunta') + '</div>' +
      (RS.showEs[RS.qi] ? '<p class="muted">' + esc(q.qes) + '</p>' : (q.qes ? '<button class="link" style="align-self:flex-start;padding:4px 0" data-a="qes">Ver la pregunta en español</button>' : '')) +
      '<div class="opts">' + order.map(i => { let cls = 'opt'; if (a) { if (i === q.a) cls += ' isok'; else if (i === a.pick) cls += ' isko'; else cls += ' dim'; }
        return '<button class="' + cls + '" lang="en" data-a="rq" data-i="' + i + '"' + (a ? ' disabled' : '') + '><span>' + esc(q.o[i]) + '</span></button>'; }).join('') + '</div>';
    if (a) h += '<div class="fb ' + (a.ok ? 'ok' : 'ko') + '" role="status"><p class="v">' + (a.ok ? PRAISE[RS.qi % PRAISE.length] : 'Era: ' + esc(q.o[q.a])) + '</p>' + (q.ev ? '<p class="evline">En el texto: «' + esc(q.ev) + '»</p>' : '') + '</div><div class="actionbar"><button class="primary wide" data-a="rqnext">Seguir</button></div>';
    h += '</div>';
    return h;
  }
  if (RS.step === 3) {
    if (!r.pro || !r.pro.length) { RS.step = 4; return vReader(); }
    h += '<div class="card"><p class="muted" style="font-size:16px">Es la misma historia, con el idioma de los periodistas. No hace falta entenderlo todo: busca los nombres y los números que ya conoces.</p>' + textTools('p', 'Pro') + renderText(r.pro, 'p') + '</div>' +
      '<div class="card" style="margin-top:14px"><p class="qtitle">¿Cuánto has entendido?</p><div class="self">' + [[3,'Casi todo'],[2,'La mitad'],[1,'Poco']].map(x => '<button class="opt c' + (RS.self === x[0] ? ' sel' : '') + '" data-a="self" data-i="' + x[0] + '"><span>' + x[1] + '</span></button>').join('') + '</div>' +
      '<button class="primary wide" data-a="rstep" data-s="4"' + (RS.self == null ? ' disabled' : '') + '>Ir al artículo de verdad</button></div>';
    return h;
  }
  const already = !!st.done;
  h += '<div class="card"><p class="eyebrow">El artículo de verdad</p><p>Ahora ábrelo en nba.com. Está en inglés de verdad, así que no vas a entenderlo todo, y es normal. Busca:</p><ul style="margin:0;padding-left:22px;font-size:17px"><li>los números que ya conoces,</li><li>las expresiones que has marcado en amarillo,</li><li>una frase que entiendas entera.</li></ul>' +
    '<div class="srclist">' + r.sources.map((s, i) => '<a class="src" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" data-a="src" data-i="' + i + '"><span><small>NBA.COM</small><b>' + esc(s.title) + '</b></span><span class="arrow" aria-hidden="true">↗</span></a>').join('') + '</div>' +
    '<p class="note">Los textos de esta app están escritos para ti con los datos de estos artículos. Las fotos y los vídeos, míralos en nba.com.</p></div>' +
    '<div class="actionbar"><button class="primary wide" data-a="rdone">' + (already ? 'Terminar' : 'Terminar lectura · ★ +1') + '</button></div>';
  return h;
}
function finishReading(){
  const r = RD[RS.id]; const st = state.reads[r.id] || (state.reads[r.id] = {}); let added = 0;
  readingChunks(r).forEach(id => { if (seenChunk(id)) added++; });
  const first = !st.done; st.done = 1; st.t = Date.now(); if (first) state.stars++;
  save();
  flash = (first ? '★ +1. ' : '') + (added ? added + (added === 1 ? ' expresión nueva entra' : ' expresiones nuevas entran') + ' en tu entreno.' : 'Lectura terminada.');
  RS = null; go('home');
}

/* ----- hoja de glosa ----- */
function renderSheet(){
  if (!sheet) { $sheet.innerHTML = ''; return; }
  let h = '<div class="sheet-back" data-a="sheetx"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Significado"><div class="sheet-in">';
  if (sheet.k === 'c') { const c = CH[sheet.id];
    h += '<div class="sheet-h"><b lang="en">' + esc(sheet.s) + '</b>' + spk(sheet.s, 'Escuchar') + '<button class="iconbtn" data-a="sheetx" aria-label="Cerrar">✕</button></div>' +
      '<p class="es">' + esc(c.es) + '</p><div class="row"><span class="tag">' + esc(lemma(c)) + '</span>' + courtTag(c) + '</div>' + exBlock(c) + (c.tip ? '<p class="hint">' + esc(c.tip) + '</p>' : '') +
      '<p class="note">' + (item(c.id).b >= 0 ? 'Ya está en tu entreno.' : '★ Entra en tu entreno de hoy.') + '</p>';
  } else {
    h += '<div class="sheet-h"><b lang="en">' + esc(sheet.s) + '</b>' + spk(sheet.s, 'Escuchar') + '<button class="iconbtn" data-a="sheetx" aria-label="Cerrar">✕</button></div><p class="es">' + esc(sheet.es) + '</p>';
  }
  h += '</div></div>'; $sheet.innerHTML = h;
  const x = $sheet.querySelector('.sheet [data-a="sheetx"]'); if (x) x.focus();
}
let sheetOpener = null;
function closeSheet(){ sheet = null; renderSheet(); if (sheetOpener && document.contains(sheetOpener)) sheetOpener.focus(); sheetOpener = null; }

/* ----- entreno ----- */
function startTrain(){
  const built = buildSession(state, CT.chunks, Date.now(), {});
  if (!built) { flash = 'No hay expresiones activas. Se activan en la zona de adultos.'; go('home'); return; }
  flash = '';
  S = {steps:built.steps, i:0, retried:{}, answered:0, correct:0, ids:{}, newIds:[], won:[], quitAsk:false, cur:null};
  enterStep(); go('train'); speakStep();
}
function enterStep(){
  const st = S.steps[S.i]; const c = CH[st.id]; const r = item(st.id); S.quitAsk = false;
  if (st.t === 'intro') { if (r.b < 0) { r.b = 0; r.d = Date.now(); S.newIds.push(st.id); save(); } S.cur = null; return; }
  if (r.b < 0) { r.b = 0; r.d = Date.now(); }
  const mode = pickMode(c, r, state.settings, canSpeak, Math.random, !!st.retry);
  const cur = {id:st.id, mode, done:false, ok:false, choice:null, won:false, retryQueued:false, ctxEv: !!c.ev && (r.ok % 2 === 1), showEs:false};
  if (mode === 'meaning' || mode === 'listen') cur.opts = meaningOptions(c, CT.chunks, r, Math.random);
  if (mode === 'cloze') cur.opts = clozeOptions(c, Math.random);
  if (mode === 'build') { const b = buildSentence(c); cur.b = b; cur.tiles = makeTiles(b.words, [], Math.random); cur.used = []; cur.pos = 0; cur.errors = 0; cur.wrong = -1; }
  S.cur = cur;
}
function speakStep(){
  if (!state.settings.autoread || !S) return; const st = S.steps[S.i]; if (!st) return; const c = CH[st.id];
  if (st.t === 'intro') { speakSeq([{text:c.en}, {text:c.es, lang:'es-ES'}]); return; }
  if (S.cur && S.cur.mode === 'listen') speakSeq([{text:splitEx(c.ex).ans}, {text:plainEx(c.ex)}]);
  else if (S.cur && S.cur.mode === 'meaning') speak(plainEx(S.cur.ctxEv ? c.ev : c.ex));
}
function finishQ(ok, choice){
  const cur = S.cur; if (!cur || cur.done) return;
  cur.done = true; cur.ok = ok; cur.choice = choice;
  const r = item(cur.id), before = r.b, now = Date.now();
  grade(r, ok, now);
  state.answers++; if (ok) state.correct++;
  state.log.push({id:cur.id, t:now, ok:ok ? 1 : 0, m:cur.mode}); if (state.log.length > 400) state.log = state.log.slice(-400);
  S.answered++; if (ok) S.correct++; S.ids[cur.id] = 1;
  if (before < 3 && r.b >= 3) { cur.won = true; S.won.push(cur.id); }
  if (!ok && !S.retried[cur.id]) { S.retried[cur.id] = 1; S.steps.splice(Math.min(S.i + 3, S.steps.length), 0, {t:'q', id:cur.id, retry:true}); cur.retryQueued = true; }
  save(); if (ok) ding(); render();
  if (state.settings.autoread) { const c = CH[cur.id]; setTimeout(() => speak(plainEx(c.ex)), ok ? 380 : 200); }
}
function tapTile(k){
  const cur = S.cur; if (!cur || cur.done || cur.mode !== 'build') return;
  if (cur.used.indexOf(k) >= 0) return;
  if (tileKey(cur.tiles[k]) === tileKey(cur.b.words[cur.pos])) { cur.used.push(k); cur.pos++; cur.wrong = -1; if (cur.pos >= cur.b.words.length) { finishQ(cur.errors <= 1, null); return; } }
  else { cur.errors++; cur.wrong = k; }
  render();
}
function advance(){
  if (!S || (S.cur && !S.cur.done)) return;
  S.i++;
  if (S.i >= S.steps.length) { state.sessions++; state.stars++; state.lastTrain = Date.now(); save(); go('end'); return; }
  enterStep(); render(); window.scrollTo(0, 0); speakStep();
}
function vTrain(){
  if (!S) return vHome();
  const st = S.steps[S.i], total = S.steps.length, done = S.i + ((st.t === 'intro' || (S.cur && S.cur.done)) ? 0.5 : 0); const c = CH[st.id];
  let h = '<div class="ses"><div class="ses-top"><button class="iconbtn" data-a="quit" aria-label="Salir del entreno">✕</button><div class="prog" aria-hidden="true"><i style="width:' + Math.round(done / total * 100) + '%"></i></div><span class="count">' + (S.i + 1) + '/' + total + '</span></div>';
  if (S.quitAsk) h += '<div class="quitask"><p>¿Salir del entreno? Lo que ya has contestado está guardado.</p><div class="row"><button class="ghost" data-a="quitno">Seguir</button><button class="primary sm" data-a="quityes">Salir</button></div></div>';
  if (st.t === 'intro') {
    return h + '<div class="qcard"><span class="tag new">Expresión nueva</span><div class="say-row"><p class="big-en" lang="en">' + esc(lemma(c)) + '</p>' + spk(c.en, 'Escuchar') + '</div><p class="big-es">' + esc(c.es) + '</p>' + courtTag(c) + exBlock(c) + (c.tip ? '<p class="hint">' + esc(c.tip) + '</p>' : '') + '</div><div class="actionbar"><button class="primary wide" data-a="next">¡La tengo!</button></div></div>';
  }
  const cur = S.cur; const tag = st.retry ? '<span class="tag">Otra vez</span>' : '';
  if (cur.mode === 'meaning') {
    const src = cur.ctxEv ? c.ev : c.ex;
    h += '<div class="qcard">' + tag + '<p class="ask">¿Qué significa lo marcado?</p><div class="say-row"><p class="sent" lang="en">' + markEx(src) + '</p>' + spk(plainEx(src), 'Escuchar la frase') + '</div></div>' + optsEs(cur);
  } else if (cur.mode === 'listen') {
    h += '<div class="qcard">' + tag + '<p class="ask">Escucha. ¿Qué significa la expresión?</p><button class="bigspeak" data-a="listen" aria-label="Escuchar otra vez">' + SPK + '<span>Escuchar</span></button></div>' + optsEs(cur);
  } else if (cur.mode === 'cloze') {
    const p = splitEx(c.ex);
    h += '<div class="qcard">' + tag + '<p class="ask">Completa la frase</p><p class="sent" lang="en">' + esc(p.pre) + (cur.done ? '<mark>' + esc(p.ans) + '</mark>' : '<span class="gap"></span>') + esc(p.post) + '</p>' +
      (cur.showEs || cur.done ? '<p class="muted">' + esc(c.exEs) + '</p>' : '<button class="link" style="align-self:flex-start;padding:4px 0" data-a="clozees">Ver la frase en español</button>') + '</div>' +
      '<div class="opts g2">' + cur.opts.map((o, i) => { let cls = 'opt c'; if (cur.done) { if (o === p.ans) cls += ' isok'; else if (o === cur.choice) cls += ' isko'; else cls += ' dim'; }
        return '<button class="' + cls + '" lang="en" data-a="cz" data-i="' + i + '"' + (cur.done ? ' disabled' : '') + '><span>' + esc(o) + '</span></button>'; }).join('') + '</div>';
  } else {
    const b = cur.b;
    h += '<div class="qcard">' + tag + '<p class="ask">Construye la frase en inglés</p><p class="big-es" style="font-size:24px">' + esc(b.es) + '</p>' +
      '<div class="slots" aria-label="Llevas ' + cur.pos + ' de ' + b.words.length + ' palabras">' + b.words.slice(0, cur.done ? b.words.length : cur.pos).map(w => '<span>' + esc(w) + '</span>').join('') + '</div>';
    if (!cur.done) { const nx = tileKey(b.words[cur.pos]); let glow = false;
      h += '<div class="tiles" lang="en">' + cur.tiles.map((w, k) => { const used = cur.used.indexOf(k) >= 0; let cls = 'tile'; if (used) cls += ' used'; else if (k === cur.wrong) cls += ' shake'; else if (cur.errors >= 2 && !glow && tileKey(w) === nx) { cls += ' glow'; glow = true; }
        return '<button class="' + cls + '" data-a="tile" data-k="' + k + '"' + (used ? ' disabled tabindex="-1"' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div>'; }
    h += '</div>';
  }
  if (cur.done) h += feedback(cur, c);
  else if (cur.mode !== 'build') h += '<button class="link dunno" data-a="dunno">No me acuerdo</button>';
  return h + '</div>';
}
function optsEs(cur){
  return '<div class="opts">' + cur.opts.map(id => { const o = CH[id]; let cls = 'opt'; if (cur.done) { if (id === cur.id) cls += ' isok'; else if (id === cur.choice) cls += ' isko'; else cls += ' dim'; }
    return '<button class="' + cls + '" data-a="opt" data-id="' + id + '"' + (cur.done ? ' disabled' : '') + '><span>' + esc(o.es) + '</span></button>'; }).join('') + '</div>';
}
function feedback(cur, c){
  let v;
  if (cur.ok) v = cur.mode === 'build' && cur.errors === 1 ? '¡Bien! Casi sin ayuda' : PRAISE[(S.answered + c.id.length) % PRAISE.length];
  else if (cur.mode === 'build') v = 'Esta costaba. Así se dice:';
  else if (cur.choice === null) v = 'Mira, era esta:';
  else v = 'Esta no era. La buena:';
  const showTip = c.tip && (!cur.ok || cur.mode === 'meaning');
  return '<div class="fb ' + (cur.ok ? 'ok' : 'ko') + '" role="status"><p class="v">' + v + '</p><div class="lemma"><span class="en" lang="en">' + esc(lemma(c)) + '</span><span class="es">= ' + esc(c.es) + '</span></div>' + courtTag(c) + (cur.ok ? exOne(c) : exBlock(c)) +
    (showTip ? '<p class="hint">' + esc(c.tip) + '</p>' : '') + (cur.retryQueued ? '<p class="note">Te la vuelvo a preguntar dentro de un rato.</p>' : '') + (cur.won ? '<p><b>★ ¡Dominada! Ya la has acertado en tres días distintos.</b></p>' : '') +
    '</div><div class="actionbar"><button class="primary wide" data-a="next">Seguir</button></div>';
}
function vEnd(){
  if (!S) return vHome();
  const n = Object.keys(S.ids).length, nn = S.newIds.length;
  return '<div class="end"><p class="eyebrow">Entreno terminado</p><h2>¡Buen partido' + (state.name ? ', ' + esc(state.name) : '') + '!</h2>' +
    '<div class="card score"><p><b>' + S.correct + ' de ' + S.answered + '</b> respuestas bien</p><p class="muted">Has practicado ' + n + (n === 1 ? ' expresión' : ' expresiones') + (nn ? ' y has conocido ' + nn + (nn === 1 ? ' nueva' : ' nuevas') : '') + '. Las que han costado vuelven mañana: repasar un poco cada día es lo que más ayuda a recordar.</p></div>' +
    (S.won.length ? '<div class="card"><p class="eyebrow">Dominadas hoy</p><p>' + S.won.map(id => '<b>' + esc(CH[id].en) + '</b>').join(' · ') + '</p></div>' : '') +
    '<div class="card"><p class="score"><b>★ ' + state.stars + '</b> estrellas</p></div>' +
    '<div class="row"><button class="ghost" data-a="nav" data-v="progress">Mi progreso</button><button class="primary" data-a="home">Volver al inicio</button></div></div>';
}

/* ----- trucos ----- */
function vTrucos(){
  return '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Trucos</h2></div><p class="muted" style="margin-bottom:12px">Estrategias para entender y hablar sin saberte todas las palabras. Cada truco tiene tres preguntas para probarlo.</p>' +
    '<div class="tlist">' + CT.trucos.map(t => { const d = state.trucos[t.id] && state.trucos[t.id].done; return '<button class="tcard' + (d ? ' done' : '') + '" data-a="truco" data-id="' + t.id + '">' + (d ? '<span class="ok">✓</span>' : '') + '<span class="emo" style="font-size:26px">' + t.icon + '</span><b>' + esc(t.title) + '</b><small>' + esc(t.sub) + '</small></button>'; }).join('') + '</div>';
}
function vTruco(){
  const t = CT.trucos.find(x => x.id === TS.id); if (!t) return vTrucos();
  let h = '<div class="backrow"><button class="iconbtn" data-a="nav" data-v="trucos" aria-label="Volver a los trucos">←</button><h2>' + esc(t.title) + '</h2></div>' +
    '<div class="card body">' + t.body.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>';
  if (t.ex && t.ex.length) h += '<div class="card" style="margin-top:12px"><p class="eyebrow">Ejemplos</p><div class="pairs">' + t.ex.map(x => '<div class="pair"><span class="en" lang="en">' + esc(x[0]) + '</span><span class="es">' + esc(x[1]) + '</span>' + spk(x[0], 'Escuchar') + '</div>').join('') + '</div></div>';
  if (!TS.started) return h + '<div style="margin-top:14px"><button class="primary wide" data-a="tstart">Pruébalo: 3 preguntas</button></div>';
  if (TS.qi >= t.checks.length) {
    const ok = TS.ans.filter(a => a && a.ok).length;
    return h + '<div class="card" style="margin-top:14px"><p class="score"><b>' + ok + ' de ' + t.checks.length + '</b></p><p>' + (ok === t.checks.length ? '¡Truco aprendido! Úsalo en tu próxima lectura.' : 'Truco visto. Vuelve a probarlo otro día para fijarlo.') + '</p><button class="primary wide" data-a="nav" data-v="trucos">Volver a los trucos</button></div>';
  }
  const q = t.checks[TS.qi], a = TS.ans[TS.qi], order = TS.qo[TS.qi];
  h += '<div class="card" style="margin-top:14px"><p class="eyebrow">Pregunta ' + (TS.qi + 1) + ' de ' + t.checks.length + '</p><p class="qtitle">' + esc(q.q) + '</p><div class="opts">' + order.map(i => { let cls = 'opt'; if (a) { if (i === q.a) cls += ' isok'; else if (i === a.pick) cls += ' isko'; else cls += ' dim'; }
    return '<button class="' + cls + '" data-a="tq" data-i="' + i + '"' + (a ? ' disabled' : '') + '><span>' + esc(q.o[i]) + '</span></button>'; }).join('') + '</div>';
  if (a) h += '<div class="fb ' + (a.ok ? 'ok' : 'ko') + '"><p class="v">' + (a.ok ? '¡Eso es!' : 'Era: ' + esc(q.o[q.a])) + '</p></div><div class="actionbar"><button class="primary wide" data-a="tnext">Seguir</button></div>';
  return h + '</div>';
}

/* ----- habla ----- */
function playersForTalk(){ const favs = state.settings.favs || []; return CT.players.slice().sort((a, b) => (favs.indexOf(a.id) < 0) - (favs.indexOf(b.id) < 0) || (!!b.es - !!a.es)); }
function slotChoices(slot, f){
  if (slot === 'P' || slot === 'P2') { let ps = playersForTalk().filter(p => !p.retired); const other = slot === 'P' ? f.P2 : f.P; if (other) ps = ps.filter(p => p.short !== other); return ps.map(p => p.short); }
  return (CT.talk.slots[slot] || []).slice();
}
const SLOTNAME = {P:'jugador', P2:'otro jugador', R:'razón', A:'cómo es', N:'número', W:'won / lost', T:'equipo', AG:'¿de acuerdo?'};
function frameText(fr, fill){ return fr.parts.map(x => typeof x === 'string' ? x : (fill[x.s] || '…')).join(''); }
function vTalk(){
  let h = '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Habla</h2></div>' +
    '<div class="tabs" role="tablist">' + [['opina','Opina'],['compara','Compara'],['papa','Con papá']].map(t => '<button role="tab" aria-selected="' + (TK.tab === t[0]) + '" class="' + (TK.tab === t[0] ? 'on' : '') + '" data-a="ttab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  if (TK.tab === 'opina') return h + vOpina();
  if (TK.tab === 'compara') return h + vCompara();
  return h + vPapa();
}
function vOpina(){
  const frames = CT.talk.frames;
  if (!TK.fid) return '<p class="muted" style="margin-bottom:12px">Elige una pregunta, completa la frase tocando los huecos y dila en voz alta. Mejor aún: díselo a alguien de casa.</p><div class="fgrid">' +
    frames.map(f => '<button class="fbtn" data-a="frame" data-id="' + f.id + '"><b>' + esc(f.q) + '</b><small>' + esc(f.es) + '</small></button>').join('') + '</div>';
  const fr = frames.find(f => f.id === TK.fid); const slots = fr.parts.filter(x => typeof x !== 'string').map(x => x.s);
  const complete = slots.every(s => TK.fill[s]);
  const active = TK.slot || slots.find(s => !TK.fill[s]);
  let h = '<div class="card"><div class="say-row"><p class="qtitle" lang="en">' + esc(fr.q) + '</p>' + spk(fr.q, 'Escuchar la pregunta') + '</div><p class="muted">' + esc(fr.es) + '</p>' +
    '<p class="frame" lang="en">' + fr.parts.map(x => typeof x === 'string' ? esc(x) : '<button class="slotbtn' + (TK.fill[x.s] ? ' full' : '') + (active === x.s && !complete ? ' act' : '') + '" data-a="slot" data-s="' + x.s + '">' + esc(TK.fill[x.s] || SLOTNAME[x.s]) + '</button>').join('') + '</p>';
  if (!complete && active) h += '<p class="eyebrow">Elige ' + esc(SLOTNAME[active]) + '</p><div class="chips" style="flex-wrap:wrap;overflow:visible">' + slotChoices(active, TK.fill).map(v => '<button class="chip" data-a="fillv" data-s="' + active + '" data-v="' + esc(v) + '">' + esc(v) + '</button>').join('') + '</div>';
  if (complete) { const txt = frameText(fr, TK.fill);
    h += '<div class="row">' + (canSpeak ? '<button class="ghost" data-a="say" data-t="' + esc(txt) + '">' + SPK + '<span>Escúchala</span></button>' : '') + '<button class="ghost" data-a="slot" data-s="' + slots[0] + '">Cambiar</button></div>' +
      '<button class="primary wide" data-a="said">✓ La he dicho en voz alta</button>'; }
  return h + '</div><div style="margin-top:12px"><button class="ghost wide" data-a="frames">← Otra pregunta</button></div>';
}
function vCompara(){
  const now = Date.now(); const st = CT.stats; const C = TK.cmp || (TK.cmp = {a:null, b:null, stat:null, phase:'pick'});
  const ps = playersForTalk();
  const pa = C.a ? PL[C.a] : null, pb = C.b ? PL[C.b] : null;
  let h = '<p class="muted" style="margin-bottom:12px">Compara a dos jugadores con lo que sabes de estadísticas. Datos de nba.com a ' + fmtDate(st.asOf).toLowerCase() + '; la edad se calcula hoy.</p>';
  if (C.phase === 'pick') {
    const stats = pa && pb ? availableStats(pa, pb, st, now) : [];
    h += '<div class="card"><p class="eyebrow">Jugador A</p><div class="chips" style="flex-wrap:wrap;overflow:visible">' + ps.map(p => '<button class="chip' + (C.a === p.id ? ' on' : '') + '" data-a="cmpa" data-id="' + p.id + '">' + esc(p.short) + '</button>').join('') + '</div>' +
      '<p class="eyebrow">Jugador B</p><div class="chips" style="flex-wrap:wrap;overflow:visible">' + ps.filter(p => p.id !== C.a).map(p => '<button class="chip' + (C.b === p.id ? ' on' : '') + '" data-a="cmpb" data-id="' + p.id + '">' + esc(p.short) + '</button>').join('') + '</div>';
    if (pa && pb) h += '<p class="eyebrow">¿Qué comparamos?</p>' + (stats.length ? '<div class="chips" style="flex-wrap:wrap;overflow:visible">' + stats.map(k => '<button class="chip' + (C.stat === k ? ' on' : '') + '" data-a="cmps" data-k="' + k + '">' + esc(CMP[k].label) + '</button>').join('') + '</div>' : '<p class="muted">No hay datos comunes de estos dos. Prueba con otra pareja.</p>');
    h += '<button class="primary wide" data-a="cmpgo"' + (pa && pb && C.stat ? '' : ' disabled') + '>Comparar</button></div>';
    return h;
  }
  const res = C.res; const def = CMP[C.stat];
  const CQ = {age:'¿Quién es mayor?', height:'¿Quién es más alto?', ppg:'¿Quién anota más puntos por partido?', rpg:'¿Quién coge más rebotes por partido?', apg:'¿Quién da más asistencias por partido?', bpg:'¿Quién pone más tapones por partido?'};
  h += '<div class="card"><p class="qtitle">' + esc(CQ[C.stat] || def.label) + '</p>';
  if (C.phase === 'guess') {
    return h + '<p class="muted">Piensa con lo que sabes y apuesta.</p><div class="opts g2"><button class="opt c" data-a="cmpguess" data-g="a"><span>' + esc(pa.short) + '</span></button><button class="opt c" data-a="cmpguess" data-g="b"><span>' + esc(pb.short) + '</span></button></div><button class="link" data-a="cmpguess" data-g="eq">Creo que igual</button></div>';
  }
  const fmt = v => C.stat === 'height' ? (v / 100).toFixed(2).replace('.', ',') + ' m' : C.stat === 'age' ? v + ' años' : String(v).replace('.', ',');
  const truth = res.eq ? 'eq' : (res.hi === pa.id ? 'a' : 'b');
  h += '<div class="cmpboard"><div class="side">' + jersey(pa.id, 'sm') + '<b>' + esc(fmt(res.va)) + '</b><small>' + esc(pa.short.toUpperCase()) + '</small></div><span class="vs">VS</span><div class="side">' + jersey(pb.id, 'sm') + '<b>' + esc(fmt(res.vb)) + '</b><small>' + esc(pb.short.toUpperCase()) + '</small></div></div>' +
    '<p>' + (C.guess === truth ? '¡Lo sabías!' : 'Tu apuesta era otra, pero ahora ya lo sabes.') + ' Ahora dilo en inglés: construye la frase.</p>';
  if (C.phase === 'build') {
    h += '<div class="slots">' + res.words.slice(0, C.pos).map(w => '<span>' + esc(w) + '</span>').join('') + '</div><div class="tiles" lang="en">' + C.tiles.map((w, k) => { const used = C.used.indexOf(k) >= 0; let cls = 'tile'; if (used) cls += ' used'; else if (k === C.wrong) cls += ' shake'; else if (C.errors >= 2 && tileKey(w) === tileKey(res.words[C.pos]) && !C._g) { cls += ' glow'; C._g = 1; }
      return '<button class="' + cls + '" data-a="ctile" data-k="' + k + '"' + (used ? ' disabled tabindex="-1"' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div>';
    C._g = 0;
    return h + '</div>';
  }
  const rule = def.adj ? 'Con adjetivos cortos se añade -er y luego than: ' + def.adj + ' than. Nunca «more ' + def.base + '» ni «that».' : 'Para comparar cantidades: more + cosa + than: ' + def.verb + ' more ' + def.noun + ' than. Ojo: than, no that.';
  h += '<div class="fb ok"><p class="v">' + (C.errors <= 1 ? '¡Frase perfecta!' : 'Conseguido') + '</p><div class="say-row"><p class="sent" lang="en">' + esc(res.s) + '</p>' + spk(res.s, 'Escuchar la frase') + '</div><p class="hint">' + esc(rule) + '</p></div>' +
    (C.said ? '<p class="note">✓ Dicha en voz alta.</p>' : '<button class="primary wide" data-a="cmpsaid">✓ La he dicho en voz alta</button>') + '<button class="ghost wide" data-a="cmpnew">Otra comparación</button></div>';
  return h;
}
function vPapa(){
  const d = CT.talk.dad;
  return '<div class="card"><p class="eyebrow">Para papá o mamá</p><div class="body">' + d.intro.map(p => '<p>' + esc(p) + '</p>').join('') + '</div></div>' +
    '<div class="stack" style="margin-top:12px">' + d.qs.map((q, i) => '<div class="dadq"><div class="q"><b lang="en">' + esc(q.q) + '</b>' + spk(q.q, 'Escuchar la pregunta') + '</div>' + (TK.dadOpen && TK.dadOpen[i] ? '<p class="a">Respuesta modelo: ' + esc(q.a) + '</p>' : '<button class="link" style="align-self:flex-start;padding:4px 0" data-a="dadopen" data-i="' + i + '">Ver respuesta modelo</button>') + '</div>').join('') + '</div>';
}

/* ----- progreso ----- */
function legend(){ return '<div class="legend"><span><i class="hn"></i>Sin ver</span><span><i class="h1"></i>Empezada</span><span><i class="h2"></i>Va bien</span><span><i class="h3"></i>Dominada</span><span><i class="h4"></i>Superdominada</span></div>'; }
function vProgress(){
  const reads = CT.readings.filter(r => readingDone(r.id)).length, tdone = CT.trucos.filter(t => state.trucos[t.id] && state.trucos[t.id].done).length;
  let h = '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Mi progreso</h2></div>' +
    '<section class="board"><div class="led">' + ledCells([['ESTRELLAS', state.stars], ['DOMINADAS', mastered()], ['LECTURAS', reads], ['TRUCOS', tdone], ['FRASES', state.talk.n]]) + '</div></section>' +
    '<section class="psec"><h3>Tus expresiones</h3><p class="muted" style="font-size:16px">Toca una para escucharla. Una expresión está dominada cuando la aciertas en tres días distintos.</p>' + legend() +
    TYPE_ORDER.map(t => { const list = CT.chunks.filter(c => c.t === t); if (!list.length) return '';
      return '<h4 style="margin-top:10px;font-size:17px">' + TYPES[t] + ' <span class="muted" style="font-weight:600">· ' + list.filter(c => item(c.id).b >= 3).length + '/' + list.length + '</span></h4><div class="wgrid">' +
        list.map(c => { const r = state.items[c.id]; const b = r ? r.b : -1; return '<button class="wcard" data-a="say" data-t="' + esc(c.en) + '"><span class="en" lang="en">' + esc(c.en) + '</span><span class="es">' + esc(c.es) + '</span><span class="lv" aria-hidden="true">' + [1,2,3,4,5].map(n => '<i class="' + (b >= n ? 'on' : '') + '"></i>').join('') + '</span></button>'; }).join('') + '</div>'; }).join('') + '</section>';
  return h;
}

/* ----- adultos ----- */
function vGate(){
  return '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Zona de adultos</h2></div><div class="panel"><section><label class="col" for="gate">Para entrar: ¿cuánto es ' + G.a + ' × ' + G.b + '?<input id="gate" type="text" inputmode="numeric" autocomplete="off"></label>' +
    '<div class="row"><button class="primary sm" data-a="gatego">Entrar</button></div>' + (G.bad ? '<p class="muted">No es correcto.</p>' : '') + '</section></div>';
}
function vParents(){
  const now = Date.now(), wk = state.log.filter(x => x.t >= now - 7 * DAYMS), wkOk = wk.filter(x => x.ok).length;
  const m = mastered(), seen = CT.chunks.filter(c => state.items[c.id] && state.items[c.id].b >= 0).length;
  const pct = state.answers ? Math.round(state.correct / state.answers * 100) : 0;
  const hard = CT.chunks.map(c => ({c, r: state.items[c.id]})).filter(x => x.r && x.r.ko > 0).sort((a, b) => { const ra = a.r.lastKo >= now - 7 * DAYMS ? 1 : 0, rb = b.r.lastKo >= now - 7 * DAYMS ? 1 : 0; return rb - ra || b.r.ko - a.r.ko; }).slice(0, 6);
  const s = state.settings;
  const chk = (k, label, dis) => '<label><input type="checkbox" id="set_' + k + '" data-set="' + k + '"' + (s[k] ? ' checked' : '') + (dis ? ' disabled' : '') + '><span>' + label + '</span></label>';
  const rad = (name, v, label) => '<label><input type="radio" name="' + name + '" id="' + name + '_' + String(v).replace('.', '') + '" data-set="' + name + '" value="' + v + '"' + (String(s[name]) === String(v) ? ' checked' : '') + '><span>' + label + '</span></label>';
  const rd = CT.readings.filter(r => state.reads[r.id] && state.reads[r.id].rookie);
  const last = PACKS.length ? PACKS.map(p => p.date).sort().pop() : null;
  const selfTxt = {3:'casi todo', 2:'la mitad', 1:'poco'};
  return '<div class="backrow"><button class="iconbtn" data-a="home" aria-label="Volver">←</button><h2>Zona de adultos</h2></div><div class="panel">' +
  '<section><h3>Resumen</h3>' +
    '<div class="stat"><span>Entrenos completados</span><b>' + state.sessions + '</b></div>' +
    '<div class="stat"><span>Respuestas en total</span><b>' + state.answers + ' · ' + pct + '% bien</b></div>' +
    '<div class="stat"><span>Últimos 7 días</span><b>' + wk.length + ' · ' + (wk.length ? Math.round(wkOk / wk.length * 100) : 0) + '% bien</b></div>' +
    '<div class="stat"><span>Expresiones dominadas</span><b>' + m + ' de ' + CT.chunks.length + ' (' + (seen - m) + ' en marcha)</b></div>' +
    '<div class="stat"><span>Lecturas terminadas</span><b>' + CT.readings.filter(r => readingDone(r.id)).length + ' de ' + CT.readings.length + '</b></div>' +
    '<div class="stat"><span>Frases dichas en «Habla»</span><b>' + state.talk.n + '</b></div>' +
    '<p class="muted">' + (uid ? (synced ? 'El progreso se guarda en este dispositivo y en tu cuenta.' : 'Se guarda en este dispositivo; la copia en tu cuenta se está sincronizando.') : 'El progreso se guarda solo en este dispositivo.') + '</p></section>' +
  '<section><h3>Lecturas</h3>' + (rd.length ? '<div class="tablewrap"><table class="rt"><thead><tr><th>Lectura</th><th>Preguntas</th><th>Pro</th><th>nba.com</th></tr></thead><tbody>' + rd.map(r => { const x = state.reads[r.id];
    return '<tr><td>' + esc(r.title) + '</td><td class="n">' + (x.q ? x.q.ok + '/' + x.q.n : '–') + '</td><td>' + (x.self ? selfTxt[x.self] : '–') + '</td><td>' + (x.real ? 'abierto' : '–') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted">Todavía no ha empezado ninguna lectura.</p>') +
    '<p class="muted">Si en Pro marca «poco» de forma repetida, quédate unas semanas en la versión Rookie y la charla.</p></section>' +
  '<section><h3>Las que más cuestan</h3>' + (hard.length ? hard.map(x => '<div class="stat"><span>' + esc(x.c.en) + ' — ' + esc(x.c.es) + '</span><b>' + x.r.ko + (x.r.ko === 1 ? ' fallo' : ' fallos') + '</b></div>').join('') : '<p class="muted">Todavía no hay fallos registrados.</p>') +
    '<h4>Mapa por tipo</h4>' + legend() + TYPE_ORDER.map(t => { const ws = CT.chunks.filter(c => c.t === t); return '<div class="heatrow"><div class="hh"><span>' + TYPES[t] + '</span><b>' + ws.filter(c => item(c.id).b >= 3).length + '/' + ws.length + '</b></div><div class="cells">' + ws.map(c => '<i class="' + heat(state.items[c.id]) + '" title="' + esc(c.en) + '"></i>').join('') + '</div></div>'; }).join('') + '</section>' +
  '<section><h3>Contenido y renovación</h3><div class="stat"><span>Lecturas base</span><b>' + BASE.readings.length + ' (16 nov 2026)</b></div><div class="stat"><span>Lecturas recibidas después</span><b>' + (CT.readings.length - BASE.readings.length) + '</b></div><div class="stat"><span>Última actualización</span><b>' + (last ? fmtDate(last).toLowerCase() : 'aún ninguna') + '</b></div>' +
    '<p>Una tarea programada semanal busca noticias en nba.com sobre los favoritos y los jugadores españoles, escribe lecturas nuevas en inglés graduado con sus expresiones y preguntas, y ' + (PWA ? 'las sube a la web de la app. La app las descarga al abrirse con conexión y las guarda para usarlas sin ella.' : 'las publica junto a la app. Llegan aunque la tableta no tenga la sesión de Claude iniciada.') + ' La app comprueba cada lectura antes de mostrarla y solo acepta enlaces a nba.com.</p>' +
    '<h4>Jugadores favoritos</h4><p class="muted">Ordenan las lecturas' + (PWA ? '' : ' y orientan las noticias de la tarea semanal') + '.</p><div class="pgrid">' + CT.players.map(p => '<label><input type="checkbox" id="fav_' + p.id + '" data-set="fav" data-id="' + p.id + '"' + ((s.favs || []).indexOf(p.id) >= 0 ? ' checked' : '') + '><span>' + esc(p.name) + '</span></label>').join('') + '</div></section>' +
  vBackup() +
  '<section><h3>Ajustes</h3>' +
    '<label class="col" for="nm">Nombre (aparece en el saludo)<span class="inl"><input id="nm" type="text" maxlength="24" value="' + esc(state.name) + '" autocomplete="off"><button class="ghost" data-a="savename">Guardar</button></span></label>' +
    '<h4>Voz</h4>' + rad('voice', 'en-US', 'Inglés americano (como en la NBA)') + rad('voice', 'en-GB', 'Inglés británico (como en el cole)') +
    '<h4>Velocidad de la voz</h4>' + rad('rate', 0.75, 'Lenta') + rad('rate', 0.85, 'Normal') + rad('rate', 1, 'Natural') +
    '<h4>Expresiones nuevas por entreno</h4>' + rad('pace', 'calm', 'Tranquilo: 3') + rad('pace', 'normal', 'Normal: 5') + rad('pace', 'fast', 'Rápido: 7') +
    '<h4>Preguntas y sonido</h4>' + chk('listen', 'Preguntas de escuchar' + (canSpeak ? '' : ' (este navegador no tiene voz)'), !canSpeak) + chk('autoread', 'Leer en voz alta al aparecer cada pregunta', !canSpeak) + chk('sound', 'Sonido al acertar') + '</section>' +
  '<section><h3>Para adultos: cómo funciona</h3>' +
    '<p><b>Cómo usarla.</b> Unos 10 minutos al día: el entreno (5–7 minutos) y una lectura cada dos o tres días. La sección «Con papá» rinde con 5 minutos de charla dos o tres veces por semana. Repartir rinde más que concentrar.</p>' +
    '<p><b>El enfoque.</b> Las crónicas de la NBA no son conversación normal: tienen mucha jerga. Por eso cada expresión indica si es sobre todo de baloncesto (🏀) o de uso diario (💬) y lleva un ejemplo cotidiano. Se entrenan sobre todo verbos, verbos con partícula, adverbios y conectores, que es lo que le falta según lo que observas.</p>' +
    '<div class="ev"><b>Evidencia sólida</b><ul>' +
      '<li>Preguntar antes de mostrar (práctica de recuperación) y repasar espaciado fijan mejor que releer (Roediger y Karpicke, 2006; Dunlosky et al., 2013). En vocabulario de otra lengua, el espaciado también funciona (Nakata, 2015; metaanálisis de Kim y Webb, 2022). Aquí: cajas de Leitner a 1, 2, 4, 8 y 16 días.</li>' +
      '<li>Saber mucho de un tema ayuda a entender textos sobre él, incluso con peor nivel lector (Recht y Leslie, 1988, con béisbol). El tema NBA es andamiaje, no solo motivación.</li>' +
      '<li>Para entender un texto sin ayuda hay que conocer en torno al 95–98 % de sus palabras (Hu y Nation, 2000; Laufer y Ravenhorst-Kalovski, 2010). Por eso hay versión Rookie, versión Pro y, al final, el artículo real.</li>' +
      '<li>Feedback inmediato y específico tras cada error, con la frase y su traducción (Hattie y Timperley, 2007).</li></ul></div>' +
    '<div class="ev mid"><b>Evidencia moderada o debatida</b><ul>' +
      '<li>Glosas al tocar una palabra: ayudan a aprender vocabulario leyendo, con efectos variables (metaanálisis de Yanagisawa, Webb y Uchihara, 2020).</li>' +
      '<li>Escuchar mientras se lee, con la frase resaltada: apoyo moderado para la fluidez y la comprensión (Chang y Millett, 2015). La voz es sintética.</li>' +
      '<li>Enseñar palabras gemelas (cognados) a hispanohablantes: ayuda a inferir significados, con efecto modesto (Dressler et al., 2011).</li>' +
      '<li>Apostar antes de leer activa lo que ya sabe (Brod, 2021). La app no premia acertar la apuesta, para que no juegue a lo seguro.</li>' +
      '<li>En la charla, la reformulación funciona mejor cuando el niño nota la diferencia (Lyster y Ranta, 1997; metaanálisis de Mackey y Goo, 2007).</li>' +
      '<li>Las estrellas premian terminar entrenos, lecturas y trucos, nunca la rapidez. Es razonable en práctica rutinaria; el efecto de las recompensas sobre la motivación sigue en debate (Deci, Koestner y Ryan, 1999; Cameron y Pierce, 1994).</li></ul></div>' +
    '<p><b>Límites.</b> Hablar requiere un interlocutor de verdad: «Habla» es un ensayo, y la charla con un adulto es lo que lo convierte en conversación. Sin micrófono, la app no evalúa la pronunciación. Las lecturas nuevas las escribe una tarea automática con datos de nba.com: échales un vistazo de vez en cuando. Las fotos y los vídeos están en nba.com, no en la app.</p></section>' +
  '<section><h3>Empezar de cero</h3>' + (P.resetAsk ? '<p>Se borrará todo el progreso y las estrellas. ¿Seguro?</p><div class="row"><button class="ghost" data-a="resetno">Cancelar</button><button class="ghost danger" data-a="resetyes">Sí, borrar</button></div>' : '<div class="row"><button class="ghost danger" data-a="reset">Borrar progreso</button></div>') + '</section>' +
  '<p class="muted" style="margin-top:12px;font-size:14px">App educativa no oficial, sin relación con la NBA. Los textos son originales y enlazan a las fuentes en nba.com.</p></div>';
}

/* ================= copia del progreso ================= */
const BKEY = 'hoops-english-backup-v1';
let X = {exp: false, json: '', msg: '', pending: null, undo: false};
function todayStr(){ const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function progressSummary(st){
  const ids = Object.keys(st.items || {});
  return {stars: st.stars || 0, sessions: st.sessions || 0, reads: Object.keys(st.reads || {}).filter(id => st.reads[id] && st.reads[id].done).length,
    mastered: ids.filter(id => st.items[id].b >= 3).length, seen: ids.filter(id => st.items[id].b >= 0).length, trucos: Object.keys(st.trucos || {}).filter(id => st.trucos[id] && st.trucos[id].done).length, talk: (st.talk && st.talk.n) || 0};
}
async function doExport(){
  const payload = {app: 'hoops-english', kind: 'progress', v: 1, exportedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(state))};
  const json = JSON.stringify(payload, null, 1), name = 'hoops-english-progreso-' + todayStr() + '.json';
  X.json = json; X.pending = null;
  let dl = null; try { dl = dlP ? await dlP : null; } catch(e) { dl = null; }
  if (dl && typeof dl.save === 'function') {
    try { await dl.save({filename: name, data: json}); X.exp = false; X.msg = 'Archivo guardado: ' + name + '.'; render(); return; }
    catch(e) { const c = e && e.code; if (c === 'declined') { X.exp = false; X.msg = 'Has cancelado la descarga. No se ha guardado ningún archivo.'; render(); return; } if (c === 'rate_limited') { X.msg = 'Ya hay una descarga esperando tu confirmación.'; render(); return; } }
  }
  try { const url = URL.createObjectURL(new Blob([json], {type: 'application/json'})); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500); } catch(e) {}
  X.exp = true; X.msg = 'Si no se ha descargado ningún archivo, copia el texto de abajo y guárdalo en una nota o un correo. Sirve igual para importarlo después.';
  render();
}
function parseImport(text){
  X.pending = null; X.exp = false;
  if (!text || !String(text).trim()) { X.msg = 'El archivo está vacío.'; render(); return; }
  if (text.length > 3000000) { X.msg = 'El archivo es demasiado grande para ser una copia de Hoops English.'; render(); return; }
  let o; try { o = JSON.parse(text); } catch(e) { X.msg = 'No se puede leer: el texto no es JSON. Comprueba que has copiado el texto completo.'; render(); return; }
  if (!o || o.app !== 'hoops-english' || !o.state || typeof o.state !== 'object') { X.msg = 'Este archivo no es una copia del progreso de Hoops English.'; render(); return; }
  X.pending = {state: merge(defaultState(), JSON.parse(JSON.stringify(o.state))), at: typeof o.exportedAt === 'string' ? o.exportedAt : ''};
  X.msg = ''; render();
}
function fmtStamp(iso){ const d = new Date(iso); return isNaN(d) ? 'fecha desconocida' : d.toLocaleDateString('es-ES', {day: 'numeric', month: 'long', year: 'numeric'}) + ', ' + d.toLocaleTimeString('es-ES', {hour: '2-digit', minute: '2-digit'}); }
function sumRows(s){ return '<div class="stat"><span>Estrellas</span><b>' + s.stars + '</b></div><div class="stat"><span>Entrenos</span><b>' + s.sessions + '</b></div><div class="stat"><span>Lecturas terminadas</span><b>' + s.reads + '</b></div><div class="stat"><span>Expresiones vistas</span><b>' + s.seen + '</b></div><div class="stat"><span>Expresiones dominadas</span><b>' + s.mastered + '</b></div><div class="stat"><span>Trucos aprendidos</span><b>' + s.trucos + '</b></div><div class="stat"><span>Frases dichas</span><b>' + s.talk + '</b></div>'; }
function storeStatus(){
  if (!STORE.web) return '<p class="warn"><b>Ahora mismo no se guarda.</b> La app está abierta como archivo descargado, y las tabletas borran lo que guarda al cerrarla. Ábrela desde su enlace en el navegador y añádela a la pantalla de inicio. Si hay avance que no quieres perder, expórtalo antes de cerrar e impórtalo allí.</p>';
  if (!STORE.ok) return '<p class="warn"><b>Ahora mismo no se guarda.</b> El navegador bloquea el almacenamiento (quizá está en modo incógnito). Usa una ventana normal.</p>';
  return '<p class="muted">El avance se guarda en este navegador' + (STORE.persisted === true ? ' de forma permanente.' : '. Si se borran los datos del navegador, se pierde: exporta una copia de vez en cuando.') + '</p>';
}
function vBackup(){
  let h = '<section id="copia"><h3>Copia del progreso</h3><p>Guarda el progreso en un archivo para no perderlo, o para pasarlo a otra tableta o a otro navegador.</p>' + storeStatus() + installHelp() +
    '<div class="row"><button class="primary sm" data-a="exp">Exportar progreso</button></div>';
  if (X.exp) h += '<label class="col" for="exptext">Texto de la copia<textarea id="exptext" class="jsonbox" rows="5" readonly>' + esc(X.json) + '</textarea></label><div class="row"><button class="ghost" data-a="expcopy">Copiar el texto</button></div>';
  h += '<h4>Importar una copia</h4><p class="muted">Sustituye el progreso de este dispositivo por el de la copia. Antes se guarda el actual por si quieres deshacerlo.</p>' +
    '<div class="row"><label class="filebtn" for="impfile">Elegir archivo .json<input id="impfile" class="sr" type="file" accept=".json,application/json,text/plain"></label></div>' +
    '<details class="paste"><summary>O pega el texto de la copia</summary><label class="col" for="imptext">Texto de la copia<textarea id="imptext" class="jsonbox" rows="4" spellcheck="false"></textarea></label><div class="row"><button class="ghost" data-a="imptext">Revisar el texto</button></div></details>';
  if (X.msg) h += '<p class="hint" role="status">' + esc(X.msg) + '</p>';
  if (X.pending) { const a = progressSummary(X.pending.state), b = progressSummary(state);
    h += '<div class="card"><p class="qtitle">Copia del ' + esc(fmtStamp(X.pending.at)) + '</p>' + sumRows(a) +
      '<p class="muted">Ahora en este dispositivo: ' + b.stars + ' estrellas, ' + b.reads + ' lecturas y ' + b.mastered + ' expresiones dominadas.</p>' +
      '<div class="row"><button class="primary sm" data-a="impgo">Sustituir mi progreso</button><button class="ghost" data-a="impx">Cancelar</button></div></div>'; }
  if (X.undo) h += '<div class="row"><button class="ghost" data-a="impundo">Deshacer la importación</button></div>';
  return h + '</section>';
}

/* ================= eventos ================= */
function ri(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function readAll(key){
  const box = document.getElementById('txt-' + key); if (!box) return;
  const els = Array.from(box.querySelectorAll('.sn')); const list = els.map(el => ({text: el.textContent}));
  speakSeq(list, i => { els.forEach(e => e.classList.remove('now')); if (els[i]) { els[i].classList.add('now'); } }, null);
  reading = true; const b = document.querySelector('[data-a="readall"][data-k="' + key + '"]'); if (b) { b.dataset.a = 'readstop'; b.innerHTML = '■ <span>Parar</span>'; }
}
function act(a, b){
  switch (a) {
    case 'home': S = null; RS = null; P.resetAsk = false; go('home'); break;
    case 'nav': if (b.dataset.v === 'readings' && view === 'reader') RS = null; if (b.dataset.v === 'talk') TK.fid = null; go(b.dataset.v); break;
    case 'say': speak(b.dataset.t, b.dataset.l || null); break;
    /* lecturas */
    case 'rf': RF = b.dataset.f; render(); break;
    case 'read': flash = ''; openReading(b.dataset.id); break;
    case 'pred': RS.pred = +b.dataset.i; render(); break;
    case 'rstep': { const s = +b.dataset.s; const r = RD[RS.id]; const st = state.reads[r.id] || (state.reads[r.id] = {});
      if (s === 2) { st.rookie = 1; if (RS.pred != null) st.pred = RS.pred; save(); }
      if (s === 4) { st.pro = 1; st.self = RS.self; save(); }
      RS.step = s; stopSpeak(); render(); window.scrollTo(0, 0); break; }
    case 'readall': unlockAudio(); readAll(b.dataset.k); break;
    case 'readstop': stopSpeak(); break;
    case 'gloss': { const id = b.dataset.id; if (!CH[id]) break; sheetOpener = b; sheet = {k:'c', id, s:b.dataset.s}; if (seenChunk(id)) save(); renderSheet(); if (state.settings.autoread) speak(b.dataset.s); break; }
    case 'gl': sheetOpener = b; sheet = {k:'g', s:b.dataset.s, es:b.dataset.es}; renderSheet(); if (state.settings.autoread) speak(b.dataset.s); break;
    case 'sheetx': closeSheet(); break;
    case 'qes': RS.showEs[RS.qi] = 1; render(); break;
    case 'rq': { const r = RD[RS.id]; const q = r.questions[RS.qi]; if (RS.ans[RS.qi]) break; const i = +b.dataset.i; RS.ans[RS.qi] = {pick:i, ok: i === q.a}; if (i === q.a) ding(); render(); break; }
    case 'rqnext': { RS.qi++; const r = RD[RS.id]; if (RS.qi >= r.questions.length) { const st = state.reads[r.id] || (state.reads[r.id] = {}); st.q = {ok: RS.ans.filter(x => x && x.ok).length, n: r.questions.length}; save(); } render(); window.scrollTo(0, 0); break; }
    case 'self': RS.self = +b.dataset.i; render(); break;
    case 'src': { const st = state.reads[RS.id] || (state.reads[RS.id] = {}); st.real = 1; save(); break; }
    case 'rdone': finishReading(); break;
    /* entreno */
    case 'train': startTrain(); break;
    case 'next': if (S && S.steps[S.i].t === 'intro') advance(); else advance(); break;
    case 'opt': if (S && S.cur) finishQ(b.dataset.id === S.cur.id, b.dataset.id); break;
    case 'cz': if (S && S.cur) { const o = S.cur.opts[+b.dataset.i]; finishQ(o === splitEx(CH[S.cur.id].ex).ans, o); } break;
    case 'clozees': if (S && S.cur) { S.cur.showEs = true; render(); } break;
    case 'dunno': if (S && S.cur) finishQ(false, null); break;
    case 'tile': tapTile(+b.dataset.k); break;
    case 'listen': if (S && S.cur) { const c = CH[S.cur.id]; speakSeq([{text: splitEx(c.ex).ans}, {text: plainEx(c.ex)}]); } break;
    case 'quit': if (S) { S.quitAsk = true; render(); } break;
    case 'quitno': if (S) { S.quitAsk = false; render(); } break;
    case 'quityes': S = null; go('home'); break;
    /* trucos */
    case 'truco': { const t = CT.trucos.find(x => x.id === b.dataset.id); TS = {id: t.id, started:false, qi:0, ans:[], qo: t.checks.map(() => shuffle([0,1,2,3], Math.random))}; go('truco'); break; }
    case 'tstart': TS.started = true; render(); break;
    case 'tq': { const t = CT.trucos.find(x => x.id === TS.id); const q = t.checks[TS.qi]; if (TS.ans[TS.qi]) break; const i = +b.dataset.i; TS.ans[TS.qi] = {pick:i, ok: i === q.a}; if (i === q.a) ding(); render(); break; }
    case 'tnext': { const t = CT.trucos.find(x => x.id === TS.id); TS.qi++;
      if (TS.qi >= t.checks.length) { const ok = TS.ans.filter(x => x && x.ok).length; const st = state.trucos[t.id] || (state.trucos[t.id] = {}); const first = !st.done; st.done = 1; st.best = Math.max(st.best || 0, ok); if (first) state.stars++; save(); }
      render(); break; }
    /* habla */
    case 'ttab': TK.tab = b.dataset.t; TK.fid = null; render(); break;
    case 'frame': TK.fid = b.dataset.id; TK.fill = {}; TK.slot = null; render(); break;
    case 'frames': TK.fid = null; render(); break;
    case 'slot': TK.slot = b.dataset.s; delete TK.fill[b.dataset.s]; render(); break;
    case 'fillv': TK.fill[b.dataset.s] = b.dataset.v; TK.slot = null; render(); break;
    case 'said': { const fr = CT.talk.frames.find(f => f.id === TK.fid); state.talk.n++; state.talk.log.push({t: Date.now(), f: fr.id, s: frameText(fr, TK.fill)}); if (state.talk.log.length > 100) state.talk.log = state.talk.log.slice(-100); save(); flash = ''; TK.fill = {}; TK.slot = null; TK.fid = null; render(); break; }
    case 'cmpa': TK.cmp.a = b.dataset.id; if (TK.cmp.b === TK.cmp.a) TK.cmp.b = null; TK.cmp.stat = null; render(); break;
    case 'cmpb': TK.cmp.b = b.dataset.id; TK.cmp.stat = null; render(); break;
    case 'cmps': TK.cmp.stat = b.dataset.k; render(); break;
    case 'cmpgo': { const C = TK.cmp; const res = compareSentence(PL[C.a], PL[C.b], C.stat, CT.stats, Date.now()); if (!res) break; C.res = res; C.phase = 'guess'; render(); break; }
    case 'cmpguess': { const C = TK.cmp; C.guess = b.dataset.g; C.phase = 'build'; C.tiles = makeTiles(C.res.words, C.res.extra, Math.random); C.used = []; C.pos = 0; C.errors = 0; C.wrong = -1; render(); break; }
    case 'ctile': { const C = TK.cmp; const k = +b.dataset.k; if (C.used.indexOf(k) >= 0) break;
      if (tileKey(C.tiles[k]) === tileKey(C.res.words[C.pos])) { C.used.push(k); C.pos++; C.wrong = -1; if (C.pos >= C.res.words.length) { C.phase = 'done'; state.talk.cmp = (state.talk.cmp || 0) + 1; save(); ding(); render(); speak(C.res.s); break; } }
      else { C.errors++; C.wrong = k; }
      render(); break; }
    case 'cmpsaid': { const C = TK.cmp; if (C.said) break; C.said = true; state.talk.n++; state.talk.log.push({t: Date.now(), f: 'cmp', s: C.res.s}); save(); render(); break; }
    case 'cmpnew': TK.cmp = {a: TK.cmp.a, b: null, stat: null, phase: 'pick'}; render(); break;
    case 'dadopen': TK.dadOpen = TK.dadOpen || {}; TK.dadOpen[+b.dataset.i] = 1; render(); break;
    /* adultos */
    case 'gate': G = {a: ri(12, 19), b: ri(6, 9), bad: false}; go('gate'); break;
    case 'gatego': { const i = document.getElementById('gate'); if (i && parseInt(i.value, 10) === G.a * G.b) { P.resetAsk = false; go('parents'); } else { G.bad = true; render(); } break; }
    case 'savename': { const i = document.getElementById('nm'); if (i) { state.name = i.value.trim().slice(0, 24); save(); render(); } break; }
    case 'exp': doExport(); break;
    case 'expcopy': { const ta = document.getElementById('exptext'); const ok = () => { X.msg = 'Texto copiado. Pégalo en una nota o un correo para guardarlo.'; render(); };
      try { navigator.clipboard.writeText(X.json).then(ok, () => { if (ta) { ta.focus(); ta.select(); } X.msg = 'Selecciona el texto y cópialo a mano.'; render(); }); } catch(e) { if (ta) { ta.focus(); ta.select(); } } break; }
    case 'imptext': { const ta = document.getElementById('imptext'); parseImport(ta ? ta.value : ''); break; }
    case 'impx': X.pending = null; X.msg = 'Importación cancelada. Tu progreso no ha cambiado.'; render(); break;
    case 'impgo': { if (!X.pending) break; try { localStorage.setItem(BKEY, JSON.stringify(state)); } catch(e) {}
      state = X.pending.state; state.updatedAt = Date.now(); X.pending = null; X.undo = true; save(); counted = true; shownStars = state.stars;
      const ps = progressSummary(state); X.msg = 'Progreso importado: ' + ps.stars + (ps.stars === 1 ? ' estrella' : ' estrellas') + ' y ' + ps.reads + (ps.reads === 1 ? ' lectura terminada.' : ' lecturas terminadas.'); render(); break; }
    case 'impundo': { let prev = null; try { prev = JSON.parse(localStorage.getItem(BKEY) || 'null'); } catch(e) {}
      if (prev) { state = merge(defaultState(), prev); state.updatedAt = Date.now(); save(); shownStars = state.stars; X.msg = 'Importación deshecha: has vuelto al progreso anterior.'; } else X.msg = 'No hay copia anterior guardada en este dispositivo.';
      X.undo = false; render(); break; }
    case 'reset': P.resetAsk = true; render(); break;
    case 'resetno': P.resetAsk = false; render(); break;
    case 'resetyes': { const keep = Object.assign({}, state.settings); state = defaultState(); state.settings = keep; P.resetAsk = false; save(); render(); break; }
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  unlockAudio();
  if (b.tagName === 'A') { act(b.dataset.a, b); return; }
  e.preventDefault(); act(b.dataset.a, b);
});
document.addEventListener('change', e => {
  const t0 = e.target;
  if (t0 && t0.id === 'impfile') { const f = t0.files && t0.files[0]; if (!f) return; if (f.size > 3000000) { X.msg = 'El archivo es demasiado grande para ser una copia de Hoops English.'; render(); return; }
    const rd = new FileReader(); rd.onload = () => parseImport(String(rd.result || '')); rd.onerror = () => { X.msg = 'No se ha podido leer el archivo.'; render(); }; rd.readAsText(f); return; }
  const t = e.target; if (!t || !t.dataset || !t.dataset.set) return; const s = state.settings, k = t.dataset.set;
  if (k === 'pace' || k === 'voice') { if (t.checked) s[k] = t.value; }
  else if (k === 'rate') { if (t.checked) s.rate = parseFloat(t.value); }
  else if (k === 'fav') { const id = t.dataset.id; s.favs = (s.favs || []).filter(x => x !== id); if (t.checked) s.favs.push(id); s.favsAt = Date.now(); syncFavs(true); }
  else s[k] = !!t.checked;
  save();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && sheet) { closeSheet(); return; }
  if (e.key === 'Tab' && sheet) { const f = Array.from($sheet.querySelectorAll('.sheet button')); if (f.length) { const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } else if (i < 0) { e.preventDefault(); f[0].focus(); } } return; }
  if (e.key !== 'Enter') return; const t = e.target;
  if (t && t.id === 'gate') { const b = document.querySelector('[data-a="gatego"]'); if (b) b.click(); }
  else if (t && t.id === 'nm') { const b = document.querySelector('[data-a="savename"]'); if (b) b.click(); }
});

render();
fetchFilePacks();
initCloud();
askPersist();
regSW();
})();
