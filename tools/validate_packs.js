#!/usr/bin/env node
/* Valida packs.json con el mismo motor que usa la app (src/engine.js) antes de publicarlo.
   Uso (desde la raíz del repositorio):  node tools/validate_packs.js [ruta/a/packs.json]
   Sale con código 1 y la lista de problemas si algo falla. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const C = require(path.join(ROOT, 'src', 'content.js'));
const E = require(path.join(ROOT, 'src', 'engine.js'));
const file = process.argv[2] || path.join(ROOT, 'packs.json');

const errors = [], warnings = [];
const bad = m => errors.push(m), warn = m => warnings.push(m);

let data;
try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.error('packs.json no es JSON válido: ' + e.message); process.exit(1); }
if (!data || data.version !== 1 || !Array.isArray(data.packs)) { console.error('Formato esperado: {"version":1,"packs":[…]}'); process.exit(1); }
if (data.packs.length > 26) bad('Hay ' + data.packs.length + ' packs; conserva como mucho los 26 más recientes.');

const pids = new Set(C.players.map(p => p.id));
const baseChunk = new Set(C.chunks.map(c => c.id)), baseRead = new Set(C.readings.map(r => r.id));
const allChunks = new Set([...baseChunk]);
data.packs.forEach(p => (p.chunks || []).forEach(c => allChunks.add(c.id)));
const seenPack = new Set(), seenR = new Set(), seenC = new Set();
const NBA = /^https:\/\/www\.nba\.com\//, IMG = /\.(png|jpe?g|gif|webp|svg|avif)(\?|$)/i;

data.packs.forEach(p => {
  const id = p && p.id;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(id || '')) bad('Pack con id no válido: ' + id);
  if (seenPack.has(id)) bad('Pack repetido: ' + id); seenPack.add(id);
  const s = E.sanitizePack(p, pids);
  if (!s) { bad('El validador de la app descarta el pack ' + id); return; }
  if (s.readings.length !== (p.readings || []).length) bad('Se pierde alguna lectura de ' + id + ' al sanearlo');
  if (s.chunks.length !== (p.chunks || []).length) bad('Se pierde alguna expresión de ' + id + ' al sanearlo');
  if (s.players.length !== (p.players || []).length) bad('Se pierde algún jugador de ' + id + ' al sanearlo');
  (p.chunks || []).forEach(c => {
    if (baseChunk.has(c.id) || seenC.has(c.id)) bad('Expresión repetida: ' + c.id); seenC.add(c.id);
    const sp = E.splitEx(c.ex);
    if (!sp) bad('Ejemplo sin {hueco} en ' + c.id);
    else if ((c.d || []).some(x => x.toLowerCase() === sp.ans.toLowerCase())) bad('Un distractor coincide con la respuesta en ' + c.id);
    if (c.ev && !E.splitEx(c.ev)) bad('Frase cotidiana sin {hueco} en ' + c.id);
  });
  (p.readings || []).forEach(r => {
    if (baseRead.has(r.id) || seenR.has(r.id)) bad('Lectura repetida: ' + r.id); seenR.add(r.id);
    if ((r.title || '').length > 40) warn('Título largo (' + r.title.length + ' caracteres) en ' + r.id);
    (r.rookie || []).concat(r.pro || []).forEach(par => {
      E.parseMarkup(par).filter(t => t.k === 'c').forEach(t => { if (!allChunks.has(t.id)) bad('[[' + t.id + '|…]] no existe (lectura ' + r.id + ')'); });
      const plain = E.plainOf(par);
      if (/[\[\]{}|]/.test(plain)) bad('Marcado roto en ' + r.id + ': ' + plain.slice(0, 60));
      const sents = E.splitSentences(par);
      if (E.plainOf(sents.join(' ')).replace(/\s+/g, ' ') !== plain.replace(/\s+/g, ' ')) bad('Las frases no se separan bien en ' + r.id);
    });
    const words = (r.rookie || []).map(E.plainOf).join(' ').split(/\s+/).filter(Boolean).length;
    if (words < 80 || words > 140) bad('Texto rookie de ' + r.id + ' con ' + words + ' palabras (80–140)');
    (r.questions || []).forEach((q, i) => {
      if (!Array.isArray(q.o) || q.o.length !== 4 || new Set(q.o).size !== 4) bad('Pregunta ' + (i + 1) + ' de ' + r.id + ' sin 4 opciones distintas');
      if (!(q.a >= 0 && q.a <= 3)) bad('Respuesta fuera de rango en la pregunta ' + (i + 1) + ' de ' + r.id);
    });
    if (r.predict && !(r.predict.a >= 0 && r.predict.a < (r.predict.o || []).length)) bad('Predicción mal formada en ' + r.id);
    (r.sources || []).forEach(src => {
      if (!NBA.test(src.url || '')) bad('Fuente que no es de nba.com en ' + r.id + ': ' + src.url);
      if (IMG.test(src.url || '')) bad('Enlace a imagen en ' + r.id);
    });
  });
});

// el conjunto completo funciona con el motor
try {
  const merged = E.mergeContent(C, data.packs.map(p => E.sanitizePack(p, pids)).filter(Boolean));
  const st = E.buildSession({items: {}, settings: {pace: 'normal'}}, merged.chunks, Date.now(), {rnd: () => 0.5});
  if (!merged.readings.length || st === undefined) bad('El contenido combinado no genera sesión');
} catch (e) { bad('Error al combinar con el contenido base: ' + e.message); }

warnings.forEach(w => console.log('Aviso: ' + w));
if (errors.length) { errors.forEach(e => console.error('ERROR: ' + e)); process.exit(1); }
console.log('OK: ' + data.packs.length + ' packs, ' + seenR.size + ' lecturas y ' + seenC.size + ' expresiones listos para publicar.');
