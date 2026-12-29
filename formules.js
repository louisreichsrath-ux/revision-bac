// Vérifie le contenu : formules valides, totaux sur 20, renvois justes, compétences assez fournies
const fs = require('fs'), katex = require('katex'), D = __dirname + '/src/contenu/', chaps = fs.readdirSync(D).filter(f => f.startsWith('chap-')).sort();
const s = ['programme.js', 'suites-cours.js', 'suites-questions.js', 'suites-exercices.js', 'chapitres.js', ...chaps, 'concours.js', 'defis.js', 'blancs.js'].map(f => fs.readFileSync(D + f, 'utf8')).join('\n');
const { CH, SRC, TYPES, CON, DEFIS, BLANCS } = new Function(s + ';return {CH,SRC,TYPES,CON,DEFIS,BLANCS}')(); let n = 0, k = 0; const ko = (...m) => { k++; console.log(...m); };
const w = o => { if (typeof o === 'string') { const t = o.replace(/```[\s\S]*?```|`[^`]*`/g, ''); if ((t.match(/\$/g) || []).length % 2) ko('$ impair', o); if ((t.match(/\*\*/g) || []).length % 2) ko('** impair', o); for (const m of t.matchAll(/\$([^$]*)\$/g)) { n++; try { katex.renderToString(m[1], { strict: false }) } catch (e) { ko(e.message) } } const h = t.replace(/\$[^$]*\$/g, ''); if (/\\[a-z]|\{|\}/.test(h)) ko('hors formule', h); } else if (o && typeof o === 'object') Object.values(o).forEach(w); };
const FT = { m: Object.keys(TYPES), p: ['phr', 'cit', 'par', 'exe', 'lie', 'lon', 'aut', 'pbm', 'def'], s: ['uni', 'sch', 'loi', 'cal', 'jus', 'cou'] }; FT.x = FT.m; FT.h = FT.s;
for (const [id, K] of Object.entries(CH)) {
  w([K.LECONS, K.QUESTIONS, K.EXOS, K.COMP]); const ft = FT[id[0]], src = l => (l || []).forEach(x => SRC[x] || ko(id, 'source', x)); src(K.src);
  if (id !== 'm5') K.QUESTIONS = K.QUESTIONS.map(q => ({ s: q[0], t: q[1], q: q[2], o: q[3], e: q[4] }));
  const cpt = {}; K.QUESTIONS.forEach((q, i) => { cpt[q.s] = (cpt[q.s] || 0) + 1; if (!K.COMP[q.s] || !ft.includes(q.t)) ko(id, 'question', i, q.s, q.t); if (new Set(q.o).size !== q.o.length || q.o.length < 2 || !q.e) ko(id, 'réponses', i); });
  for (const [c, v] of Object.entries(K.COMP)) { if (!K.LECONS[v[1] - 1]) ko(id, 'leçon', c); if ((cpt[c] || 0) < 3) ko(id, 'moins de 3 questions', c); }
  K.LECONS.forEach((l, i) => { src(l.src); if (!l.k || l.k.o.length < 2) ko(id, 'vérif', i); l.b.forEach(b => { if (b[0] === 'act' && id !== 'm5' && !(K.ACT || {})[b[1]]) ko(id, 'activité', b[1]); if (!['p', 'def', 'th', 'dem', 'ex', 'piege', 'meth', 'act', 'tab', 'av', 'cit', 'aut', 'svg', 'par', 'texte', 'reps'].includes(b[0])) ko(id, 'bloc', b[0]); }); });
  if (K.EXOS.filter(e => e.bac).length !== 1) ko(id, 'exercice qui valide'); K.EXOS.forEach(e => { src(e.src); const t = e.q.reduce((a, q) => a + q.g.reduce((b, g) => b + g[0], 0), 0); if (Math.abs(t - 20) > 1e-9) ko(id, e.id, 'total', t); e.q.forEach((q, i) => { if (id !== 'm5' && !K.COMP[q.s]) ko(id, e.id, i, 'compétence', q.s); q.g.forEach(g => ft.includes(g[2]) || ko(id, e.id, 'type', g[2])); }); });
  console.log(id, K.LECONS.length + ' leçons', K.QUESTIONS.length + ' questions', K.EXOS.length + ' exercices');
}
// Concours : formules, barèmes, renvois
w([CON.SERIES, CON.PB, CON.FICHES, CON.ANNALES.map(a => a.th)]); const fi = l => l.forEach(x => CON.FICHES[x] || CH[x] || ko('concours', 'fiche', x)); CON.COURS.forEach(c => fi(c[1])); CON.ANNALES.forEach(a => fi(a.rev));
CON.SERIES.forEach(s => { fi(s.fiches); s.ex.forEach(e => e.a.forEach(a => { if (a.length !== 3 || ![0, 1].includes(a[1])) ko('concours', s.id, a[0]); })); });
CON.PB.forEach(p => { fi(p.fiches); const t = p.q.reduce((a, q) => a + q.g.reduce((b, g) => b + g[0], 0), 0); if (Math.abs(t - 20) > 1e-9) ko('concours', p.id, 'total', t); p.q.forEach(q => q.g.forEach(g => FT[p.m].includes(g[2]) || ko('concours', p.id, 'type', g[2]))); });
// Challenges et bacs blancs : chapitres connus, barème, type des critères, identifiants tous différents
w([DEFIS, BLANCS]); [...DEFIS, ...BLANCS].forEach(p => { p.ch.forEach(c => CH[c] || ko(p.id, 'chapitre', c)); const t = p.q.reduce((a, q) => a + q.g.reduce((b, g) => b + g[0], 0), 0); if (!p.sn && Math.abs(t - 20) > 1e-9) ko(p.id, 'total', t); p.q.forEach(q => { if (!q.h || !q.c.length) ko(p.id, 'indice ou correction'); q.g.forEach(g => FT[p.m].includes(g[2]) || ko(p.id, 'type', g[2])); }); if (!/^[a-z]+$/.test(p.id)) ko(p.id, 'identifiant'); });
{ const l = [...CON.PB, ...DEFIS, ...BLANCS].map(p => p.id); if (new Set(l).size !== l.length) ko('identifiants en double'); }
console.log(n + ' formules, ' + k + ' erreur(s)'); process.exit(k ? 1 : 0);
