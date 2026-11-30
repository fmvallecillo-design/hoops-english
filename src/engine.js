/*ENGINE-START*/
const DAYMS = 86400000;
const INTERVALS = [0, 1, 2, 4, 8, 16];
const PACE = {calm: 3, normal: 5, fast: 7};
const MAX_REV = 12, MIN_Q = 6;
const TYPES = {v: 'Verbos', pv: 'Verbos con partícula', adv: 'Adverbios', con: 'Conectores', exp: 'Expresiones', st: 'Lenguaje NBA'};
const TYPE_ORDER = ['v', 'pv', 'adv', 'con', 'exp', 'st'];
const TRUCO_IDS = ['scout', 'gemelas', 'falsos', 'pasado', 'phrasal', 'conectores', 'stats', 'mente', 'hablar'];
const KINDS = {recap: 'CRÓNICA', bio: 'BIOGRAFÍA', record: 'RÉCORD'};

function sod(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function newItem() { return {b: -1, d: 0, ok: 0, ko: 0, last: 0, lastKo: 0, seen: 0}; }
function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* Leitner: cajas a 0 (misma sesión), 1, 2, 4, 8 y 16 días. Acierto sube una caja si tocaba; fallo vuelve a la 1. */
function grade(r, ok, now) {
  r.last = now;
  if (ok) { r.ok++; if (r.b <= 0 || now >= r.d) { r.b = Math.min(5, Math.max(0, r.b) + 1); r.d = sod(now) + INTERVALS[r.b] * DAYMS; } }
  else { r.ko++; r.lastKo = now; r.b = 1; r.d = sod(now) + DAYMS; }
  return r;
}

/* ---------- frases con {hueco} ---------- */
function splitEx(ex) { const m = /^([^{}]*)\{([^{}]+)\}([^{}]*)$/.exec(ex || ''); return m ? {pre: m[1], ans: m[2], post: m[3]} : null; }
function plainEx(ex) { return String(ex || '').replace(/[{}]/g, ''); }
function wordsOf(s) { return String(s).trim().split(/\s+/).filter(Boolean); }
function buildSentence(c) {
  const src = c.ev ? c.ev : c.ex, es = c.ev ? c.evEs : c.exEs;
  const en = plainEx(src), w = wordsOf(en);
  if (w.length < 3 || w.length > 9) return null;
  return {en, es, words: w};
}
function tileKey(w) { return String(w).toLowerCase(); }

/* El tipo de pregunta sube con la caja: significado → escuchar → hueco → construir la frase */
function pickMode(c, r, s, canSpeak, rnd, retry) {
  if (retry) return 'meaning';
  const b = Math.max(0, r.b), listen = !!s.listen && !!canSpeak, build = !!buildSentence(c);
  if (b <= 0) return 'meaning';
  if (b === 1) return (listen && rnd() < 0.4) ? 'listen' : 'meaning';
  if (b === 2) return rnd() < 0.6 ? 'cloze' : 'meaning';
  if (b === 3) return build ? 'build' : 'cloze';
  const pool = ['cloze']; if (build) pool.push('build', 'build'); if (listen) pool.push('listen');
  return pool[Math.floor(rnd() * pool.length)];
}

/* Distractores de significado: de otros tipos mientras es nueva; del mismo tipo cuando ya está asentada. */
function meaningOptions(c, all, r, rnd) {
  const cands = all.filter(x => x.id !== c.id && x.es !== c.es && x.en !== c.en);
  const same = shuffle(cands.filter(x => x.t === c.t), rnd), other = shuffle(cands.filter(x => x.t !== c.t), rnd);
  const ordered = (r && r.b >= 2) ? same.concat(other) : other.concat(same);
  const chosen = [];
  for (const x of ordered) { if (chosen.length >= 3) break; if (chosen.some(y => y.es === x.es)) continue; chosen.push(x); }
  return shuffle([c.id].concat(chosen.map(x => x.id)), rnd);
}
function clozeOptions(c, rnd) { const p = splitEx(c.ex); return shuffle([p.ans].concat(c.d.slice(0, 3)), rnd); }
function makeTiles(words, extra, rnd) {
  const all = words.concat(extra || []); let mix = all;
  for (let k = 0; k < 12; k++) { mix = shuffle(all, rnd); if (all.length < 3 || mix.join(' ') !== all.join(' ')) break; }
  return mix;
}

function weave(R, N) {
  const seq = [], del = []; let ri = 0, ni = 0, guard = 0;
  const push = st => { seq.push(st); del.forEach(x => { x.w--; }); };
  while ((ri < R.length || ni < N.length || del.length) && guard++ < 1000) {
    const k = del.findIndex(x => x.w <= 0);
    if (k >= 0) { push({t: 'q', id: del[k].id}); del.splice(k, 1); continue; }
    if (ni < N.length && (ri >= R.length || seq.length % 3 === 0)) { const id = N[ni++]; push({t: 'intro', id}); del.push({id, w: 2}); continue; }
    if (ri < R.length) { push({t: 'q', id: R[ri++]}); continue; }
    del.sort((a, b) => a.w - b.w); const x = del.shift(); push({t: 'q', id: x.id});
  }
  return seq;
}

/* Orden de entrada de las nuevas: primero las que ya ha visto leyendo; si no, turnándose entre tipos. */
function introOrder(chunks) {
  const by = TYPE_ORDER.map(t => chunks.filter(c => c.t === t)); const out = []; let k = 0, left = chunks.length, guard = 0;
  while (left > 0 && guard++ < 500) { by.forEach(list => { if (list[k]) { out.push(list[k].id); left--; } }); k++; }
  return out;
}

function buildSession(state, chunks, now, o) {
  o = o || {}; const rnd = o.rnd || Math.random; const s = state.settings; const off = new Set(s.off || []);
  const en = chunks.filter(c => !off.has(c.id) && (!o.type || c.t === o.type));
  if (!en.length) return null;
  const it = id => state.items[id] || (state.items[id] = newItem());
  const recent = now - 3 * DAYMS;
  const due = en.filter(c => { const r = it(c.id); return r.b >= 0 && r.d <= now; }).sort((a, b) => {
    const ra = it(a.id), rb = it(b.id); const fa = ra.lastKo >= recent ? 0 : 1, fb = rb.lastKo >= recent ? 0 : 1;
    return fa - fb || ra.b - rb.b || ra.d - rb.d; });
  let R = due.slice(0, MAX_REV).map(c => c.id);
  let nNew = PACE[s.pace] || PACE.normal;
  if (R.length >= 10) nNew = Math.min(nNew, 2); else if (R.length >= 6) nNew = Math.min(nNew, 3);
  const order = introOrder(en); const pos = {}; order.forEach((id, i) => { pos[id] = i; });
  const fresh = en.filter(c => it(c.id).b < 0).sort((a, b) => {
    const sa = it(a.id).seen || 0, sb = it(b.id).seen || 0;
    if (!!sa !== !!sb) return sa ? -1 : 1;
    if (sa && sb && sa !== sb) return sa - sb;
    return pos[a.id] - pos[b.id]; });
  const N = fresh.slice(0, nNew).map(c => c.id);
  let extra = false;
  if (R.length + N.length < MIN_Q) {
    const pool = en.filter(c => { const r = it(c.id); return r.b >= 0 && r.d > now; }).sort((a, b) => { const ra = it(a.id), rb = it(b.id); return ra.b - rb.b || ra.last - rb.last; });
    const add = pool.slice(0, MIN_Q + 2 - R.length - N.length).map(c => c.id);
    if (add.length) extra = true; R = R.concat(add);
  }
  if (!R.length && !N.length) return null;
  return {steps: weave(shuffle(R, rnd), N), extra, newIds: N, due: due.length};
}

/* ---------- marcado de las lecturas ---------- */
function parseMarkup(s) {
  const out = [], re = /\[\[([a-z0-9-]+)\|([^\]|]+)\]\]|\{\{([^{}|]+)\|([^{}]+)\}\}/g; let last = 0, m;
  s = String(s || '');
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({k: 't', s: s.slice(last, m.index)});
    if (m[1]) out.push({k: 'c', id: m[1], s: m[2]}); else out.push({k: 'g', s: m[3], es: m[4]});
    last = re.lastIndex;
  }
  if (last < s.length) out.push({k: 't', s: s.slice(last)});
  return out;
}
function plainOf(s) { return parseMarkup(s).map(t => t.s).join(''); }
function insideMarkup(s, i) {
  const pre = s.slice(0, i);
  const a = (pre.match(/\[\[/g) || []).length - (pre.match(/\]\]/g) || []).length;
  const b = (pre.match(/\{\{/g) || []).length - (pre.match(/\}\}/g) || []).length;
  return a > 0 || b > 0;
}
const ABBR = /(?:\bNo|\bP\.J|\bL\.A|\bvs|\bJr|\bDr|\bMr|\bMrs|\bSt|\bU\.S|\bD\.C)\.$/;
function splitSentences(par) {
  par = String(par || ''); const res = []; let start = 0;
  for (let i = 0; i < par.length; i++) {
    const ch = par[i];
    if (ch !== '.' && ch !== '!' && ch !== '?') continue;
    let j = i + 1; while (j < par.length && /["'”’)\]}]/.test(par[j])) j++;
    if (j >= par.length || par[j] !== ' ') continue;
    let k = j; while (k < par.length && par[k] === ' ') k++;
    const next = par[k];
    if (!next || !/[A-Z0-9"“‘'¡¿(\[{]/.test(next)) continue;
    if (ch === '.' && ABBR.test(par.slice(start, i + 1))) continue;
    if (insideMarkup(par, i)) continue;
    res.push(par.slice(start, j).trim()); start = k; i = k - 1;
  }
  if (start < par.length) res.push(par.slice(start).trim());
  return res.filter(Boolean);
}
const SAY = [[/\b76ers\b/g, 'Seventy-Sixers'], [/Dončić/g, 'Donchich'], [/Jokić/g, 'Yokich'], [/\bSGA\b/g, 'S. G. A.'],
  [/(\d+)-for-(\d+)/g, '$1 for $2'], [/(\d+)-(\d+)/g, '$1 to $2'], [/\bNo\. (\d+)/g, 'number $1'], [/(\d)\.(\d)/g, '$1 point $2'],
  [/[‘’]/g, "'"], [/[“”]/g, '"'], [/…/g, '...'], [/→/g, ' to ']];
function sayText(s) { let t = String(s || ''); SAY.forEach(([re, rep]) => { t = t.replace(re, rep); }); return t; }

/* ---------- comparativos para «Habla» ---------- */
function ageOf(born, now) {
  if (!born) return null; const b = new Date(born + 'T12:00:00'), n = new Date(now);
  let a = n.getFullYear() - b.getFullYear(); const m = n.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--; return a;
}
const CMP = {
  age:    {label: 'Edad', unit: 'años', adj: 'older', base: 'old'},
  height: {label: 'Altura', unit: 'cm', adj: 'taller', base: 'tall'},
  ppg:    {label: 'Puntos por partido', unit: 'PPG', verb: 'scores', noun: 'points'},
  rpg:    {label: 'Rebotes por partido', unit: 'RPG', verb: 'grabs', noun: 'rebounds'},
  apg:    {label: 'Asistencias por partido', unit: 'APG', verb: 'averages', noun: 'assists'},
  bpg:    {label: 'Tapones por partido', unit: 'BPG', verb: 'blocks', noun: 'shots'}
};
function statValue(p, stat, stats, now) {
  if (!p) return null;
  if (stat === 'age') return ageOf(p.born, now);
  if (stat === 'height') return (typeof p.h === 'number') ? p.h : null;
  const row = stats && stats.p && stats.p[p.id]; const v = row ? row[stat] : null;
  return (typeof v === 'number' && isFinite(v)) ? v : null;
}
function compareSentence(a, b, stat, stats, now) {
  const def = CMP[stat]; if (!def || !a || !b || a.id === b.id) return null;
  const va = statValue(a, stat, stats, now), vb = statValue(b, stat, stats, now);
  if (va == null || vb == null) return null;
  const eq = Math.abs(va - vb) < 1e-9;
  const hi = vb > va ? b : a, lo = hi === a ? b : a;
  let s, extra;
  if (def.adj) {
    s = eq ? a.short + ' is as ' + def.base + ' as ' + b.short + '.' : hi.short + ' is ' + def.adj + ' than ' + lo.short + '.';
    extra = eq ? ['more', 'than'] : ['more', 'that'];
  } else {
    s = eq ? a.short + ' ' + def.verb + ' as many ' + def.noun + ' per game as ' + b.short + '.'
           : hi.short + ' ' + def.verb + ' more ' + def.noun + ' per game than ' + lo.short + '.';
    extra = eq ? ['than', 'most'] : ['that', 'most'];
  }
  return {s, words: wordsOf(s), extra, hi: eq ? null : hi.id, lo: eq ? null : lo.id, eq, va, vb};
}
function availableStats(a, b, stats, now) { return Object.keys(CMP).filter(k => statValue(a, k, stats, now) != null && statValue(b, k, stats, now) != null); }

/* ---------- packs remotos: validar antes de usar ---------- */
const RE_ID = /^[a-z0-9][a-z0-9-]{1,39}$/;
const RE_DATE = /^\d{4}-\d{2}-\d{2}$/;
const RE_URL = /^https:\/\/www\.nba\.com\/[^\s"'<>]+$/;
function str(v, max) { return (typeof v === 'string' && v.trim() && v.length <= max) ? v.trim() : null; }
function sanitizeChunk(c) {
  if (!c || typeof c !== 'object' || !RE_ID.test(c.id || '')) return null;
  const en = str(c.en, 40), es = str(c.es, 90), ex = str(c.ex, 140), exEs = str(c.exEs, 180);
  if (!en || !es || !ex || !exEs || !TYPES[c.t]) return null;
  const p = splitEx(ex); if (!p) return null;
  if (!Array.isArray(c.d) || c.d.length < 3) return null;
  const d = c.d.slice(0, 3).map(x => str(x, 30)); if (d.some(x => !x)) return null;
  if (d.some(x => x.toLowerCase() === p.ans.toLowerCase()) || new Set(d.map(x => x.toLowerCase())).size !== 3) return null;
  const out = {id: c.id, en, es, t: c.t, ex, exEs, d, court: !!c.court, tr: TRUCO_IDS.includes(c.tr) ? c.tr : 'hablar'};
  const past = str(c.past, 40); if (past) out.past = past;
  const tip = str(c.tip, 220); if (tip) out.tip = tip;
  const ev = str(c.ev, 90), evEs = str(c.evEs, 140);
  if (ev && evEs && splitEx(ev) && wordsOf(plainEx(ev)).length <= 10) { out.ev = ev; out.evEs = evEs; }
  return out;
}
function sanitizePlayer(p) {
  if (!p || !RE_ID.test(p.id || '')) return null;
  const name = str(p.name, 40), short = str(p.short, 16), team = str(p.team, 40);
  if (!name || !short || !team || /\s/.test(short)) return null;
  const out = {id: p.id, name, short, team, num: (/^\d{1,2}$/.test(String(p.num || '')) ? String(p.num) : '0'), pos: str(p.pos, 5) || '', flag: str(p.flag, 12) || '🏀'};
  if (RE_DATE.test(p.born || '')) out.born = p.born;
  if (typeof p.h === 'number' && p.h >= 150 && p.h <= 240) out.h = Math.round(p.h);
  if (p.es) out.es = true;
  return out;
}
function sanitizeReading(r, playerIds) {
  if (!r || !RE_ID.test(r.id || '') || !KINDS[r.kind] || !RE_DATE.test(r.date || '')) return null;
  const title = str(r.title, 70), kicker = str(r.kicker, 60) || '';
  if (!title) return null;
  const players = Array.isArray(r.players) ? r.players.filter(id => playerIds.has(id)).slice(0, 4) : [];
  if (!players.length) return null;
  const pars = a => Array.isArray(a) ? a.map(x => str(x, 900)).filter(Boolean).slice(0, 6) : [];
  const rookie = pars(r.rookie), pro = pars(r.pro); if (!rookie.length) return null;
  const qs = (Array.isArray(r.questions) ? r.questions : []).map(q => {
    if (!q) return null; const qq = str(q.q, 160), qes = str(q.qes, 180) || '';
    if (!qq || !Array.isArray(q.o) || q.o.length !== 4) return null;
    const o = q.o.map(x => str(String(x), 70)); if (o.some(x => !x) || new Set(o).size !== 4) return null;
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) return null;
    return {q: qq, qes, o, a: q.a, ev: str(q.ev, 240) || ''};
  }).filter(Boolean).slice(0, 4);
  if (qs.length < 2) return null;
  const sources = (Array.isArray(r.sources) ? r.sources : []).map(x => x && RE_URL.test(x.url || '') && str(x.title, 140) ? {title: x.title.trim(), url: x.url} : null).filter(Boolean).slice(0, 3);
  if (!sources.length) return null;
  const box = (Array.isArray(r.box) ? r.box : []).map(x => Array.isArray(x) && str(String(x[0]), 16) && str(String(x[1]), 10) ? [String(x[0]), String(x[1])] : null).filter(Boolean).slice(0, 5);
  let predict = null;
  if (r.predict && str(r.predict.q, 160) && Array.isArray(r.predict.o) && r.predict.o.length === 4 && Number.isInteger(r.predict.a) && r.predict.a >= 0 && r.predict.a <= 3) {
    const o = r.predict.o.map(x => str(String(x), 40)); if (!o.some(x => !x)) predict = {q: r.predict.q, o, a: r.predict.a};
  }
  return {id: r.id, kind: r.kind, date: r.date, players, title, kicker, box, boxNote: str(r.boxNote, 80) || '', predict, rookie, pro, questions: qs, sources};
}
function sanitizeStats(st) {
  if (!st || !RE_DATE.test(st.asOf || '') || !st.p || typeof st.p !== 'object') return null;
  const p = {};
  Object.keys(st.p).slice(0, 40).forEach(id => {
    if (!RE_ID.test(id)) return; const row = st.p[id]; if (!row || typeof row !== 'object') return; const o = {};
    ['ppg', 'rpg', 'apg', 'bpg'].forEach(k => { const v = row[k]; if (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 60) o[k] = Math.round(v * 10) / 10; });
    if (Object.keys(o).length) p[id] = o;
  });
  return Object.keys(p).length ? {asOf: st.asOf, p} : null;
}
function sanitizePack(pack, basePlayerIds) {
  if (!pack || typeof pack !== 'object' || !RE_ID.test(pack.id || '') || !RE_DATE.test(pack.date || '')) return null;
  const players = (Array.isArray(pack.players) ? pack.players : []).map(sanitizePlayer).filter(Boolean).slice(0, 10);
  const pids = new Set(Array.from(basePlayerIds || []).concat(players.map(p => p.id)));
  const chunks = (Array.isArray(pack.chunks) ? pack.chunks : []).map(sanitizeChunk).filter(Boolean).slice(0, 12);
  const readings = (Array.isArray(pack.readings) ? pack.readings : []).map(r => sanitizeReading(r, pids)).filter(Boolean).slice(0, 4);
  const stats = sanitizeStats(pack.stats);
  if (!readings.length && !chunks.length && !stats) return null;
  return {id: pack.id, date: pack.date, players, chunks, readings, stats};
}
function mergeContent(base, packs) {
  const chunks = base.chunks.slice(), cIds = new Set(chunks.map(c => c.id));
  const players = base.players.slice(), pIds = new Set(players.map(p => p.id));
  const readings = base.readings.map(r => Object.assign({src: 'base'}, r)), rIds = new Set(readings.map(r => r.id));
  let stats = {asOf: base.stats.asOf, p: Object.assign({}, base.stats.p)};
  (packs || []).slice().sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).forEach(p => {
    p.players.forEach(x => { if (!pIds.has(x.id)) { players.push(x); pIds.add(x.id); } });
    p.chunks.forEach(c => { if (!cIds.has(c.id)) { chunks.push(c); cIds.add(c.id); } });
    p.readings.forEach(r => { if (!rIds.has(r.id)) { readings.push(Object.assign({src: p.id}, r)); rIds.add(r.id); } });
    if (p.stats && p.stats.asOf >= stats.asOf) { stats = {asOf: p.stats.asOf, p: Object.assign({}, stats.p, p.stats.p)}; }
  });
  return {chunks, players, readings, stats, trucos: base.trucos, talk: base.talk, packs: (packs || []).length};
}
/*ENGINE-END*/
if (typeof module !== 'undefined') module.exports = {DAYMS, INTERVALS, PACE, TYPES, TYPE_ORDER, TRUCO_IDS, KINDS, sod, newItem, shuffle, grade, splitEx, plainEx, wordsOf, buildSentence, tileKey, pickMode, meaningOptions, clozeOptions, makeTiles, weave, introOrder, buildSession, parseMarkup, plainOf, splitSentences, sayText, ageOf, CMP, statValue, compareSentence, availableStats, sanitizePack, sanitizeChunk, sanitizeReading, mergeContent};
