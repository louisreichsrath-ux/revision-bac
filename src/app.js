'use strict';
// ---------- Outils ----------
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Texte enrichi : $LaTeX$, **gras**, `code`, blocs ```code```
const T = s => String(s).split(/(```[\s\S]*?```|`[^`]*`|\$[^$]*\$)/).map((m, i, l) => {
  const court = k => k > 0 && l[k] && l[k][0] === '$' && l[k].length < 16 && /^[.,)]/.test(l[k + 1] || ''); // la ponctuation reste collée à une formule courte
  if (court(i - 1)) m = m.slice(1);
  if (m.startsWith('```')) return '<pre>' + esc(m.slice(3, -3).replace(/^\n|\n$/g, '')) + '</pre>';
  if (m[0] === '`') return '<code>' + esc(m.slice(1, -1)) + '</code>';
  if (m[0] === '$' && i % 2) return (court(i) ? '<span style="white-space:nowrap">' : '') + '<span class="math">' + katex.renderToString(m.slice(1, -1).replace(/\]-(\\infty|a)/g, ']{-$1}'), { throwOnError: false, strict: false }) + '</span>' + (court(i) ? l[i + 1][0] + '</span>' : '');
  return esc(m).replace(/« /g, '«\u00a0').replace(/ ([»;:!?])/g, '\u00a0$1').replace(/\n/g, '<br>');
}).join('').replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/<br>(<pre>)|(<\/pre>)<br>/g, '$1$2');
const nb = (x, d = 1) => (+(+x).toFixed(d)).toString().replace('.', ',').replace('-', '−');
const pl = (n, mot, plur) => n + ' ' + (n > 1 ? plur || mot + 's' : mot);
// Dates : chaînes AAAA-MM-JJ à l’heure locale
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const jour = () => iso(new Date());
const dat = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j, 12); };
const plus = (s, n) => { const d = dat(s); d.setDate(d.getDate() + n); return iso(d); };
const ecart = (a, b) => Math.round((dat(b) - dat(a)) / 864e5);
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const SEM = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const jm = s => { const d = dat(s); return (d.getDate() === 1 ? '1er' : d.getDate()) + ' ' + MOIS[d.getMonth()]; };
const jjm = s => SEM[dat(s).getDay()] + ' ' + jm(s);
const quand = s => { const n = ecart(jour(), s); return n === 0 ? 'aujourd’hui' : n === 1 ? 'demain' : n > 0 ? 'dans ' + n + ' jours' : 'il y a ' + pl(-n, 'jour'); };
const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const chap = id => CHAPITRES.find(c => c.id === id);
Object.entries(CH).forEach(([id, K]) => { K.id = id; K.mat = chap(id).mat; K.nom = chap(id).nom; K.LECONS.forEach(l => l.src = l.src || K.src); K.EXOS.forEach(e => e.src = e.src || K.src); K.QUESTIONS.forEach((q, i) => { if (Array.isArray(q)) K.QUESTIONS[i] = { id: i, s: q[0], t: q[1], q: q[2], o: q[3], e: q[4] }; }); });
const PRETS = CHAPITRES.filter(c => CH[c.id]).map(c => CH[c.id]), PAR_SLUG = Object.fromEntries(PRETS.map(K => [K.slug, K]));

// Copies notées question par question : problèmes du concours, challenges, bacs blancs
CON.PB.forEach(e => { e.g = 'concours-pb'; });
const PBS = [...CON.PB, ...DEFIS, ...BLANCS], pbs = id => PBS.find(e => e.id === id), adr = e => e.g + '-' + e.id;
const RETOUR = { 'concours-pb': 'concours', challenge: 'challenges', blanc: 'blancs' };

// ---------- État, gardé sur l’appareil ----------
const CLE = 'revision-bac.v1', SECOURS = 'revision-bac.secours'; let SEUIL_QCM = 8, SEUIL_EXO = 14; const DELAIS = [1, 3, 7];
const MAXC = 60, MAXT = 40000; // cours personnels : nombre et longueur maximale
const vide = () => ({ lec: {}, qcm: { best: 0, n: 0 }, posees: {}, stat: {}, qz: null, exo: {} }); // progrès d’un chapitre
const videCon = () => ({ s: {}, p: {}, a: {}, z: null, h: null }); // concours : séries, problèmes, annales, série ouverte, chronomètre
const neuf = () => ({ v: 1, maj: '', debut: jour(), sauv: '', vus: Object.fromEntries(CHAPITRES.filter(c => c.vu).map(c => [c.id, 1])), revu: {}, ...vide(), ch: {}, der: '', carnet: [], ctrl: [], rep: {}, cours: [], con: videCon(), plan: { jours: [1, 3, 6], duree: 45, geipi: 0, ok: 0, h: {} }, exi: 0, fi: {}, jrs: {}, but: 20, fjr: { d: '', k: [] }, ecole: videEcole(), mod: {}, bac: videBac(), dem: {} });
const estDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(dat(s));
const num = (x, a, b, def) => Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : def;
const obj = x => x && typeof x === 'object' ? x : {};
const propreExo = (x, e) => { const g = {}, vu = {}; e.q.forEach((q, i) => { q.g.forEach((_, j) => { const k = i + '-' + j; if (obj(x.g)[k]) g[k] = 1; }); if (obj(x.vu)[i]) vu[i] = 1; }); return { g, vu, note: num(x.note, 0, 20, null), best: num(x.best, 0, 20, 0), d: estDate(x.d) ? x.d : '' }; };
function propreCh(o, { LECONS, QUESTIONS, COMP, EXOS }, n) {
  LECONS.forEach((_, i) => { if (obj(o.lec)[i + 1]) n.lec[i + 1] = 1; });
  n.qcm = { best: num(obj(o.qcm).best, 0, 10, 0), n: num(obj(o.qcm).n, 0, 9999, 0) };
  QUESTIONS.forEach(q => { const k = num(obj(o.posees)[q.id], 0, 9999, 0); if (k) n.posees[q.id] = k; });
  Object.keys(COMP).forEach(k => { const s = obj(o.stat)[k]; if (Array.isArray(s)) n.stat[k] = [num(s[0], 0, 9999, 0), num(s[1], 0, 9999, 0)]; });
  EXOS.forEach(e => { const x = obj(o.exo)[e.id]; if (x) n.exo[e.id] = propreExo(x, e); });
  const z = o.qz; if (z && Array.isArray(z.ids) && z.ids.length && z.ids.every(i => QUESTIONS[i]) && Array.isArray(z.or) && z.or.length === z.ids.length && z.or.every((a, k) => Array.isArray(a) && a.slice().sort().join() === QUESTIONS[z.ids[k]].o.map((_, i) => i).join()) && Array.isArray(z.rep)) n.qz = { ids: z.ids, or: z.or, rep: z.rep.slice(0, z.ids.length).filter(r => Number.isInteger(r) && r >= 0 && r < 4), i: num(z.i, 0, z.ids.length, 0) };
}
// Relit un état inconnu (fichier importé, ancienne version) et ne garde que ce qui est attendu.
function propre(o) {
  if (!o || typeof o !== 'object' || o.v !== 1) return null;
  const n = neuf(), txt = (x, m) => typeof x === 'string' ? x.slice(0, m) : '';
  n.maj = typeof o.maj === 'string' && !isNaN(Date.parse(o.maj)) ? new Date(o.maj).toISOString() : '';
  if (estDate(o.debut)) n.debut = o.debut; if (estDate(o.sauv)) n.sauv = o.sauv;
  n.vus = {}; CHAPITRES.forEach(c => { if (obj(o.vus)[c.id]) n.vus[c.id] = 1; if (estDate(obj(o.revu)[c.id])) n.revu[c.id] = o.revu[c.id]; }); if (!o.rep) n.vus.p18 = 1; // la méthode de philo, ajoutée en 1.3
  propreCh(o, CH.m5, n); Object.keys(obj(o.ch)).forEach(k => { if (k !== 'm5' && Object.hasOwn(CH, k)) propreCh(obj(o.ch[k]), CH[k], n.ch[k] = vide()); }); if (Object.hasOwn(CH, o.der)) n.der = o.der;
  if (Array.isArray(o.carnet)) n.carnet = o.carnet.slice(0, 500).filter(f => f && FAUTES[f.m] && FAUTES[f.m][f.t]).map(f => { const c = typeof f.c === 'string' && Object.hasOwn(CH, f.c) ? f.c : 'm5', K = CH[c], s = typeof f.s === 'string' && Object.hasOwn(K.COMP, f.s) ? f.s : ''; return { m: f.m, t: f.t, c: s ? c : '', s, x: txt(f.x, 300), et: num(f.et, 0, 3, 0), due: estDate(f.due) ? f.due : jour(), n: num(f.n, 1, 999, 1), u: (Array.isArray(f.u) ? f.u : []).filter(i => K.QUESTIONS[i]) }; });
  if (Array.isArray(o.ctrl)) n.ctrl = o.ctrl.slice(0, 100).filter(c => c && PROGRAMMES[c.m] && estDate(c.d) && Array.isArray(c.ch)).map(c => ({ m: c.m, d: c.d, ch: c.ch.filter(i => chap(i) && chap(i).mat === c.m), f: Object.fromEntries(Object.entries(obj(c.f)).filter(([k, v]) => /^[a-z0-9-]{1,30}$/.test(k) && estDate(v))), court: c.court ? 1 : 0, note: num(c.note, 0, 20, null) }));
  REPERES.forEach((_, i) => { const x = obj(o.rep)[i + 1]; if (Array.isArray(x)) n.rep[i + 1] = [num(x[0], 0, 9999, 0), num(x[1], 0, 9999, 0)]; }); // [réussites de suite, réponses]
  n.exi = o.exi ? 1 : 0; propreOutils(o, n); propreEcole(o, n); propreMod(o, n); propreBac(o, n); propreDem(o, n);
  if (Array.isArray(o.cours)) n.cours = o.cours.slice(0, MAXC).filter(c => c && chap(c.c) && typeof c.x === 'string').map(c => ({ c: c.c, t: txt(c.t, 100), x: txt(c.x, MAXT), d: estDate(c.d) ? c.d : jour() }));
  const k = obj(o.con), nn = num;
  CON.SERIES.forEach(e => { const x = obj(k.s)[e.id]; if (Array.isArray(x)) n.con.s[e.id] = [nn(x[0], 0, 16, 0), nn(x[1], 0, 9999, 0)]; });
  PBS.forEach(e => { const x = obj(k.p)[e.id]; if (x && typeof x === 'object') n.con.p[e.id] = propreExo(x, e); });
  CON.ANNALES.forEach(a => { const x = obj(k.a)[a.an]; if (Array.isArray(x)) n.con.a[a.an] = [0, 1, 2].map(i => nn(x[i], 0, 100, null)); });
  const z = obj(k.z), se = CON.SERIES.find(e => e.id === z.id); if (se) { n.con.z = { id: se.id, rep: {}, fini: z.fini ? 1 : 0 }; se.ex.forEach((e, i) => e.a.forEach((_, j) => { const v = obj(z.rep)[i + '-' + j]; if ([0, 1, 2].includes(v)) n.con.z.rep[i + '-' + j] = v; })); }
  const h = obj(k.h); if (typeof h.r === 'string' && /^((concours|challenge|blanc)-[a-z0-9-]{1,40}|[a-z0-9]{1,30}-exo-ds)$/.test(h.r) && Number.isFinite(h.f)) n.con.h = { r: h.r, f: h.f };
  const p = obj(o.plan); n.plan = { jours: Array.isArray(p.jours) ? [0, 1, 2, 3, 4, 5, 6].filter(j => p.jours.includes(j)) : n.plan.jours, duree: [10, 25, 45, 60].includes(p.duree) ? p.duree : 45, geipi: p.geipi ? 1 : 0, ok: p.ok ? 1 : 0, h: Object.fromEntries(Object.entries(obj(p.h)).filter(([k, v]) => /^[0-6]$/.test(k) && /^([01]\d|2[0-3]):[0-5]\d$/.test(v))) };
  return n;
}
// Types de faute par matière (liste du plan)
const FAUTES = {
  m: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, v[0]])),
  p: { phr: 'Première phrase', cit: 'Citation', par: 'Paraphrase', exe: 'Exemple', lie: 'Lien au texte', lon: 'Longueur', aut: 'Repère ou auteur confondu', pbm: 'Problème ou plan', def: 'Définition' },
  s: { uni: 'Unité', sch: 'Schéma ou lecture de document', loi: 'Loi mal choisie', cal: 'Calcul', jus: 'Justification absente', cou: 'Cours non su' }
};
FAUTES.x = FAUTES.m; FAUTES.h = FAUTES.s;
let garde = true, S = neuf();
const seuils = () => { SEUIL_QCM = S.exi ? 9 : 8; SEUIL_EXO = S.exi ? 16 : 14; };
try { // des progrès illisibles ne sont jamais écrasés : on en garde une copie
  const brut = localStorage.getItem(CLE); let o = null; try { o = propre(JSON.parse(brut)); } catch (e) { }
  if (o) S = o; else if (brut) localStorage.setItem(SECOURS, brut);
} catch (e) { garde = false; }
seuils();
function sauver() { S.maj = new Date().toISOString(); try { localStorage.setItem(CLE, JSON.stringify(S)); garde = true; } catch (e) { garde = false; } }
// Un autre onglet a modifié les progrès : on relit
addEventListener('storage', e => { if (e.key === CLE && e.newValue) { try { const o = propre(JSON.parse(e.newValue)); if (o) { S = o; seuils(); dessine(); } } catch (x) { } } });

// ---------- Réglages, propres à chaque appareil ----------
const CLER = 'revision-bac.reglages', G = { theme: 'auto', lum: 100, taille: 100, con: 0, anim: 1, son: 1, vol: 40, vib: 0, eveil: 0, vit: 1 };
try { const r = JSON.parse(localStorage.getItem(CLER)) || {}; if (['auto', 'clair', 'sombre'].includes(r.theme)) G.theme = r.theme; if ([90, 100, 115, 130].includes(r.taille)) G.taille = r.taille; G.lum = num(r.lum, 40, 100, 100); G.vol = num(r.vol, 5, 100, 40); if ([.8, 1, 1.2, 1.5].includes(r.vit)) G.vit = r.vit; ['con', 'anim', 'son', 'vib', 'eveil'].forEach(k => { if (r[k] === 0 || r[k] === 1) G[k] = r[k]; }); } catch (e) { }
const nuitSys = matchMedia('(prefers-color-scheme: dark)');
function applique() {
  const h = document.documentElement; h.dataset.t = G.theme === 'auto' ? (nuitSys.matches ? 'sombre' : 'clair') : G.theme; h.dataset.con = G.con ? 'oui' : 'non'; h.dataset.anim = G.anim ? 'oui' : 'non';
  $('voile').style.opacity = (100 - G.lum) / 100; h.style.setProperty('--zoom', G.taille / 100);
  document.querySelectorAll('meta[name=theme-color]').forEach(m => { m.content = h.dataset.t === 'sombre' ? '#08131A' : '#10242E'; }); // le thème choisi dans l’appli l’emporte sur celui du téléphone
  longues();
}
function regle(k, v) { G[k] = v; try { localStorage.setItem(CLER, JSON.stringify(G)); } catch (e) { } applique(); if (k === 'eveil') eveille(); }
let audio = null, verrou = null;
function sonne(t) { // sons fabriqués par l’appli, aucun fichier à charger
  if (G.vib && navigator.vibrate) navigator.vibrate(t === 'faux' ? [40, 60, 40] : 30);
  if (!G.son) return;
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); const d = audio.currentTime + .02; ({ juste: [660, 880], faux: [300, 240], fin: [523, 659, 784] }[t]).forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), q = d + i * .13; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(G.vol / 100 * .5, q + .015); g.gain.exponentialRampToValueAtTime(.0001, q + .28); o.connect(g).connect(audio.destination); o.start(q); o.stop(q + .3); }); } catch (e) { }
}
async function eveille() { try { if (G.eveil && /-exo-|concours-|grand-oral-|calcul/.test(location.hash) && !document.hidden) { if (!verrou || verrou.released) verrou = await navigator.wakeLock.request('screen'); } else if (verrou) { await verrou.release(); verrou = null; } } catch (e) { } }
nuitSys.addEventListener('change', applique); document.addEventListener('visibilitychange', eveille);

// ---------- Mise à jour ----------
const VER = VERSIONS[0][0], WEB = location.protocol.startsWith('http') && !!document.querySelector('link[rel=manifest]');
const plusRecent = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
const MAJ = { etat: '', v: '', n: [] };
async function cherche(discret) {
  if (!WEB) { MAJ.etat = 'local'; return; }
  try { const r = await fetch('version.json', { cache: 'no-store' }); if (!r.ok) throw 0; const o = await r.json(); if (typeof o.v !== 'string' || !/^\d+(\.\d+){0,2}$/.test(o.v)) throw 0; if (plusRecent(o.v, VER)) { MAJ.etat = 'dispo'; MAJ.v = o.v; MAJ.n = (Array.isArray(o.n) ? o.n : []).filter(x => typeof x === 'string').slice(0, 8); } else MAJ.etat = 'ajour'; }
  catch (e) { if (!discret) MAJ.etat = 'reseau'; }
}

// Tout est-il rangé sur l’appareil pour marcher sans connexion ?
let HORS = 0; const verifHors = async () => { try { HORS = WEB && window.caches && await caches.match('./') ? 1 : 0; } catch (e) { HORS = 0; } };

// ---------- Règles ----------
// Progrès d’un chapitre : les suites sont à la racine (première version), les autres dans S.ch
const etat = (K, o = S) => K.id === 'm5' ? o : o.ch[K.id] || (o === S ? S.ch[K.id] = vide() : vide());
const lecturesFaites = K => K.LECONS.filter((_, i) => etat(K).lec[i + 1]).length;
// Le DS type a remplacé le type bac : une bonne note obtenue avant compte toujours
const bestExo = (K, id) => { const f = i => { const x = etat(K).exo[i]; return x ? x.best || 0 : 0; }, v = (exo(K, id) || {}).vieux; return v ? Math.max(f(id), f(v)) : f(id); };
const visibles = K => K.EXOS.filter(e => !e.cache), titreEx = q => q.ex ? `<div class="pile" style="gap:8px;border-top:2px solid var(--bleu);padding-top:12px"><h3>${q.ex}</h3>${q.it ? blocTexte(q.it) : ''}</div>` : '';
const exoBac = K => K.EXOS.find(e => e.bac);
const estValide = id => !!CH[id] && etat(CH[id]).qcm.best >= SEUIL_QCM && bestExo(CH[id], exoBac(CH[id]).id) >= SEUIL_EXO;
const etatChap = c => estValide(c.id) ? 'ok' : S.vus[c.id] ? 'vu' : '';
const commence = K => { const e = etat(K); return !!(Object.keys(e.lec).length || e.qcm.n || e.qz || Object.keys(e.exo).length); };
const exo = (K, id) => K.EXOS.find(e => e.id === id);
const pasNote = (K, e) => !etat(K).exo[e.id] || etat(K).exo[e.id].note == null;
function etapeChap(K) { // prochaine étape dans un chapitre
  const E = etat(K), N = PROGRAMMES[K.mat].nom, l = K.LECONS.findIndex((_, i) => !E.lec[i + 1]), b = exoBac(K), r = K.slug;
  if (l >= 0) return { r: r + '-cours-' + (l + 1), t: l ? 'Continue ' + K.court + ' : ' + K.LECONS[l].t[0].toLowerCase() + K.LECONS[l].t.slice(1) : K.debut || 'Commence ' + K.court, d: N + ', leçon ' + (l + 1) + ' sur ' + K.LECONS.length + '. Environ ' + K.LECONS[l].min + ' minutes.' };
  if (E.qz && E.qz.i < E.qz.ids.length) return { r: r + '-qcm', t: 'Termine ton QCM ' + K.sur, d: 'Tu en es à la question ' + (E.qz.i + 1) + ' sur ' + E.qz.ids.length + '.' };
  if (E.qcm.best < SEUIL_QCM) return { r: r + '-qcm', t: E.qcm.n ? 'Retente le QCM ' + K.sur : 'Cours terminé, passe au QCM', d: '10 questions corrigées ' + K.sur + '. Vise ' + SEUIL_QCM + ' bonnes réponses.' };
  for (const e of visibles(K)) if (e.niv === 'Les bases' && pasNote(K, e)) return { r: r + '-exo-' + e.id, t: 'Rédige : ' + e.t[0].toLowerCase() + e.t.slice(1), d: 'Exercice de base, environ ' + e.min + ' minutes.' };
  // DS déjà noté mais pas encore réussi : d’abord de quoi s’entraîner, puis le DS à nouveau
  if (!pasNote(K, b) && bestExo(K, b.id) < SEUIL_EXO) { const e = visibles(K).find(e => (e.id === 'auto' || e.id === 'entr') && pasNote(K, e)); if (e) return { r: r + '-exo-' + e.id, t: 'Entraîne-toi avant de refaire le DS : ' + e.t[0].toLowerCase() + e.t.slice(1), d: e.niv + ', environ ' + e.min + ' minutes.' }; }
  if (bestExo(K, b.id) < SEUIL_EXO) return { r: r + '-exo-' + b.id, t: 'Tu es prêt pour le DS type ' + K.sur, d: N + ', environ ' + b.min + ' minutes. Il valide le chapitre à partir de ' + SEUIL_EXO + '/20.' };
  for (const e of visibles(K)) if (!e.bac && e.id !== 'blanc' && e.niv !== 'Les bases' && pasNote(K, e)) return { r: r + '-exo-' + e.id, t: 'Chapitre validé. Va plus loin : ' + e.t, d: e.niv + ', environ ' + e.min + ' minutes.' };
  return { r: r + '-bilan', t: 'Chapitre validé : ' + K.court, d: 'Regarde ton bilan et ce que tu peux encore approfondir.', fini: 1 };
}
// Chapitre à proposer : le dernier travaillé, puis un chapitre commencé, puis le premier chapitre vu en classe
function chapSuivant() {
  const l = PRETS.filter(K => S.vus[K.id] && !estValide(K.id));
  return l.find(K => K.id === S.der) || l.find(commence) || l[0] || PRETS.find(K => S.vus[K.id] && !etapeChap(K).fini) || PRETS.find(K => S.vus[K.id]) || PRETS[0];
}
const etapeSuivante = () => etapeChap(chapSuivant());
// Carnet : une faute revient à J+1, puis 3 et 7 jours plus tard ; trois réussites de suite la corrigent.
function ajouteFaute(m, t, s, x, c = '') {
  const f = S.carnet.find(f => f.et < 3 && f.m === m && f.t === t && f.s === s && (f.c || '') === c && (s || f.x === x));
  if (f) { f.n++; f.et = 0; f.due = plus(jour(), 1); f.x = x || f.x; return f; }
  const g = { m, t, c, s, x, et: 0, due: plus(jour(), DELAIS[0]), n: 1, u: [] }; S.carnet.push(g); return g;
}
const dues = () => S.carnet.filter(f => f.et < 3 && f.due <= jour());
function repondFaute(f, ok) {
  f.et = ok ? f.et + 1 : 0; if (!ok) f.n++;
  f.due = plus(jour(), DELAIS[Math.min(f.et, 2)]);
}
function questionPour(f) { // une question du même type, différente des précédentes
  if (!f.s) return null; const K = CH[f.c], c = K.QUESTIONS.filter(q => q.s === f.s); if (!c.length) return null;
  const rang = q => f.u.lastIndexOf(q.id), P = etat(K).posees; return c.slice().sort((a, b) => rang(a) - rang(b) || (P[a.id] || 0) - (P[b.id] || 0))[0];
}
const compDe = f => f.s ? CH[f.c].COMP[f.s] : null;
function compte(K, q, ok) { const E = etat(K); E.posees[q.id] = (E.posees[q.id] || 0) + 1; const s = E.stat[q.s] = E.stat[q.s] || [0, 0]; s[1]++; if (ok) s[0]++; }
// Contrôle : tâches, réparties chaque jour sur ce qui reste jusqu’à la veille
function taches(c) {
  const t = [], seul = c.ch.length === 1 && CH[c.ch[0]] && exo(CH[c.ch[0]], 'blanc') ? CH[c.ch[0]] : null, m5 = c.ch.includes('m5');
  c.ch.forEach(id => {
    const n = chap(id).nom, K = CH[id];
    if (K) {
      const p = id === 'm5' ? 's' : id, r = K.slug, L = K.LECONS, k = K.coupe || Math.ceil(L.length / 2), som = (a, b) => L.slice(a, b).reduce((s, l) => s + l.min, 0), b = exoBac(K), e = K.EXOS.filter(e => e.niv === 'Les bases').pop();
      if (c.court) t.push([p + '-ess', n + ' : l’essentiel du cours', 15, r + '-cours-' + (K.ess || 1)], [p + '-bac', n + ' : le DS type, corrigé', b.min, r + '-exo-' + b.id]);
      else { t.push([p + '-c1', n + ' : leçons 1 à ' + k, som(0, k), r + '-cours-1'], [p + '-c2', n + ' : ' + (k + 1 < L.length ? 'leçons ' + (k + 1) + ' à ' + L.length : 'leçon ' + L.length), som(k), r + '-cours-' + (k + 1)], [p + '-qcm', n + ' : QCM', 15, r + '-qcm']); if (e) t.push([p + '-exo', n + ' : ' + e.t[0].toLowerCase() + e.t.slice(1), e.min, r + '-exo-' + e.id]); t.push([p + '-bac', n + ' : DS type', b.min, r + '-exo-' + b.id]); }
    }
    else if (c.court) t.push([id + '-ess', n + ' : relis les définitions et les méthodes de ton cours', 20, '']);
    else t.push([id + '-c', n + ' : relis ton cours et refais une fiche', 25, ''], [id + '-e', n + ' : refais deux exercices déjà corrigés', 30, '']);
  });
  t.push(['carnet', 'Tes fautes du carnet', 10, 'carnet']);
  if (!c.court) t.push(seul || m5 ? ['blanc', 'Contrôle blanc ' + (seul || CH.m5).sur, 60, (seul || CH.m5).slug + '-exo-blanc'] : ['blanc', 'Refais un ancien devoir en temps limité', 55, '']);
  return t.map(([id, nom, min, r]) => ({ id, nom, min, r, fait: c.f[id] || '' }));
}
function repartit(c) {
  const t = taches(c), reste = t.filter(x => !x.fait), auj = jour(), faitAuj = t.some(x => x.fait === auj);
  let deb = auj; if (faitAuj && ecart(auj, c.d) > 1) deb = plus(auj, 1);
  const D = Math.max(1, ecart(deb, c.d)), N = reste.length;
  reste.forEach((x, i) => { x.d = plus(deb, D >= N ? Math.round(N > 1 ? i * (D - 1) / (N - 1) : 0) : Math.floor(i * D / N)); });
  return t;
}
const ctrlAVenir = () => S.ctrl.filter(c => c.d > jour()).sort((a, b) => a.d < b.d ? -1 : 1);
// Planning : chapitres cochés à revoir, semaine par semaine ; deux dernières semaines pour les bacs blancs
const MIN_CHAP = 90, FIN_PLAN = plus(EPREUVES.philo.d, -14);
function planning() {
  const p = S.plan, parSem = p.jours.length * p.duree, auj = jour(), lundi = plus(auj, -((dat(auj).getDay() + 6) % 7));
  const reste = p.jours.filter(j => j === 0 || j >= (dat(auj).getDay() || 7)).length; // jours encore possibles cette semaine
  const aFaire = CHAPITRES.filter(c => c.mat !== 'x' && S.vus[c.id] && !estValide(c.id) && !S.revu[c.id]);
  const venir = CHAPITRES.filter(c => c.mat !== 'x' && !S.vus[c.id]);
  const files = {}; aFaire.forEach(c => (files[c.mat] = files[c.mat] || []).push(c));
  const alterne = l => { const f = {}, r = []; l.forEach(c => (f[c.mat] = f[c.mat] || []).push(c)); while (Object.values(f).some(x => x.length)) ['m', 'p', 's', 'h'].forEach(k => f[k] && f[k].length && r.push(f[k].shift())); return r; };
  const place = ordre => { let i = 0, credit = 0; const sem = []; for (let w = 0; w < 60; w++) { const d = plus(lundi, 7 * w); if (d >= FIN_PLAN) break; credit += w ? parSem : reste * p.duree; const l = []; while (i < ordre.length && credit >= MIN_CHAP) { credit -= MIN_CHAP; l.push(ordre[i++]); } if (i >= ordre.length) credit = 0; sem.push({ d, f: plus(d, 6), l }); } return { sem, trop: ordre.slice(i) }; };
  let ordre = alterne(aFaire), r = place(ordre), tard = [];
  // Le concours a lieu avant la fin du planning : ses notions passent devant si besoin
  const enRetard = () => { const ok = new Set(r.sem.filter(s => s.f < EPREUVES.geipi.d).flatMap(s => s.l)); return ordre.filter(c => c.geipi && !ok.has(c)); };
  if (p.geipi && auj < EPREUVES.geipi.d) { if (enRetard().length) { ordre = [...alterne(aFaire.filter(c => c.geipi)), ...alterne(aFaire.filter(c => !c.geipi))]; r = place(ordre); } tard = enRetard(); }
  const der = r.sem.filter(s => s.l.length).pop(), nSem = Math.max(1, r.sem.length);
  return { ...r, ordre, aFaire, venir, tard, parSem, fin: der && der.f, besoin: Math.ceil((aFaire.length + venir.length) * MIN_CHAP / nSem) };
}
// Emploi du temps : heure de début par jour (18 h en semaine, 10 h le week-end, sauf choix de l’élève)
const heureJ = j => S.plan.h[j] || (j === 0 || j === 6 ? '10:00' : '18:00'), minutes = h => +h.slice(0, 2) * 60 + +h.slice(3);
const hm = m => Math.floor(m / 60) % 24 + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
// Séances du planning, jour par jour : les chapitres se suivent, 90 minutes chacun, coupés selon la durée choisie
function seancesPlan() {
  const p = S.plan, P = planning(), o = P.ordre.slice(), max = o.length - P.trop.length, J = {}; if (!p.jours.length) return J; let i = 0, pris = 0;
  for (let d = jour(); d < FIN_PLAN && i < o.length; d = plus(d, 1)) if (p.jours.includes(dat(d).getDay())) { let libre = p.duree; J[d] = [];
    const du = new Set(S.ecole.c.length ? coursDu(d).map(c => c.m).filter(Boolean) : []); // un chapitre qui commence : si possible dans une matière du jour
    while (libre && i < o.length) { if (!pris && du.size && !du.has(o[i].mat)) { const g = o.findIndex((c, k) => k > i && k < i + 4 && k < max && du.has(c.mat) && !(p.geipi && o[i].geipi && !c.geipi)); if (g > 0) o.splice(i, 0, o.splice(g, 1)[0]); }
 const n = Math.min(libre, MIN_CHAP - pris), c = o[i]; J[d].push({ id: c.id, m: c.mat, t: c.nom, n, r: CH[c.id] ? CH[c.id].slug : 'planning', k: pris || n < MIN_CHAP ? (pris ? 'suite' : 'début') : '' }); libre -= n; pris += n; if (pris === MIN_CHAP) { pris = 0; i++; } } }
  return J;
}
// « Suites : leçons 1 à 4 » devient « Leçons 1 à 4, Suites » : le plus utile reste visible dans une petite case
const court = t => { const i = t.lastIndexOf(' : '); return i < 0 ? t : t[i + 3].toUpperCase() + t.slice(i + 4) + ', ' + t.slice(0, i); };
function edt() {
  const auj = jour(), lundi = plus(auj, -((dat(auj).getDay() + 6) % 7)), max = Math.ceil((ecart(lundi, EPREUVES.spe.d) + 1) / 7), w = U.sem || 0, d0 = plus(lundi, 7 * w), J = seancesPlan(), F = {};
  const drap = (d, t) => (F[d] = F[d] || []).push(t);
  S.ctrl.forEach(c => { drap(c.d, 'Contrôle : ' + PROGRAMMES[c.m].nom.toLowerCase()); });
  const dj = []; ctrlAVenir().forEach(c => repartit(c).forEach(t => dj.push({ d: t.fait || t.d, m: c.m, t: t.nom, n: t.min, r: t.r || 'controle', k: t.fait ? 'fait ✓' : 'contrôle', f: t.fait })));
  if (S.plan.geipi) drap(EPREUVES.geipi.d, 'Concours Geipi, après-midi'); drap(EPREUVES.philo.d, 'Bac de philo, 8 h'); drap(EPREUVES.spe.d, 'Bac : maths ou SI, 8 h'); drap(plus(EPREUVES.spe.d, 1), 'Bac : maths ou SI, 8 h'); echs().forEach(e => { if (e.c && e.d && (!e.p || e.mien)) drap(e.d, e.c); });
  const sco = S.ecole.c.length && !U.sco, jours = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = plus(d0, i), j = dat(d).getDay(), c = sco ? coursDu(d) : [], l = placeJour(d, [...dj.filter(x => x.d === d), ...(J[d] || [])]); return { d, j, l, c, auj: d === auj, nom: SEM[j].slice(0, 3) + '. ' + dat(d).getDate(), f: F[d] || [], ici: S.plan.jours.includes(j) || l.length || F[d] || c.length }; }).filter(x => x.ici && (x.d >= auj || x.l.length)), tous = jours.flatMap(x => x.l), tard = jours.filter(x => x.l.some(e => e.tard));
  const vide = d0 >= FIN_PLAN ? 'Semaine réservée aux <a href="#blancs">bacs blancs</a> et aux fautes du <a href="#carnet">carnet</a>.' : 'Aucune séance cette semaine.';
  return `<section class="carte edt"><h2>Mon emploi du temps</h2><div class="sem">${bt('sem', '‹', -1, 'b2').replace('data-a', (w ? '' : 'disabled ') + 'aria-label="Semaine précédente" data-a')}<p role="status"><b><span>Du ${jm(d0)}</span> <span>au ${jm(plus(d0, 6))}</span></b>${w ? '' : '<br><span class="gris">cette semaine</span>'}</p>${bt('sem', '›', 1, 'b2').replace('data-a', (w < max - 1 ? '' : 'disabled ') + 'aria-label="Semaine suivante" data-a')}</div>
${jours.length ? tableau(jours, 'Emploi du temps de la semaine') : ''}${tous.length ? `<p class="leg">${Object.entries(PROGRAMMES).filter(([m]) => tous.some(x => x.m === m)).map(([m, p]) => `<span><i class="m${m}"></i>${p.nom}</span>`).join('')}${jours.some(x => x.c.length) ? '<span><i class="lyc"></i>lycée et activités</span>' : ''}</p>` : `<p>${vide}</p>`}${tard.length ? `<p class="piege"><b>Journée chargée.</b> Tout ne tient pas avant ${hm(minutes(S.ecole.lim))} : ${listeJ(tard.map(x => x.j))}. Fais le plus important, le reste se replacera.</p>` : ''}<div class="rang">${S.ecole.c.length ? puce('sco', '', 'Afficher mes cours', !U.sco) : ''}<a class="bt b2" href="#lycee">${S.ecole.c.length ? 'Modifier mes cours' : 'Ajouter mes cours du lycée'}</a></div></section>`;
}
// Accueil : trois actions au plus. Ce qui est à faire aujourd’hui passe avant, puis une révision ciblée, puis la prochaine échéance
function troisActions() {
  const l = aujourdhui(), f = duesF().length, p = fragiles()[0], e = prochE(), plus1 = [];
  if (f) plus1.push({ t: pl(f, 'fiche') + ' à revoir', d: 'Environ ' + Math.max(1, Math.round(Math.min(f, 20) / 4)) + ' min', r: 'fiches' }); else if (neuvesF().length) plus1.push({ t: 'Apprendre ' + pl(neuvesF().length, 'nouvelle fiche', 'nouvelles fiches'), d: 'Environ ' + Math.max(1, Math.round(neuvesF().length / 3)) + ' min', r: 'fiches' });
  if (p) plus1.push({ t: 'Renforcer : ' + p.K.COMP[p.s][0], d: p.K.nom + ', 15 min', r: 'faibles' }); else plus1.push({ t: 'Calcul sans calculatrice', d: 'Une série de 5 minutes', r: 'calcul' });
  const acts = [...l, ...plus1].slice(0, e ? 2 : 3); if (e) acts.push({ t: e.t, d: 'Échéance, ' + (e.d <= jour() ? 'en ce moment' : quand(e.d)), r: 'echeances' });
  return { acts, reste: Math.max(0, l.length - (e ? 2 : 3)) };
}
function aujourdhui() { // ordre : contrôle proche, puis fautes, puis planning
  const l = [];
  ctrlAVenir().filter(c => ecart(jour(), c.d) === 1).forEach(c => c.ch.filter(i => CH[i]).slice(0, 3).forEach(i => l.push({ t: 'Fiche de la veille : ' + chap(i).nom, d: 'Ton contrôle est demain. Une page à relire', r: CH[i].slug + '-veille' })));
  ctrlAVenir().forEach(c => repartit(c).filter(t => !t.fait && t.d === jour()).forEach(t => l.push({ t: t.nom, d: 'Contrôle de ' + PROGRAMMES[c.m].nom.toLowerCase() + ', ' + quand(c.d) + '. ' + t.min + ' min', r: 'controle' })));
  const n = dues().length; if (n) l.push({ t: pl(n, 'faute') + ' à reprendre', d: 'Carnet d’erreurs, environ ' + 2 * n + ' min', r: 'carnet-revoir' });
  const dd = duesD(); if (dd.length) l.push({ t: pl(dd.length, 'démonstration') + ' à refaire', d: 'Maths expertes, environ ' + 12 * dd.length + ' min', r: 'demos-test' });
  if (S.plan.ok) { const c = ctrlAVenir().flatMap(c => repartit(c).filter(t => !t.fait && t.d === jour()).map(t => ({ n: t.min }))), s = placeJour(jour(), [...c, ...(seancesPlan()[jour()] || [])]).find(x => x.t); if (s) l.push({ t: s.t, d: 'Planning, ' + S.plan.duree + ' min à partir de ' + hm(s.a), r: s.r }); }
  return l;
}

// ---------- Morceaux d’écran ----------
const ICO = { accueil: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', reviser: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14', cours: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', carnet: 'M5 3h14v18H5zM9 3v18M12 8l4 4M16 8l-4 4', progres: 'M5 20v-6M12 20V9M19 20V4' };
const NAV = [['accueil', 'Accueil'], ['reviser', 'Réviser'], ['cours', 'Cours'], ['carnet', 'Carnet'], ['progres', 'Progrès']];
const nav = act => '<nav aria-label="Menu principal"><b>Révision Bac</b>' + NAV.map(([r, n]) => `<a href="#${r}"${r === act ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[r]}"/></svg>${n}</a>`).join('') + `<a class="pc" href="#recherche">${LOUPE}Rechercher</a><a class="pc" href="#parametres"${act === 'parametres' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4"/></svg>Paramètres</a></nav>`;
const ENGR = 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4';
const roue = `<div class="sr"><b>Révision Bac</b><span class="rang" style="gap:18px"><a class="roue" href="#recherche">${LOUPE}Rechercher</a><a class="roue" href="#parametres" aria-label="Paramètres"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ENGR}" stroke-linecap="round"/></svg></a></span></div>`;
const tete = (t, d, ret) => `<header class="tete"><div>${ret ? `<a class="retour" href="#${ret}" aria-label="Retour"><svg viewBox="0 0 24 24" width="24" height="24" style="width:24px" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>` : ''}<div><h1 tabindex="-1">${t}</h1>${d ? `<p>${d}</p>` : ''}</div>${t === 'Rechercher' ? '' : `<a class="loupe" href="#recherche" aria-label="Rechercher">${LOUPE}</a>`}</div></header>`;
const lien = (r, t, d) => `<a class="lien" href="#${r}"><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></a>`;
const bt = (a, t, v = '', cl = '') => `<button type="button" class="bt ${cl}" data-a="${a}" data-v="${v}">${t}</button>`;
const puce = (a, v, t, on, lab) => `<button type="button" class="puce" data-a="${a}" data-v="${v}" aria-pressed="${!!on}"${lab ? ` aria-label="${lab}"` : ''}>${t}</button>`;
const videos = id => VIDEOS[id] ? `<section class="carte liste"><h2>Vidéos pour compléter</h2>${VIDEOS[id].map(v => `<a class="lien" href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener"><span><b>${v[1]}</b><small>${v[2]}, ${Math.max(1, Math.round(+v[3].split(":")[0] + v[3].split(":")[1] / 60))} min</small></span></a>`).join('')}<p class="petit gris" style="padding-top:8px">Gratuites, sur YouTube, avec une connexion. Liens vérifiés le 30 décembre 2026. Si une notation diffère, garde celle de ton professeur.</p></section>` : '';
const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const sources = (l, suf) => `<p class="petit gris">Sources : ${l.map(k => SRC[k][1] ? ext(SRC[k][1], SRC[k][0]) : SRC[k][0]).join(' ; ')}. ${suf || ''}</p>`;
const etapes = (K, i) => { const E = etat(K), f = [lecturesFaites(K) === K.LECONS.length, E.qcm.best >= SEUIL_QCM, bestExo(K, exoBac(K).id) >= SEUIL_EXO, estValide(K.id)]; return '<ol class="etapes" aria-label="Étapes du chapitre">' + [['', 'Cours'], ['-qcm', 'QCM'], ['-exos', 'Exercices'], ['-bilan', 'Bilan']].map(([r, n], k) => `<li class="${f[k] || k === i ? 'f' : ''}"${k === i ? ' aria-current="step"' : ''}><a href="#${K.slug}${r}">${n}${f[k] ? ' ✓' : ''}</a></li>`).join('') + '</ol>'; };
const copie = (l, t) => `<div class="copie">${t ? `<h3>${t}</h3>` : ''}${l.map(x => `<p>${T(x)}</p>`).join('').replace(/<p>([^]*?)<pre>/g, '<div>$1<pre>').replace(/<\/pre><\/p>/g, '</pre></div>')}</div>`;
const blocTexte = s => { const h = T(s); return h.includes('<pre>') ? `<div>${h}</div>` : `<p>${h}</p>`; };
// Affiche un choix de réponses ; ordre = permutation, rep = rang affiché choisi (ou null)
function choix(q, ordre, rep, action) {
  const d = rep != null;
  return '<div class="choix">' + ordre.map((o, k) => { const j = d && o === 0, n = d && k === rep && o !== 0; return `<button type="button" data-a="${action}" data-v="${k}" class="${j ? 'j' : n ? 'n' : ''}"${d ? ' disabled' : ''}><span>${T(q.o[o])}</span>${j ? '<small class="vert">Juste</small>' : n ? '<small class="orange">Ta réponse</small>' : ''}</button>`; }).join('') + '</div>';
}

// ---------- Activités ----------
const act = { dom: [false, false], eps: 1, q: .8, sn: 0, hn: 0 };
const ACT = {
  dominos() {
    const [i, h] = act.dom, n = i ? (h ? 9 : 1) : 0; let g = '';
    for (let k = 0; k < 9; k++) g += `<rect class="domino" x="${14 + k * 33}" y="24" width="9" height="56" fill="${k < n ? 'var(--bleu)' : 'var(--carte)'}" stroke="var(--encre)" stroke-width="1.5" style="transform-origin:${23 + k * 33}px 80px;transform:rotate(${k < n ? (n === 1 ? 24 : 58) : 0}deg)"/><text x="${18 + k * 33}" y="100" text-anchor="middle">${k}</text>`;
    const m = !i && !h ? 'Touche les deux conditions pour voir ce que chacune apporte.' : i && !h ? 'Le premier domino tombe, mais rien ne le relie aux autres.' : !i ? 'Chaque domino pourrait faire tomber le suivant, mais personne ne pousse le premier.' : 'Le premier tombe et chacun entraîne le suivant : tous tombent. C’est la récurrence.';
    return `<h3>Fais tomber tous les dominos</h3><div class="rang">${puce('dom', 0, 'Initialisation', i)}${puce('dom', 1, 'Hérédité', h)}</div><svg viewBox="0 0 330 108" role="img" aria-label="${n} dominos tombés sur 9"><path d="M4 80h322" stroke="var(--encre)" stroke-width="2"/>${g}</svg><p aria-live="polite">${m}</p>`;
  },
  bande() {
    const f = n => 2 + 3 * Math.pow(-.8, n), e = act.eps, y = v => 100 - (v - 2) * 28, x = n => 26 + n * 9.6; let N = 0; for (let n = 0; n < 200; n++) if (Math.abs(f(n) - 2) >= e) N = n + 1;
    let g = ''; for (let n = 0; n <= 30; n++) g += `<circle cx="${x(n)}" cy="${y(f(n)).toFixed(1)}" r="3.4" fill="${n >= N ? 'var(--bleu)' : 'var(--orange)'}"/>`;
    return `<h3>Choisis l’intervalle, la suite finit par y rester</h3><p>${T(R`Ici $u_n=2+3\times(-0{,}8)^n$, qui converge vers $2$.`)}</p><svg viewBox="0 0 330 200" role="img" aria-label="Termes de la suite et bande autour de 2"><rect x="20" y="${y(2 + e)}" width="304" height="${y(2 - e) - y(2 + e)}" fill="var(--pale)"/><path d="M20 ${y(2)}h304" stroke="var(--bleu)" stroke-dasharray="5 4"/><path d="M20 8v184M20 192h304" stroke="var(--encre)" fill="none"/>${N <= 30 ? `<path d="M${x(N) - 4.8} 8v184" stroke="var(--encre)" stroke-dasharray="2 3"/><text x="${Math.min(x(N) + 2, 268)}" y="18">rang ${N}</text>` : ''}<text x="15" y="${y(2) + 4}" text-anchor="end">2</text>${g}</svg><label>Demi-largeur de l’intervalle : <b>${nb(e, 2)}</b><input type="range" data-i="eps" min="0.05" max="2" step="0.05" value="${e}"></label><p>${T(R`L’intervalle $]${nb(2 - e, 2).replace(',', '{,}')}\,;${nb(2 + e, 2).replace(',', '{,}')}[$ contient tous les termes à partir du rang **${N}**.`.replace(/\*\*(\d+)\*\*/, '**$1**'))} Plus il est étroit, plus il faut attendre, mais ce rang existe toujours.</p>`;
  },
  geo() {
    const q = act.q, y = v => 100 - Math.max(-3.3, Math.min(3.3, v)) * 28; let g = '', p = '';
    for (let n = 0; n <= 14; n++) { const v = Math.pow(q, n), X = 26 + n * 20.5; if (Math.abs(v) <= 3.3) g += `<circle cx="${X}" cy="${y(v).toFixed(1)}" r="4" fill="var(--bleu)"/>`; else g += `<path d="M${X} ${v > 0 ? 6 : 194}l-4 ${v > 0 ? 8 : -8}h8z" fill="var(--orange)"/>`; p += (n ? 'L' : 'M') + X + ' ' + y(v).toFixed(1); }
    const m = q > 1 ? R`$q>1$ : la suite tend vers $+\infty$.` : q === 1 ? R`$q=1$ : la suite est constante, sa limite est $1$.` : q > -1 ? (q < 0 ? R`$-1<q<1$ : la suite converge vers $0$, en changeant de signe.` : R`$-1<q<1$ : la suite converge vers $0$.`) : R`$q\leqslant-1$ : la suite n’a pas de limite.`;
    return `<h3>Fais varier la raison q</h3><svg viewBox="0 0 330 200" role="img" aria-label="Termes de la suite des puissances de ${nb(q)}"><path d="M20 6v188M20 100h304" stroke="var(--encre)" fill="none"/><text x="15" y="104" text-anchor="end">0</text><text x="15" y="76" text-anchor="end">1</text><path d="${p}" fill="none" stroke="var(--clair)"/>${g}</svg><label>q = <b>${nb(q)}</b><input type="range" data-i="q" min="-1.5" max="1.5" step="0.1" value="${q}"></label><p>${T(m)}</p><p class="petit gris">Triangle orange : le terme sort du graphique.</p>`;
  },
  seuil() {
    let u = 1, l = ''; for (let n = 0; n <= act.sn; n++) { if (n) u = .5 * u + 2; l += `<tr><td>${n}</td><td>${nb(u, 5)}</td><td>${u <= 3.99 ? 'oui, on continue' : '<b>non, on s’arrête</b>'}</td></tr>`; }
    return `<h3>Exécute le programme pas à pas</h3><pre>n = 0\nu = 1\nwhile u &lt;= 3.99:\n    u = 0.5*u + 2\n    n = n + 1\nprint(n)</pre><table style="border-collapse:collapse;width:100%;text-align:left"><thead><tr><th>n</th><th>u</th><th>u ⩽ 3,99 ?</th></tr></thead><tbody>${l}</tbody></table><div class="rang">${u <= 3.99 ? bt('pas', 'Passage suivant dans la boucle') : `<p><b>Le programme affiche ${act.sn}.</b> C’est le plus petit entier n tel que uₙ dépasse 3,99.</p>` + bt('pas0', 'Recommencer', '', 'b2')}</div>`;
  },
  heron() {
    let u = 2; for (let i = 0; i < act.hn; i++) u = (u + 2 / u) / 2; const k = 66, r = Math.SQRT2 * k, w = u * k, h = 2 / u * k;
    return `<h3>Le rectangle devient un carré</h3><svg viewBox="0 0 318 104" role="img" aria-label="Rectangle d’aire 2 qui se rapproche d’un carré"><rect x="${159 - w / 2}" y="${99 - h}" width="${w}" height="${h}" fill="var(--pale)" stroke="var(--bleu)" stroke-width="3"/><rect x="${159 - r / 2}" y="${99 - r}" width="${r}" height="${r}" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="5 4"/></svg><p>${T('$u_{' + act.hn + '}\\approx ' + nb(u, 8).replace(',', '{,}') + '$')}. En orange, le carré de côté √2 ≈ 1,41421356.</p><div>${act.hn < 4 ? bt('her', 'Étape suivante') : bt('her0', 'Recommencer', '', 'b2')}</div>`;
  }
};
Object.assign(ACT, ...PRETS.map(K => K.ACT || {})); Object.assign(act, ...PRETS.map(K => K.act || {}));
const zone = n => `<section class="carte" data-act="${n}">${ACT[n]()}</section>`;
const bloc = b => {
  const [k, x, y, z] = b;
  if (k === 'p') return `<p>${T(x)}</p>`;
  if (k === 'def') return `<section class="def"><h3>Définition : ${x.toLowerCase()}</h3><p>${T(y)}</p></section>`;
  if (k === 'th') return `<section class="th"><h3>${x}</h3><p>${T(y)}</p></section>`;
  if (k === 'meth') return `<section class="meth"><h3>Méthode : ${x}</h3><p>${T(y)}</p></section>`;
  if (k === 'piege') return `<p class="piege"><b>Attention.</b> ${T(x)}</p>`;
  if (k === 'dem') return `<details><summary>${x}</summary><div>${y.map(l => `<p>${T(l)}</p>`).join('')}</div></details>`;
  if (k === 'ex') return `<section class="copie"><h3>Exemple rédigé</h3><p style="border:0;padding:0"><b>Énoncé.</b> ${T(x)}</p>${y.map(l => `<p>${T(l)}</p>`).join('')}</section>`;
  if (k === 'tab') return `<section class="tab"><h3>${x}</h3>${y.map(l => `<div><span>${T(l[0])}</span><span>${T(l[1])}</span></div>`).join('')}</section>`;
  if (k === 'av') return `<section class="av"><p class="non"><b class="orange">Insuffisant</b>${T(x)}</p><p class="oui"><b class="vert">Attendu</b>${T(y)}</p><p>${T(z)}</p></section>`;
  if (k === 'act') return zone(x);
  if (k === 'texte') return `<section class="copie texte"><p>« ${T(x)} »</p><p class="petit gris">${ext(SRC[y][1], SRC[y][0])}</p></section>`;
  if (k === 'par') return copie(y, x);
  if (k === 'aut') { // rôle, auteur, source, idée, argument, citation, exemple, à ne pas confondre
    const [, role, nom, src, idee, arg, cit, exe, conf] = b;
    return `<section class="aut"><p class="role">${role}</p><h3>${nom}</h3><p><b>${T(idee)}</b></p><p>${T(arg)}</p>${cit ? `<blockquote>« ${T(cit)} »<small>${SRC[src][1] ? ext(SRC[src][1], SRC[src][0]) : SRC[src][0]}</small></blockquote>` : ''}<p><b>Exemple.</b> ${T(exe)}</p>${conf ? `<p class="piege"><b>Attention.</b> ${T(conf)}</p>` : ''}</section>`;
  }
  if (k === 'reps') return `<section class="carte liste"><h2>Repères utiles</h2>${x.map(i => lien('repere-' + i, REPERES[i - 1][0], REPERES[i - 1][2])).join('')}</section>`;
};

// ---------- Concours ----------
const lienFiche = id => CON.FICHES[id] ? lien('concours-fiche-' + id, CON.FICHES[id].t, 'Fiche du concours') : lien(CH[id].slug, CH[id].nom, 'Chapitre du bac');
const revoirCon = l => `<section class="carte liste"><h2>Fiches à revoir</h2>${l.map(lienFiche).join('')}</section>`;
const totalPb = (e, x) => e.q.reduce((s, q, i) => s + q.g.reduce((a, g, j) => a + (x.g[i + '-' + j] ? g[0] : 0), 0), 0);
function noteSerie(e, rep) { let pts = 0, ok = 0, ko = 0, nul = 0; e.ex.forEach((x, i) => { let p = 0; x.a.forEach((a, j) => { const v = rep[i + '-' + j]; if (v == null || v === 2) nul++; else if (v === a[1]) { ok++; p++; } else { ko++; p--; } }); pts += Math.max(0, p); }); return { pts, ok, ko, nul }; }
const reste = () => { const s = Math.max(0, Math.round((S.con.h.f - Date.now()) / 1000)), h = Math.floor(s / 3600), d = n => String(n).padStart(2, '0'); return (h ? h + ' h ' : '') + d(Math.floor(s / 60) % 60) + ' min ' + d(s % 60) + ' s'; };
const duree = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 : '') : m + ' min';
const totalMax = e => e.q.reduce((s, q) => s + q.g.reduce((a, g) => a + g[0], 0), 0), noteDe = (e, n) => nb(n, 2) + (e.sn ? ' critères sur ' + totalMax(e) : '/20');
const ouvert = e => e.ch.every(c => S.vus[c]);
function chrono(r, min, plusl = []) {
  const h = S.con.h && S.con.h.r === r ? S.con.h : null;
  if (!h) return `<section class="carte"><div class="rang" style="align-items:center"><b>Chronomètre</b>${[min, ...plusl].map(m => bt('hdeb', 'Lancer ' + duree(m), r + ',' + m, 'b2')).join('')}</div></section>`;
  const fini = h.f <= Date.now(); return `<section class="carte chrono"><div class="rang" style="align-items:center;justify-content:space-between"><p>${fini ? '<b>Temps écoulé.</b> Termine ta phrase, puis passe à la correction.' : 'Temps restant : <b id="reste">' + reste() + '</b>'}</p>${bt('hfin', fini ? 'Fermer' : 'Arrêter', '', 'b2')}</div></section>`;
}
setInterval(() => { const e = $('reste'); if (!e || !S.con.h) return; e.textContent = reste(); if (S.con.h.f <= Date.now()) { sonne('fin'); dessine(); } }, 1000);

// ---------- Écrans ----------
const S_ = () => S; // progrès complets, là où S désigne ceux du chapitre
const U = {}; // état passager de l’écran, vidé à chaque changement de page
const V = {
  accueil() {
    const e = etapeSuivante(), j = ecart(jour(), EPREUVES.philo.d), js = ecart(jour(), EPREUVES.spe.d), c = ctrlAVenir()[0], { acts, reste } = troisActions();
    const rappel = (S.lec[1] || S.qcm.n || S.carnet.length) && ecart(S.sauv || S.debut, jour()) >= 7;
    return `<header class="nuit"><div>${roue}<div class="haut"><div><small>Philo, lundi 14 juin 2027 à 8 h</small><p class="jours">${j > 0 ? 'J − ' + j : j === 0 ? 'Jour J' : 'Passée'}</p></div><small style="text-align:right">Maths et SI<br>16 et 17 juin${js > 0 ? '<br>J − ' + js : ''}</small></div><section class="carte"><h1 tabindex="-1" style="font-size:26px">${e.t}</h1><p class="gris">${e.d}</p><a class="bt" href="#${e.r}">Continuer</a></section></div></header><main>
${invite()}${MAJ.etat === 'dispo' ? `<section class="carte"><p><b>Une nouvelle version est prête.</b> Tes progrès seront gardés.</p><div><a class="bt b2" href="#parametres">Voir la mise à jour</a></div></section>` : ''}${rappel ? `<section class="carte"><p><b>Pense à enregistrer tes progrès.</b> Effacer les données du navigateur les effacerait aussi.</p><div><a class="bt b2" href="#transfert">Enregistrer un fichier</a></div></section>` : ''}
<div class="deux"><section class="carte liste"><h2>Aujourd’hui</h2>${acts.map(x => lien(x.r, x.t, x.d)).join('')}${reste ? `<a class="lien" href="#organiser"><span class="gris">Et ${pl(reste, 'autre chose', 'autres choses')} à faire</span></a>` : ''}</section>
<div class="pile"><section class="carte"><div class="sr"><h2>Objectif du jour</h2><a href="#objectif">Régler</a></div>${jauge()}<p><b>${nb(minJour(jour()), 0)} min sur ${S.but}.</b> ${phraseJ()}</p></section><section class="carte liste"><h2>M’organiser</h2>${lien('controle', 'J’ai un contrôle le…', c ? 'Prochain : ' + PROGRAMMES[c.m].nom.toLowerCase() + ', ' + jjm(c.d) : 'Donne la date, l’appli prépare tes séances')}${lien('organiser', 'Tout voir', 'Matières, planning, emploi du temps, échéances')}</section></div></div></main>`;
  },
  organiser() {
    const l = aujourdhui(), c = ctrlAVenir()[0], n = S.carnet.filter(f => f.et < 3).length;
    return tete('M’organiser', 'Mes matières, mes dates et mes séances', 'accueil') + `<main><div class="deux"><div class="pile">${l.length ? `<section class="carte liste"><h2>À faire aujourd’hui</h2>${l.map(x => lien(x.r, x.t, x.d)).join('')}</section>` : ''}<section class="carte" style="gap:0"><div class="pile" style="gap:8px;padding-bottom:12px"><h2>Mes matières</h2><div class="leg"><span><i class="ok"></i>validé</span><span><i class="vu"></i>vu en classe</span><span><i></i>pas encore vu</span></div></div>${Object.entries(PROGRAMMES).map(([k, p]) => barre(k, p.nom)).join('')}</section></div>
<div class="pile"><section class="carte liste"><h2>Je m’organise</h2>${lien('controle', 'J’ai un contrôle le…', c ? 'Prochain : ' + PROGRAMMES[c.m].nom.toLowerCase() + ', ' + jjm(c.d) : 'Donne la date, l’appli prépare tes séances')}${lien('carnet', 'Carnet d’erreurs', n ? pl(n, 'faute') + ' en cours' : 'Vide pour l’instant')}${(e => lien('echeances', 'Échéances : Parcoursup et bac', e ? e.t + ', ' + (e.d <= jour() ? 'en ce moment' : quand(e.d)) : 'Toutes les dates'))(prochE())}${lienEcole()}${lien('planning', 'Planning jusqu’aux épreuves', S.plan.ok ? pl(S.plan.jours.length, 'jour') + ' par semaine, ' + S.plan.duree + ' minutes' : 'Choisis tes jours et la durée')}${S.plan.geipi && jour() <= EPREUVES.geipi.d ? lien('concours', 'Concours Geipi Polytech', 'Dans ' + pl(ecart(jour(), EPREUVES.geipi.d), 'jour')) : ''}${lien('transfert', 'Transférer mes progrès', 'Vers un autre appareil, par un fichier')}</section></div></div></main>`;
  },
  reviser() {
    const K = chapSuivant(), e = etapeChap(K), vus = PRETS.filter(c => S.vus[c.id] && c !== K), autres = CHAPITRES.filter(c => S.vus[c.id] && !CH[c.id]), av = PRETS.filter(c => !S.vus[c.id]);
    const ligne = c => { const x = etapeChap(c), E = etat(c); return lien(c.slug, c.nom, (estValide(c.id) ? 'Validé ✓' : commence(c) ? pl(lecturesFaites(c), 'leçon lue', 'leçons lues') + ' sur ' + c.LECONS.length + (E.qcm.n ? ', QCM ' + E.qcm.best + '/10' : '') : 'À commencer, ' + c.LECONS.length + ' leçons')); };
    return tete('Réviser', 'Un chapitre se valide avec le QCM et un exercice rédigé.') + `<main><div class="deux"><div class="pile"><section class="carte"><p class="petit gris">${PROGRAMMES[K.mat].nom}</p><h2>${K.nom}</h2>${etapes(K, -1)}<p>${e.t}. <span class="gris">${e.d}</span></p><div class="rang"><a class="bt" href="#${e.r}">Continuer</a><a class="bt b2" href="#${K.slug}">Voir le chapitre</a></div></section>${groupes(0, 2)}</div>
<div class="pile">${groupes(2)}${vus.length ? `<section class="carte liste"><h2>Mes autres chapitres</h2>${Object.entries(PROGRAMMES).map(([k, p]) => { const l = vus.filter(c => c.mat === k), v = l.filter(c => estValide(c.id)).length; return l.length ? `<details class="grp"${k === K.mat || U['h' + k] ? ' open' : ''} data-d="${k}"><summary>${p.nom} <span class="gris petit">${pl(l.length, 'chapitre')}${v ? ', ' + pl(v, 'validé') : ''}</span></summary><div>${l.map(c => ligne(c)).join('')}</div></details>` : ''; }).join('')}</section>` : ''}${av.length ? `<section class="carte liste"><h2>Prêts, pas encore vus en classe</h2>${Object.entries(PROGRAMMES).map(([k, p]) => { const l = av.filter(c => c.mat === k); return l.length ? `<details class="grp"${U['hv' + k] ? ' open' : ''} data-d="v${k}"><summary>${p.nom} <span class="gris petit">${pl(l.length, 'chapitre')}</span></summary><div>${l.map(ligne).join('')}</div></details>` : ''; }).join('')}</section>` : ''}${autres.length ? `<section class="carte liste"><h2>Plus tard dans l’appli</h2><p style="padding-bottom:10px">Ces chapitres vus en classe seront écrits un par un.</p>${autres.map(c => `<p class="semaine"><span>${c.nom} <span class="gris petit">${PROGRAMMES[c.mat].nom}</span></span></p>`).join('')}</section>` : ''}</div></div><p><a href="#chapitres">Modifier mes chapitres vus en classe</a></p></main>`;
  },
  chapitres() {
    return tete('Mes chapitres vus en classe', 'Coche au fur et à mesure de l’année.', 'reviser') + '<main><div class="deux">' + Object.entries(PROGRAMMES).map(([k, p]) => `<section class="carte" style="gap:0"><h2 style="padding-bottom:8px">${p.nom}</h2>${CHAPITRES.filter(c => c.mat === k).map(c => `<label class="coche"><input type="checkbox" data-c="vu" data-v="${c.id}"${S.vus[c.id] ? ' checked' : ''}><span>${c.nom}</span></label>`).join('')}<p class="petit gris" style="padding-top:8px">Source : ${ext(p.src, p.titre)}</p></section>`).join('') + '</div></main>';
  },
  cours() {
    const o = U.mat || 'm';
    return tete('Cours', 'À lire quand tu veux, sans lancer de séance.') + `<main><div class="rang">${Object.entries(PROGRAMMES).map(([k, p]) => puce('mat', k, p.nom, k === o)).join('')}</div><section class="carte" style="gap:0">${CHAPITRES.filter(c => c.mat === o).map(c => CH[c.id] ? lien(CH[c.id].slug, c.nom, CH[c.id].LECONS.length + ' leçons, avec exemples' + (S.vus[c.id] ? ', vu en classe' : '')) : `<div class="semaine"><span>${c.nom}</span><span class="petit gris">À venir${S.vus[c.id] ? ', vu en classe' : ''}</span></div>`).join('')}</section><section class="carte liste"><h2>Mes cours</h2>${lien('mes-cours', 'Déposer ou relire un cours', S.cours.length ? pl(S.cours.length, 'cours déposé', 'cours déposés') : 'Aucun pour l’instant')}</section>${o === 'x' ? `<section class="carte liste"><h2>À savoir démontrer</h2>${lien('demonstrations', 'Démonstrations', 'Toutes les démonstrations, chapitre par chapitre')}</section>` : ''}${o === 'p' ? `<section class="carte liste"><h2>Le vocabulaire</h2>${lien('reperes', 'Repères', 'Les 31 distinctions du programme')}</section>` : ''}<p class="petit gris">Chapitres tirés de : ${ext(PROGRAMMES[o].src, PROGRAMMES[o].titre)}. Le découpage peut différer de celui du professeur.</p></main>`;
  },
  reperes() {
    const su = REPERES.filter((_, i) => repSu(i + 1)).length, l = serieRep();
    return tete('Repères', 'Le vocabulaire attendu dans une copie de philo.', 'reviser') + `<main><div class="deux"><div class="pile"><section class="carte"><p class="note">${su} / 31</p><p>${su === 31 ? 'Tous tes repères sont sus. Une série de temps en temps suffit.' : su ? 'Tu avances. Un repère est su après trois bonnes réponses de suite.' : 'Avance par petites séries. Un repère est su après trois bonnes réponses de suite.'}</p><h3>Ta prochaine série</h3><p>${l.map(i => `<a href="#repere-${i}">${REPERES[i - 1][0]}</a>`).join('<br>')}</p><p class="gris">Lis ces cinq fiches, puis réponds à 10 questions.</p><div><a class="bt" href="#reperes-serie">Commencer la série</a></div></section><section class="carte"><h2>À quoi ça sert ?</h2><p>Un repère distingue deux idées que l’on confond. Dans une copie, il fait avancer le problème : on ne récite pas sa définition, on s’en sert.</p><p class="petit gris">Source de la liste : ${ext(PROGRAMMES.p.src, PROGRAMMES.p.titre)}. Le programme ne donne pas de définitions : celles-ci sont rédigées pour l’appli. Si ton professeur en donne une autre, c’est la sienne qui compte.</p></section></div><section class="carte liste"><h2>Les 31 repères</h2>${REPERES.map((r, i) => lien('repere-' + (i + 1), r[0], repSu(i + 1) ? 'Su ✓' : S.rep[i + 1] ? 'En cours' : 'À découvrir')).join('')}</section></div></main>`;
  },
  repere(n) {
    const r = REPERES[n - 1], z = U.cl = U.cl || {}, fin = r[5].every((_, i) => z[i] != null);
    return tete(r[0], 'Repère ' + n + ' sur 31', 'reperes') + `<main><div class="lecture"><section class="tab"><h3>Définitions</h3>${r[1].map(d => `<div><b>${d[0]}</b><span>${d[1]}</span></div>`).join('')}</section><section class="def"><h3>Exemple</h3><p>${T(r[2])}</p></section><p class="piege"><b>Attention.</b> ${T(r[4])}</p><section class="carte"><h2>À toi : quel terme convient ?</h2>${r[5].map(([t, k], i) => `<div class="pile" style="gap:8px"><p>${t}</p><div class="rang">${r[1].map((d, j) => `<button type="button" class="puce ${z[i] != null && j === k ? 'j' : z[i] === j ? 'n' : ''}" data-a="clas" data-v="${i},${j}"${z[i] != null ? ' disabled' : ''}>${d[0]}${z[i] != null && j === k ? ' ✓' : ''}</button>`).join('')}</div>${z[i] != null && z[i] !== k ? `<p class="petit"><b class="orange">Pas encore.</b> ${r[1][k][0]} : ${r[1][k][1][0].toLowerCase() + r[1][k][1].slice(1)}</p>` : ''}</div>`).join('')}</section>${fin ? `<section class="carte"><h2>Dans une copie</h2><p>Écris une phrase qui utilise ce repère pour poser un problème, puis compare.</p><details><summary>Voir une phrase possible</summary><div><p>${T(r[6])}</p></div></details></section>` : ''}<section class="carte"><h2>Notions liées</h2><p>${r[3].map(i => { const c = chap('p' + i); return CH[c.id] ? `<a href="#${CH[c.id].slug}">${c.nom}</a>` : c.nom; }).join(', ')}. <span class="petit gris">Liens proposés par l’appli, pas par le programme.</span></p></section><div class="rang">${n < 31 ? `<a class="bt" href="#repere-${n + 1}">Repère suivant</a>` : ''}<a class="bt b2" href="#reperes-serie">M’entraîner</a></div></div></main>`;
  },
  serie() {
    const z = U.se = U.se || questionsRep(serieRep());
    if (z.i >= z.q.length) { const bon = z.q.filter(q => q.r === 0).length, rev = [...new Set(z.q.filter(q => q.r !== 0).map(q => q.n))];
      return tete(bon >= 8 ? 'Série réussie, bravo' : bon >= 5 ? 'Tu progresses, continue' : 'Un premier repérage utile', 'Repères', 'reperes') + `<main><div class="lecture"><section class="carte"><p class="note">${bon} / ${z.q.length}</p><p>${rev.length ? 'Relis les fiches ci-dessous : ces repères reviendront en premier dans la prochaine série.' : 'Aucune erreur. La prochaine série apporte de nouveaux repères ou consolide ceux-ci.'}</p><div class="rang">${bt('serie', 'Nouvelle série')}<a class="bt b2" href="#reperes">Tous les repères</a></div></section>${rev.length ? `<section class="carte liste"><h2>À revoir</h2>${rev.map(i => lien('repere-' + i, REPERES[i - 1][0], REPERES[i - 1][4])).join('')}</section>` : ''}</div></main>`; }
    const q = z.q[z.i], ok = q.r === 0;
    return tete('Question ' + (z.i + 1) + ' sur ' + z.q.length, 'Repères', 'reperes') + `<main><div class="lecture"><section class="carte" style="font-size:17px">${q.t ? `<p>Quel terme correspond à cette définition ?</p><p><b>${q.q}</b></p>` : `<p>Quel terme convient à cet exemple ?</p><p><b>${q.q}</b></p>`}</section>${choix(q, q.or, q.r == null ? null : q.or.indexOf(q.r), 'srep')}${q.r != null ? `<div class="retourq ${ok ? 'oui' : 'non'}" aria-live="polite"><p><b>${ok ? 'Exact, bien vu.' : 'Pas encore. La réponse juste est encadrée en vert.'}</b></p>${REPERES[q.n - 1][1].map(d => `<p><b>${d[0]} :</b> ${d[1][0].toLowerCase() + d[1].slice(1)}</p>`).join('')}<p><a href="#repere-${q.n}">Ouvrir la fiche</a> <span class="petit">(cela arrête la série)</span></p></div>${bt('ssuiv', z.i + 1 < z.q.length ? 'Question suivante' : 'Voir mon résultat')}` : ''}</div></main>`;
  },
  chapitre(K) {
    const { LECONS } = K, gardeS = S_(), S = etat(K);
    return tete(K.titre || K.nom, PROGRAMMES[K.mat].nom + ', terminale', 'reviser') + `<main><div class="lecture">${etapes(K, 0)}${lienPrem(K)}<section class="carte" style="gap:0">${LECONS.map((l, i) => lien(K.slug + '-cours-' + (i + 1), (i + 1) + '. ' + l.t, S.lec[i + 1] ? 'Lue ✓' : 'Environ ' + l.min + ' minutes')).join('')}</section><section class="carte liste">${lien(K.slug + '-qcm', 'QCM', S.qcm.n ? 'Meilleur score : ' + S.qcm.best + ' sur 10' : '10 questions corrigées')}${lien(K.slug + '-exos', 'Exercices', [...new Set(visibles(K).filter(e => e.id !== 'blanc').map(e => e.niv))].join(', '))}${K.mat === 'x' ? lien(K.slug + '-demos', 'Démonstrations', pl(demosDe(K.id).length, 'démonstration') + ' à lire, puis à rédiger') : ''}${lien(K.slug + '-bilan', 'Bilan', 'Ce que tu sais, ce qu’il faut revoir')}</section>${lienMod(K)}${grilleCh(K)}${videos(K.id)}<section class="carte liste"><h2>Mon cours</h2>${gardeS.cours.map((c, i) => c.c === K.id ? lien('moncours-' + (i + 1), esc(c.t) || K.nom, 'Déposé le ' + jm(c.d)) : '').join('')}${lien('mes-cours', 'Déposer un cours', 'Pour le garder à côté de celui de l’appli')}</section>${sources(K.src, K.note)}</div></main>`;
  },
  lecon(K, n) {
    const { LECONS } = K, l = LECONS[n - 1], k = l.k; if (!U.or) U.or = melange(k.o.map((_, i) => i));
    const ok = U.rep != null && U.or[U.rep] === 0, suiv = n < LECONS.length ? K.slug + '-cours-' + (n + 1) : K.slug + '-qcm';
    return tete(l.t, 'Leçon ' + n + ' sur ' + LECONS.length, K.slug) + `<main><div class="lecture">${l.b.map(bloc).join('')}<section class="carte"><h2>Vérifie que c’est clair</h2>${blocTexte(k.q)}${choix(k, U.or, U.rep, 'verif')}${U.rep != null ? `<div class="retourq ${ok ? 'oui' : 'non'}" aria-live="polite"><p><b>${ok ? 'Exact.' : 'Pas encore, et c’est le bon moment pour le voir.'}</b> ${T(k.e)}</p></div>` : '<p class="petit gris">Ici, une erreur ne va pas dans ton carnet.</p>'}</section>${bt('lu', n < LECONS.length ? 'J’ai compris, leçon suivante' : 'J’ai compris, passer au QCM', n + ',' + suiv)}${sources(l.src, 'Texte et exemples rédigés pour l’appli.')}</div></main>`;
  },
  qcm(K) {
    const { QUESTIONS, COMP } = K, S = etat(K), z = S.qz;
    if (!z) return tete('QCM ' + K.sur, '10 questions, corrigées une par une', K.slug) + `<main><div class="lecture">${etapes(K, 1)}<section class="carte"><p>Les questions changent à chaque fois. Vise <b>${SEUIL_QCM} sur 10</b> pour valider cette étape. Chaque erreur se range dans ton carnet et revient demain avec une autre question.</p>${S.qcm.n ? `<p>Meilleur score : <b>${S.qcm.best} sur 10</b>.</p>` : ''}<div>${bt('qdeb', 'Commencer')}</div></section></div></main>`;
    const bon = z.rep.filter((r, k) => z.or[k][r] === 0).length;
    if (z.i >= z.ids.length) {
      const faux = z.ids.map((i, k) => [QUESTIONS[i], z.or[k][z.rep[k]]]).filter(x => x[1] !== 0), rev = [...new Set(faux.map(x => x[0].s))];
      return tete(bon >= SEUIL_QCM ? 'QCM réussi, bravo' : bon >= 5 ? 'Tu progresses, continue' : 'Un premier repérage utile', 'QCM ' + K.sur, K.slug) + `<main><div class="lecture">${etapes(K, 1)}<section class="carte"><p class="note">${bon} / ${z.ids.length}</p><p>${bon >= SEUIL_QCM ? 'Cette étape est validée. Passe à la rédaction.' : 'Il te manque ' + pl(SEUIL_QCM - bon, 'bonne réponse', 'bonnes réponses') + ' pour valider. Revois les points ci-dessous, puis recommence.'}</p><div class="rang">${bon >= SEUIL_QCM ? `<a class="bt" href="#${K.slug}-exos">Passer aux exercices</a>` : ''}${bt('qdeb', 'Nouveau QCM', '', bon >= SEUIL_QCM ? 'b2' : '')}</div></section>${rev.length ? `<section class="carte"><h2>À approfondir</h2>${aRevoir(K, rev)}</section><section class="pile"><h2>Tes erreurs, corrigées</h2>${faux.map(([q, r]) => `<div class="carte">${blocTexte(q.q)}<p><b class="orange">Ta réponse :</b> ${T(q.o[r])}</p><p><b class="vert">Réponse juste :</b> ${T(q.o[0])}</p><p>${T(q.e)}</p></div>`).join('')}</section>` : ''}</div></main>`;
    }
    const q = QUESTIONS[z.ids[z.i]], rep = z.rep[z.i], ok = rep != null && z.or[z.i][rep] === 0;
    return tete('Question ' + (z.i + 1) + ' sur ' + z.ids.length, COMP[q.s][0], K.slug) + `<main><div class="lecture">${etapes(K, 1)}<section class="carte" style="font-size:17px">${blocTexte(q.q)}</section>${choix(q, z.or[z.i], rep, 'qrep')}${rep != null ? correction(K, q, ok, 'Cette faute est rangée dans ton carnet. Elle reviendra demain avec une autre question.') + bt('qsuiv', z.i + 1 < z.ids.length ? 'Question suivante' : 'Voir mon résultat') : ''}<p class="petit gris">Question rédigée pour l’appli, d’après le ${ext(PROGRAMMES[K.mat].src, 'programme officiel')}.</p></div></main>`;
  },
  exos(K) {
    const OFFICIELS = K.OFFICIELS || [], S = etat(K);
    return tete('Exercices ' + K.sur, 'Rédige sur papier, puis compare avec la correction.', K.slug) + `<main><div class="lecture">${etapes(K, 2)}${visibles(K).map(e => { const x = S.exo[e.id]; return `<section class="carte liste">${lien(K.slug + '-exo-' + e.id, e.t, e.niv + ', ' + (e.vieux ? 'trois exercices, ' : '') + duree(e.min) + (x && x.note != null ? '. Ta meilleure note : ' + nb(x.best) + '/20' : e.bac ? '. Valide le chapitre à partir de ' + SEUIL_EXO + '/20' : ''))}</section>`; }).join('')}${OFFICIELS.length ? `<section class="carte"><h2>Sujets officiels de 2026</h2><p>Pour t’entraîner en conditions réelles. L’appli n’a pas trouvé de corrigé officiel : compare ta copie avec celle d’un camarade ou montre-la à ton professeur.</p><ul>${OFFICIELS.map(o => `<li>${ext(o[3], 'Sujet ' + o[0])}, ${o[1]} : ${o[2].toLowerCase()}</li>`).join('')}</ul></section>` : ''}</div></main>`;
  },
  exo(K, id) {
    const S = etat(K), e = exo(K, id), TYPES = FAUTES[K.mat], x = S.exo[id] || { g: {}, vu: {}, note: null }, tot = e.q.reduce((s, q, i) => s + q.g.reduce((a, g, j) => a + (x.g[i + '-' + j] ? g[0] : 0), 0), 0), max = e.q.length, vues = e.q.filter((_, i) => x.vu[i]).length;
    const L = Object.keys(TYPES).filter(t => e.q.some((q, i) => q.g.some((g, j) => g[2] === t && !x.g[i + '-' + j])));
    return tete(e.t, (e.vieux ? 'Trois exercices' : e.niv) + ', environ ' + duree(e.min) + ', sur 20 points', K.slug + '-exos') + `<main><div class="lecture">${etapes(K, 2)}${e.vieux ? chrono(K.slug + '-exo-ds', e.min) : e.cache ? `<p>Cet exercice fait maintenant partie du <a href="#${K.slug}-exo-ds">DS type du chapitre</a>.</p>` : ''}<section class="carte"><h2>Énoncé</h2>${e.intro ? `<p>${T(e.intro)}</p>` : `<p>Ce DS fait le tour du chapitre. Installe-toi au calme, rédige les trois exercices, puis corrige-toi.</p>`}${e.q.map(q => titreEx(q) + `<div style="border-top:1px solid var(--fin);padding-top:10px">${T(q.q)} <span class="petit gris">(${nb(q.g.reduce((a, g) => a + g[0], 0), 2)} pt${q.g.reduce((a, g) => a + g[0], 0) >= 2 ? 's' : ''})</span></div>`).join('')}</section>${e.act ? zone(e.act) : ''}<h2>Correction, question par question</h2><p>Rédige d’abord ta réponse sur papier. Ouvre ensuite la correction et coche seulement ce qui est écrit sur ta copie.</p>
${e.q.map((q, i) => (q.ex ? `<h2>${q.ex.split(' (')[0]}</h2>` : '') + `<section class="carte"><div>${T(q.q.length > 230 ? q.q.split('\n')[q.q.includes('```') ? 0 : q.q.split('\n').length - 1] : q.q)}</div><details data-d="${i}"${U['h' + i] ? ' open' : ''}><summary>Un indice</summary><div><p>${T(q.h)}</p></div></details>${x.vu[i] ? copie(q.c, 'Correction rédigée') + `<div><h3>Ta copie est-elle complète ?</h3>${q.g.map((g, j) => `<label class="coche"><input type="checkbox" data-c="crit" data-v="${id},${i}-${j}"${x.g[i + '-' + j] ? ' checked' : ''}><span>${g[1]}</span><b>${nb(g[0], 2)} pt${g[0] >= 2 ? 's' : ''}</b></label>`).join('')}</div>` : `<div>${bt('voir', 'Voir la correction', id + ',' + i, 'b2')}</div>`}</section>`).join('')}
<section class="carte"><h2>Ton résultat</h2><p class="note">${nb(tot, 2)} / 20</p>${vues < max ? `<p>Il reste ${pl(max - vues, 'correction')} à ouvrir avant d’enregistrer.</p>` : x.note != null ? `<p><b>${x.note >= 16 ? 'Excellent : c’est le niveau que tu vises.' : x.note >= SEUIL_EXO ? 'Très bien, c’est solide.' : 'Résultat enregistré. Chaque ligne non cochée est un point facile à regagner.'}</b>${e.bac ? (x.best >= SEUIL_EXO ? (estValide(K.id) ? ' Le chapitre est validé.' : ' Il reste le QCM pour valider le chapitre.') : ' Refais-le dans quelques jours : il faut ' + SEUIL_EXO + '/20 pour valider.') : ''}</p>${L.length ? `<p>À travailler : ${L.map(t => TYPES[t].toLowerCase()).join(', ')}. C’est rangé dans ton carnet.</p>` : ''}` : ''}<div class="rang">${bt('noter', x.note != null ? 'Enregistrer à nouveau' : 'Enregistrer mon résultat', id, x.note != null ? 'b2' : '').replace('data-a', vues < max ? 'disabled data-a' : 'data-a')}${x.note != null ? bt('refaire', 'Refaire l’exercice', id, 'b2') + `<a class="bt" href="#${etapeChap(K).r}">Continuer</a>` : ''}</div><p class="petit gris">C’est toi qui te notes : sois aussi strict que ton professeur.</p></section>${sources(e.src, 'Énoncé, barème et correction rédigés pour l’appli : ce n’est pas un document officiel.')}</div></main>`;
  },
  concours() {
    const j = ecart(jour(), EPREUVES.geipi.d), c = S.con, li = CON.SERIES.map(e => lien('concours-serie-' + e.id, e.t, c.s[e.id] ? 'Meilleur score : ' + c.s[e.id][0] + ' sur 16' : '16 affirmations, ' + e.min + ' minutes')), pb = m => CON.PB.filter(p => p.m === m).map(p => lien('concours-pb-' + p.id, p.t, c.p[p.id] && c.p[p.id].note != null ? 'Meilleure note : ' + nb(c.p[p.id].best) + '/20' : 'Sur 20 points, ' + p.min + ' minutes')).join('');
    const s1 = CON.SERIES.find(e => !c.s[e.id]), p1 = CON.PB.find(p => !c.p[p.id] || c.p[p.id].note == null), nx = s1 ? ['concours-serie-' + s1.id, 'Commence par le vrai ou faux : ' + s1.t.toLowerCase(), 'C’est la partie obligatoire du concours.'] : p1 ? ['concours-pb-' + p1.id, 'Passe à un problème : ' + p1.t.toLowerCase(), 'Rédige sur papier, sans calculatrice.'] : ['concours-annales', 'Tu es prêt pour un vrai sujet', 'Choisis une année et lance le chronomètre.'];
    return tete('Concours Geipi Polytech', j > 0 ? 'Mercredi 28 avril 2027, après-midi. J\u00a0−\u00a0' + j : j === 0 ? 'C’est aujourd’hui. Respire, tu t’es préparé.' : 'L’épreuve est passée.', 'reviser') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>${nx[1]}</h2><p class="gris">${nx[2]}</p><div><a class="bt" href="#${nx[0]}">Continuer</a></div></section>
<section class="tab"><h3>L’épreuve : 3 heures, sans calculatrice</h3><div><span>Obligatoire, 1 h</span><span>Vrai ou faux de maths</span></div><div><span>Au choix, 1 h</span><span>Un premier sujet : maths</span></div><div><span>Au choix, 1 h</span><span>Un second sujet : sciences de l’ingénieur</span></div></section>
<p class="petit gris">Le choix se fait le jour même, parmi cinq matières. Maths et SI sont le conseil de l’appli pour tes spécialités.</p>
<section class="carte liste"><h2>Vrai ou faux</h2>${li.join('')}</section></div>
<div class="pile"><section class="carte liste"><h2>Problèmes de maths</h2>${pb('m')}</section><section class="carte liste"><h2>Problèmes de SI</h2>${pb('s')}</section><section class="carte liste"><h2>Pour aller plus loin</h2>${lien('concours-cours', 'Cours', 'Les fiches utiles pour le concours')}${lien('concours-annales', 'Sujets officiels', '2021 à 2026, avec corrigés et chronomètre')}</section>
<section class="carte"><h2>S’inscrire</h2><p>Sur Parcoursup, du **18 janvier au 11 mars 2027**. Les frais sont de 60 €.</p>${S.plan.geipi ? '<p>Le concours est dans ton <a href="#planning">planning</a>.</p>' : '<p>Si tu t’inscris, coche-le dans ton <a href="#planning">planning</a> : les chapitres utiles passeront en premier.</p>'}</section></div></div>
<p class="petit gris">Sources : ${ext(...CON.src.regl)} ; ${ext(...CON.src.page)}. Les séries et les problèmes sont écrits pour l’appli : ce ne sont pas des sujets du concours.</p></main>`.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  },
  serieCon(id) {
    const e = CON.SERIES.find(e => e.id === id), r = 'concours-serie-' + id, z = S.con.z && S.con.z.id === id ? S.con.z : null;
    if (!z) return tete('Vrai ou faux : ' + e.t.toLowerCase(), '16 affirmations, ' + e.min + ' minutes, sans calculatrice', 'concours') + `<main><div class="lecture"><section class="carte"><p>Pour chaque affirmation, réponds vrai ou faux, ou passe. Rien n’est corrigé avant la fin, comme au concours.</p><p><b>Barème de l’appli :</b> +1 si c’est juste, −1 si c’est faux, 0 si tu passes. Un exercice ne descend pas sous zéro.</p><p class="petit gris">Le concours retire aussi des points pour une réponse fausse, mais ses sujets ne disent pas combien.</p><div class="rang">${bt('sdeb', 'Commencer', id)}<a class="bt b2" href="#concours-fiche-qcm">Voir la méthode</a></div></section>${S.con.z && !S.con.z.fini ? '<p class="petit gris">Commencer cette série effacera les réponses de celle que tu as laissée en cours.</p>' : ''}${revoirCon(e.fiches)}</div></main>`;
    const n = Object.keys(z.rep).length, b = z.fini ? noteSerie(e, z.rep) : null;
    return tete(z.fini ? (b.pts >= 12 ? 'Très bonne série' : b.pts >= 8 ? 'Tu progresses, continue' : 'Un premier repérage utile') : 'Vrai ou faux : ' + e.t.toLowerCase(), z.fini ? 'Série « ' + e.t + ' »' : n + ' sur 16 traitées', 'concours') + `<main><div class="lecture">${z.fini ? `<section class="carte"><p class="note">${b.pts} / 16</p><p>${pl(b.ok, 'réponse juste', 'réponses justes')}, ${pl(b.ko, 'fausse')}, ${pl(b.nul, 'passée')}.</p><p>${b.ko > 3 ? 'Tes erreurs te coûtent des points. Quand tu ne peux pas justifier, passe.' : b.nul > 5 ? 'Tu passes souvent. Cherche un contre-exemple avec 0, 1 ou −1 avant de renoncer.' : 'Bon équilibre entre répondre et passer.'}</p><div class="rang">${bt('sdeb', 'Refaire la série', id)}<a class="bt b2" href="#concours">Retour au concours</a></div></section>` : chrono(r, e.min)}
${e.ex.map((x, i) => `<section class="carte"><h2>Exercice ${i + 1}</h2><p><b>${T(x.t)}</b></p>${x.a.map((a, j) => { const k = i + '-' + j, v = z.rep[k], ok = v === a[1]; return `<div class="pile" style="gap:8px;border-top:1px solid var(--fin);padding-top:10px"><p>${T(a[0])}</p>${z.fini ? `<div class="retourq ${v === 2 || v == null ? '' : ok ? 'oui' : 'non'}"><p><b>${a[1] ? 'Vrai' : 'Faux'}.</b> ${v === 2 || v == null ? 'Tu as passé.' : ok ? 'Bien vu.' : 'Tu avais répondu ' + (v ? 'vrai' : 'faux') + '.'}</p><p>${T(a[2])}</p></div>` : `<div class="rang">${[[1, 'Vrai'], [0, 'Faux'], [2, 'Je passe']].map(([w, t]) => puce('srepc', k + ',' + w, t, v === w, 'Affirmation ' + (j + 1) + ' : ' + t)).join('')}</div>`}</div>`; }).join('')}</section>`).join('')}
${z.fini ? revoirCon(e.fiches) : `<section class="carte"><p>${n < 16 ? 'Il reste ' + pl(16 - n, 'affirmation') + ' sans réponse. Elles compteront comme passées.' : 'Toutes les affirmations sont traitées.'}</p><div>${bt('sfin', 'Rendre ma copie')}</div></section>`}</div></main>`;
  },
  probleme(id) {
    const e = pbs(id), def = e.g === 'challenge', bl = e.g === 'blanc', TY = FAUTES[e.m], x = S.con.p[id] || { g: {}, vu: {}, note: null }, tot = totalPb(e, x), max = e.q.length, vues = e.q.filter((_, i) => x.vu[i]).length, pts = q => q.g.reduce((a, g) => a + g[0], 0);
    if (def && !ouvert(e)) return tete(e.t, e.niveau, 'challenges') + `<main><div class="lecture"><section class="carte"><h2>Il s’ouvrira bientôt</h2><p>Ce challenge utilise des chapitres que tu n’as pas encore cochés comme vus en classe. Commence par eux, puis reviens.</p><div><a class="bt b2" href="#chapitres">Modifier mes chapitres vus</a></div></section><section class="carte liste"><h2>Chapitres utiles</h2>${e.ch.map(c => lien(CH[c].slug, CH[c].nom, S.vus[c] ? 'Vu en classe ✓' : 'Pas encore coché')).join('')}</section></div></main>`;
    const L = Object.keys(TY).filter(t => e.q.some((q, i) => q.g.some((g, j) => g[2] === t && !x.g[i + '-' + j])));
    const indices = (q, i) => (Array.isArray(q.h) ? q.h : [q.h]).map((h, k, l) => `<details data-d="${i}-${k}"${U['h' + i + '-' + k] ? ' open' : ''}><summary>${l.length > 1 ? 'Indice ' + (k + 1) + (k ? ', plus précis' : '') : 'Un indice'}</summary><div>${blocTexte(h)}</div></details>`).join('');
    const mot = def ? (x.note >= 14 ? 'Bravo : peu d’élèves vont au bout d’un problème pareil.' : 'Chercher longtemps, c’est le but. Reviens-y dans quelques semaines, sans regarder tes notes.') : e.sn ? 'Ton bilan est enregistré.' : x.note >= 16 ? 'Excellent, continue ainsi.' : x.note >= 12 ? 'Solide. Refais-le plus vite dans quelques semaines.' : 'Résultat enregistré. Relis les fiches ci-dessous, puis recommence.';
    return tete(e.t, (def ? e.niveau + ', environ ' + duree(e.min) + ', sur 20 points' : bl ? 'Bac blanc, ' + duree(e.min) + (e.sn ? '' : ', sur 20 points') : (e.m === 'm' ? 'Maths' : 'SI') + ', environ ' + e.min + ' minutes, sur 20 points'), RETOUR[e.g]) + `<main><div class="lecture">${chrono(adr(e), e.min)}<section class="carte"><h2>Énoncé</h2>${blocTexte(e.intro)}${e.q.map(q => titreEx(q) + `<div style="border-top:1px solid var(--fin);padding-top:10px">${T(q.q)}${e.sn ? '' : ` <span class="petit gris">(${nb(pts(q), 2)} pt${pts(q) >= 2 ? 's' : ''})</span>`}</div>`).join('')}</section><h2>Correction, question par question</h2><p>${def ? 'Cherche d’abord au moins dix minutes par question. Ouvre les indices un par un, puis la correction.' : bl ? 'Va jusqu’au bout du temps avant d’ouvrir une correction. Coche ensuite seulement ce qui est écrit sur ta copie.' : 'Rédige d’abord sur papier, sans calculatrice. Coche ensuite seulement ce qui est écrit sur ta copie.'}</p>
${e.q.map((q, i) => `${q.ex ? `<h3>${q.ex}</h3>` : ''}<section class="carte"><div>${T(q.q.includes('```') ? q.q.split('\n')[0] : q.q)}</div>${indices(q, i)}${x.vu[i] ? copie(q.c, e.sn ? 'Pistes de correction' : 'Correction rédigée') + `<div><h3>Ta copie est-elle complète ?</h3>${q.g.map((g, j) => `<label class="coche"><input type="checkbox" data-c="pcrit" data-v="${id},${i}-${j}"${x.g[i + '-' + j] ? ' checked' : ''}><span>${T(g[1])}</span>${e.sn ? '' : `<b>${nb(g[0], 2)} pt${g[0] >= 2 ? 's' : ''}</b>`}</label>`).join('')}</div>` : `<div>${bt('pvoir', 'Voir la correction', id + ',' + i, 'b2')}</div>`}</section>`).join('')}
<section class="carte"><h2>Ton résultat</h2><p class="note">${e.sn ? nb(tot) + ' critères sur ' + totalMax(e) : nb(tot, 2) + ' / 20'}</p>${vues < max ? `<p>Il reste ${pl(max - vues, 'correction')} à ouvrir avant d’enregistrer.</p>` : x.note != null ? `<p><b>${mot}</b></p>${L.length ? `<p>À travailler : ${L.map(t => TY[t].toLowerCase()).join(', ')}.${def ? ' Un challenge ne change pas tes progrès et n’ajoute rien au carnet.' : ' C’est rangé dans ton carnet.'}</p>` : ''}` : ''}${e.apres ? `<p>${e.apres}</p>` : ''}<div class="rang">${bt('pnoter', x.note != null ? 'Enregistrer à nouveau' : 'Enregistrer mon résultat', id, x.note != null ? 'b2' : '').replace('data-a', vues < max ? 'disabled data-a' : 'data-a')}${x.note != null ? bt('prefaire', 'Refaire', id, 'b2') : ''}</div></section>${e.suite && x.note != null ? `<section class="carte"><h2>Un problème voisin</h2>${blocTexte(e.suite)}<p class="petit gris">Sans correction : cherche seul, ou envoie ta copie à Claude dans ton projet.</p></section>` : ''}${e.ch ? `<section class="carte liste"><h2>Chapitres à revoir</h2>${e.ch.map(c => lien(CH[c].slug, CH[c].nom, estValide(c) ? 'Validé ✓' : S.vus[c] ? 'Vu en classe' : 'Pas encore coché')).join('')}</section>` : revoirCon(e.fiches)}<p class="petit gris">${def ? 'Problème original, écrit pour l’appli avec son barème, à partir des notions du ' + ext(e.src.src, 'programme officiel') + '. Le niveau est une estimation.' : bl ? 'Sujet original, écrit pour l’appli avec son barème. Ce n’est pas un sujet officiel. Durée et structure : ' + ext(...e.src) + '.' : 'Problème original, écrit pour l’appli avec son barème. Ce n’est pas un sujet du concours.'}</p></div></main>`;
  },
  challenges() {
    const li = e => { const x = S.con.p[e.id], m = e.ch.filter(c => !S.vus[c]); return lien(adr(e), e.t, (x && x.note != null ? 'Meilleure note : ' + nb(x.best, 2) + '/20' : m.length ? 'Fermé. À voir d’abord : ' + m.map(c => CH[c].nom.toLowerCase()).join(', ') : 'Ouvert, environ ' + duree(e.min)) + (e.m === 'm' ? '' : e.m === 'x' ? '. Maths expertes' : '. SI')); };
    return tete('Challenges', 'Des problèmes difficiles, avec les notions de terminale.', 'reviser') + `<main><div class="deux"><div class="pile"><section class="carte"><p>Un challenge se cherche longtemps, parfois sur plusieurs jours. Les indices s’ouvrent un par un. Chaque challenge s’ouvre quand tu as coché tous ses chapitres comme vus en classe.</p><p>Rater un challenge ne fait baisser aucun progrès.</p></section>${[1, 2].map(n => `<section class="carte liste"><h2>${['', 'Pour commencer', 'Pour chercher longtemps'][n]}</h2>${n === 1 ? lien('suites-exo-heron', 'Calculer √2 comme Héron', 'Dans le chapitre sur les suites. À faire en premier') : ''}${DEFIS.filter(e => e.niv === n).map(li).join('')}</section>`).join('')}</div><div class="pile"><section class="carte liste"><h2>Niveau concours</h2>${DEFIS.filter(e => e.niv === 3).map(li).join('')}</section><section class="carte"><h2>Concours général</h2><p>Quand les problèmes ci-dessus passent bien, essaie un exercice officiel. L’épreuve dure 5 heures : prends un seul exercice à la fois.</p><ul>${CGL.map(c => `<li>${ext(...c)}</li>`).join('')}</ul><p class="petit gris">L’appli n’a pas trouvé de corrigé officiel de ces sujets.</p></section></div></div></main>`;
  },
  blancs() {
    const li = e => { const x = S.con.p[e.id], m = e.ch.filter(c => !S.vus[c]).length; return lien(adr(e), e.t, e.d + (x && x.note != null ? '. Meilleur résultat : ' + noteDe(e, x.best) : m ? '. Il te manque ' + pl(m, 'chapitre') : '')); };
    const f = l => l.map(i => li(pbs(i))).join(''), si = pbs('blancsi'), a = S.con.p.blancsi, b = S.con.p.blancphysique;
    return tete('Examens blancs', 'Un sujet complet, dans les conditions de juin.', 'reviser') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>Avant de commencer</h2><p>Choisis un matin sans interruption. Pose ton téléphone une fois le chronomètre lancé, et rédige sur des feuilles comme le jour J.</p><p>Garde ces sujets pour le printemps, quand presque tous les chapitres sont vus. Les deux dernières semaines du <a href="#planning">planning</a> leur sont réservées.</p></section><section class="carte liste"><h2>Maths, 4 h</h2>${f(['blancmatha', 'blancmathb'])}</section><section class="carte liste"><h2>Sciences de l’ingénieur, 3 h 30</h2><p style="padding-bottom:10px">Deux parties, notées chacune sur 20 et rédigées sur des copies séparées. L’ordre est libre.</p>${f(['blancsi', 'blancphysique'])}${a && b && a.note != null && b.note != null ? `<p style="padding-top:10px">Ta moyenne pour l’écrit, avec la partie SI qui compte double : <b>${nb((2 * a.best + b.best) / 3, 1)}/20</b>.</p>` : ''}<p class="petit gris" style="padding-top:8px">Au bac, la note finale compte l’écrit de SI pour 50 %, l’écrit de physique pour 25 % et la partie pratique pour 25 %. Source : ${ext(...si.src)}.</p></section><section class="carte liste"><h2>Philosophie, 4 h</h2>${f(['blancphilo'])}</section></div>
<div class="pile"><section class="carte"><h2>Sujets officiels de 2026</h2><p>Pour un second entraînement, ou pour finir. L’appli n’a pas trouvé de corrigé officiel.</p><h3>Maths</h3><ul>${OFFICIELS.map(o => `<li>${ext(o[3].split('#')[0], 'Sujet ' + o[0])}</li>`).join('')}</ul><h3>Sciences de l’ingénieur</h3><ul>${Object.values(SUJ).map(o => `<li>${ext(o[2], 'Sujet ' + o[0])}, ${o[1]}</li>`).join('')}</ul></section><section class="carte"><h2>Après la copie</h2><p>Le lendemain, reprends seulement les questions perdues. Chaque critère non coché se range dans ton <a href="#carnet">carnet d’erreurs</a>.</p></section></div></div></main>`;
  },
  mescours() {
    const integ = PRETS.filter(K => K.src.includes('coursp')), m = U.mm || 'p', z = U.edit != null ? S.cours[U.edit] : null, B = U.br || { c: z ? z.c : '', t: z ? z.t : '', x: z ? z.x : '' }, mat = z && !U.mm ? chap(z.c).mat : m;
    const plein = S.cours.length >= MAXC && !z;
    return tete('Mes cours', 'Dépose ton cours et garde-le à côté de celui de l’appli.', 'reviser') + `<main><div class="deux"><section class="carte"><h2>${z ? 'Modifier ce cours' : 'Déposer un cours'}</h2><h3>Matière</h3><div class="rang">${Object.entries(PROGRAMMES).map(([k, p]) => puce('mcm', k, p.nom, k === mat)).join('')}</div><label class="champ">${mat === 'p' ? 'Notion' : 'Chapitre'}<select id="mcc">${CHAPITRES.filter(c => c.mat === mat).map(c => `<option value="${c.id}"${c.id === B.c ? ' selected' : ''}>${c.nom}</option>`).join('')}</select></label><label class="champ">Titre<input id="mct" maxlength="100" autocomplete="off" value="${esc(B.t)}" placeholder="Par exemple : cours du 12 janvier"></label><label class="champ">Texte du cours<textarea id="mcx" rows="10" maxlength="${MAXT}" placeholder="Colle ou écris ton cours ici">${esc(B.x)}</textarea></label><label class="champ">Ou ouvre un fichier texte<input type="file" id="mcf" accept=".txt,.md,text/plain" data-c="mcf"></label>${U.err ? `<p class="orange" role="alert"><b>${U.err}</b></p>` : ''}${plein ? '<p class="orange">Tu as atteint 60 cours. Supprime-en un pour en ajouter.</p>' : ''}<div class="rang">${bt('mcok', z ? 'Enregistrer les changements' : 'Ajouter ce cours').replace('data-a', plein ? 'disabled data-a' : 'data-a')}${z ? bt('mcann', 'Annuler', '', 'b2') : ''}</div>${U.ok ? '<p class="vert" role="status"><b>C’est rangé.</b> Tu le retrouves ici et sur la page du chapitre.</p>' : ''}<p class="petit gris">Ton cours reste sur cet appareil. Il part seulement dans le fichier que tu enregistres toi-même avec tes progrès.</p></section>
<div class="pile"><section class="carte liste"><h2>Mes cours déposés</h2>${S.cours.length ? S.cours.map((c, i) => lien('moncours-' + (i + 1), esc(c.t) || chap(c.c).nom, PROGRAMMES[chap(c.c).mat].nom + ', ' + chap(c.c).nom + '. Déposé le ' + jm(c.d))).join('') : '<p style="padding-bottom:10px">Aucun pour l’instant.</p>'}</section>
<section class="carte"><h2>En faire une fiche et des questions</h2><p>L’appli garde ton cours, mais elle ne l’analyse pas. C’est Claude qui le fait, dans ton projet :</p><p><b>1.</b> Ouvre ton cours, puis touche « Copier pour Claude ».<br><b>2.</b> Colle le message dans ton projet « revision bac ».<br><b>3.</b> Claude compare avec les sources officielles et te propose une fiche. Tu la relis avant l’ajout.<br><b>4.</b> La mise à jour arrive dans <a href="#parametres">Paramètres</a>.</p><p>Pour un PDF, un Word ou des photos, envoie directement le fichier dans le projet.</p></section>
<section class="carte liste"><h2>Déjà dans l’appli, d’après tes cours</h2>${integ.map(K => lien(K.slug, K.nom, 'Auteurs et exemples vus en classe, signalés')).join('')}${lien('methode', CH.p18.nom, 'Barème du paragraphe donné en classe')}</section></div></div></main>`;
  },
  moncours(n) {
    const c = S.cours[n - 1], K = CH[c.c];
    return tete(esc(c.t) || chap(c.c).nom, 'Mon cours, ' + PROGRAMMES[chap(c.c).mat].nom.toLowerCase() + ', déposé le ' + jm(c.d), 'mes-cours') + `<main><div class="lecture"><section class="carte">${c.x.split(/\n\s*\n/).map(p => `<p style="overflow-wrap:anywhere">${esc(p).replace(/\n/g, '<br>')}</p>`).join('')}</section><section class="carte"><h2>En faire une fiche</h2><p>Copie ce message, puis colle-le dans ton projet « revision bac ».</p><div class="rang">${bt('mccop', 'Copier pour Claude', n - 1)}</div>${U.cop ? `<p role="status">${U.cop}</p>` : ''}</section><section class="carte liste">${lien(K.slug, 'Le cours de l’appli : ' + K.nom, 'En cas de différence, demande à ton professeur')}</section><div class="rang">${bt('mcmod', 'Modifier', n - 1, 'b2')}${bt('mcsup', U.sup ? 'Oui, supprimer ce cours' : 'Supprimer', n - 1, 'b2')}</div></div></main>`;
  },
  coursCon() {
    return tete('Cours pour le concours', 'Des fiches courtes, et les chapitres du bac utiles.', 'concours') + `<main><div class="deux">${CON.COURS.map(([t, l]) => `<section class="carte liste"><h2>${t}</h2>${l.map(lienFiche).join('')}</section>`).join('')}</div><section class="carte"><h2>À ne pas réviser pour ce concours</h2><p>Les fonctions sinus et cosinus et le calcul intégral en maths, l’innovation, la communication et les charges sur un ouvrage en SI. Ils restent au programme du bac.</p><p class="petit gris">D’après le ${ext(...CON.src.prog)}, que le site présente pour 2027. Vérifie-le sur le site avant l’épreuve. Le découpage en fiches est celui de l’appli.</p></section></main>`;
  },
  ficheCon(id) { const f = CON.FICHES[id]; return tete(f.t, 'Fiche du concours', 'concours-cours') + `<main><div class="lecture">${f.b.map(bloc).join('')}<section class="carte liste"><h2>S’entraîner sur ce thème</h2>${CON.SERIES.filter(e => id === 'qcm' || e.fiches.includes(id)).map(e => lien('concours-serie-' + e.id, 'Vrai ou faux : ' + e.t.toLowerCase(), '16 affirmations')).join('')}${CON.PB.filter(p => p.fiches.includes(id)).map(p => lien('concours-pb-' + p.id, p.t, 'Problème, ' + p.min + ' minutes')).join('')}</section><p class="petit gris">Fiche rédigée pour l’appli. Notions vérifiables dans le ${ext(...CON.src.prog)}.</p></div></main>`; },
  annalesCon() {
    return tete('Sujets officiels', 'Avec leurs corrigés, sur le site du concours', 'concours') + `<main><div class="lecture"><section class="carte"><p>Commence par une partie d’une heure. Garde l’année la plus récente pour un concours blanc complet, en mars ou avril.</p></section><section class="carte liste">${CON.ANNALES.map(a => { const x = (S.con.a[a.an] || []).filter(v => v != null); return lien('concours-annale-' + a.an, 'Concours ' + a.an, x.length ? pl(x.length, 'partie notée', 'parties notées') : a.vieux ? 'Ancien format : maths 2 h, SI 1 h' : 'Format actuel : trois parties d’une heure'); }).join('')}</section><p class="petit gris">Source : ${ext(...CON.src.ann)}. Ces sujets ne peuvent pas être recopiés : l’appli ouvre le document officiel.</p></div></main>`;
  },
  annale(an) {
    const a = CON.ANNALES.find(a => a.an === an), r = 'concours-annale-' + an, x = S.con.a[an] || [], P = a.vieux ? ['Maths, 2 h', '', 'Sciences de l’ingénieur, 1 h'] : ['Vrai ou faux de maths, 1 h', 'Maths, 1 h', 'Sciences de l’ingénieur, 1 h'];
    return tete('Concours ' + an, a.vieux ? 'Ancien format, en deux parties' : 'Trois parties d’une heure, sur 40 points chacune', 'concours-annales') + `<main><div class="lecture">${chrono(r, 60, a.vieux ? [120, 180] : [180])}${a.calc ? '<p class="piege"><b>Attention.</b> Cette année-là, la calculatrice était autorisée. Elle ne le sera pas en 2027 : essaie sans, et garde les fractions quand le calcul est trop long.</p>' : ''}${P.map((t, i) => t ? `<section class="carte"><h2>${t}</h2><p class="gris">${a.th[i]}</p><p>${ext(a.s + '#page=' + a.p[i], 'Ouvrir le sujet, page ' + a.p[i])}</p><p>${ext(a.c[i], 'Ouvrir le corrigé officiel')} <span class="petit gris">(après avoir terminé)</span></p><div class="rang"><label>Ma note${a.vieux ? '' : ' sur 40'} <input type="text" inputmode="decimal" id="an${i}" value="${x[i] != null ? nb(x[i], 2) : ''}" style="width:90px;min-height:44px;padding:6px 10px;border:1px solid var(--bleu);border-radius:6px;background:var(--carte);color:inherit;font:inherit"></label>${bt('anote', 'Enregistrer', an + ',' + i, 'b2')}</div>${x[i] != null ? '<p class="petit">Note enregistrée ✓</p>' : ''}</section>` : '').join('')}${revoirCon(a.rev)}<p class="petit gris">Le lien ouvre un PDF officiel et demande une connexion. Si la page ne s’affiche pas toute seule, cherche son numéro.</p></div></main>`;
  },
  bilan(K) {
    const { COMP } = K, S = etat(K), b = exoBac(K), k = Object.keys(COMP), vus = k.filter(s => S.stat[s] && S.stat[s][1]), tx = s => S.stat[s][0] / S.stat[s][1], bas = vus.filter(s => tx(s) < .8).sort((a, b) => tx(a) - tx(b)), ok = estValide(K.id), axes = k.filter(s => vus.includes(s) || K.QUESTIONS.some(q => q.s === s));
    return tete(ok ? 'Chapitre validé, bravo' : 'Ton bilan ' + K.sur, ok ? 'Tu peux passer aux problèmes plus difficiles.' : 'Deux étapes pour valider le chapitre', K.slug) + `<main><div class="lecture">${etapes(K, 3)}<section class="carte"><p><b>${S.qcm.best >= SEUIL_QCM ? '✓' : '○'} QCM :</b> ${S.qcm.n ? 'meilleur score ' + S.qcm.best + ' sur 10' : 'pas encore fait'} <span class="gris">(il faut ${SEUIL_QCM})</span></p><p><b>${bestExo(K, b.id) >= SEUIL_EXO ? '✓' : '○'} DS type :</b> ${bestExo(K, b.id) ? 'meilleure note ' + nb(bestExo(K, b.id)) + '/20' : 'pas encore fait'} <span class="gris">(il faut ${SEUIL_EXO})</span></p><div><a class="bt" href="#${etapeChap(K).r}">Continuer</a></div></section>
<section class="carte"><h2>À approfondir</h2>${bas.length ? aRevoir(K, bas.slice(0, 4)) : vus.length ? '<p>Aucun point faible repéré dans tes réponses. Entretiens avec un exercice plus difficile.</p>' : '<p>Fais un premier QCM : l’appli te dira quoi revoir.</p>'}</section>
<section class="carte liste"><h2>Ta maîtrise, notion par notion</h2>${radar(axes.map(s => [COMP[s][0], S.stat[s] && S.stat[s][1] ? Math.round(100 * tx(s)) : 0]), 'Réponses justes par notion')}${legRadar}${axes.map((s, i) => `<div class="ligne"><span><b>${i + 1}. ${COMP[s][0]}</b></span><b>${S.stat[s] && S.stat[s][1] ? S.stat[s][0] + ' sur ' + S.stat[s][1] : '<span class="gris">à tester</span>'}</b></div>`).join('')}<p class="petit gris" style="padding-top:10px">Calculé avec toutes tes réponses aux questions du chapitre.</p></section></div></main>`;
  },
  carnet() {
    const en = S.carnet.filter(f => f.et < 3).sort((a, b) => a.due < b.due ? -1 : 1), ok = S.carnet.length - en.length, d = dues().length, cpt = {}; en.forEach(f => { const n = FAUTES[f.m][f.t]; cpt[n] = (cpt[n] || 0) + f.n; }); const top = Object.entries(cpt).sort((a, b) => b[1] - a[1]);
    const premier = top[0] && en.find(f => FAUTES[f.m][f.t] === top[0][0]);
    return tete(ok ? pl(ok, 'faute corrigée', 'fautes corrigées') + ', continue' : 'Carnet d’erreurs', d ? pl(d, 'faute') + ' à reprendre aujourd’hui' : 'Rien à reprendre aujourd’hui') + `<main><div class="deux"><div class="pile">${d ? `<section class="carte"><p>Une question par faute, différente de celle que tu as manquée.</p><div><a class="bt" href="#carnet-revoir">Reprendre maintenant</a></div></section>` : ''}<section class="carte"><h2>Tes fautes en cours</h2>${top.length ? top.map(([n, k]) => `<div><div class="rang" style="justify-content:space-between"><span>${n}</span><b>${k}</b></div><div style="height:9px;background:var(--fin)"><div style="height:100%;width:${Math.round(100 * k / top[0][1])}%;background:var(--orange)"></div></div></div>`).join('') + `<p><b>Ta priorité :</b> ${premier.s ? compDe(premier)[2] : 'relis la correction de ton professeur, puis refais l’exercice sans regarder.'}</p>` : '<p>Aucune faute en cours. Une réponse fausse au QCM ou une ligne non cochée dans un exercice arrivera ici.</p>'}</section>
${en.length ? `<section class="carte" style="gap:0">${en.map(f => `<div class="semaine"><b>${FAUTES[f.m][f.t]}</b><span class="gris petit">${PROGRAMMES[f.m].nom}${f.s ? ', ' + compDe(f)[0].toLowerCase() : ''}</span>${f.x ? `<span>${T(f.x)}</span>` : ''}<span class="petit ${f.et ? 'vert' : 'orange'}">${f.et ? pl(f.et, 'réussite') + ' sur 3, revient ' : 'Revient '}${f.due <= jour() ? 'aujourd’hui' : 'le ' + jjm(f.due)}</span></div>`).join('')}</section>` : ''}</div>
<div class="pile"><section class="carte"><h2>Ajoute une faute de ta copie</h2><p>Pour un devoir rendu, note ce qui t’a coûté des points.</p><div class="rang">${['m', 'p', 's'].map(m => puce('fm', m, { m: 'Maths', p: 'Philo', s: 'SI et physique' }[m], (U.fm || 'm') === m)).join('')}</div><label class="champ">Type de faute<select id="ft">${Object.entries(FAUTES[U.fm || 'm']).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label><label class="champ">Ce que le professeur a relevé<textarea id="fx" rows="3" maxlength="300"></textarea></label><div>${bt('fajout', 'Ranger cette faute')}</div>${U.ok ? '<p class="vert" role="status"><b>C’est rangé.</b> Elle reviendra demain.</p>' : ''}</section><section class="carte"><h2>Quand une faute sort-elle du carnet ?</h2><p>Après trois réussites de suite. Elle revient le lendemain, puis 3 jours et 7 jours plus tard. Si tu te trompes, elle repart au lendemain.</p></section></div></div></main>`;
  },
  revoir() {
    if (U.f == null) { const f = dues()[0]; if (!f) return tete('C’est fait pour aujourd’hui', 'Tes fautes reviendront au bon moment.', 'carnet') + `<main><div class="lecture"><section class="carte"><p>${U.fini ? pl(U.fini, 'faute reprise', 'fautes reprises') + '. ' : ''}Revenir plusieurs fois sur une erreur, à quelques jours d’écart, c’est ce qui la fait disparaître.</p><div><a class="bt" href="#accueil">Retour à l’accueil</a></div></section></div></main>`; U.f = S.carnet.indexOf(f); U.q = questionPour(f); U.rep = null; U.auto = null; if (U.q) U.or = melange(U.q.o.map((_, i) => i)); }
    const f = S.carnet[U.f], q = U.q, h = tete('Reprends une faute', FAUTES[f.m][f.t], 'carnet');
    const suite = ok => f.et >= 3 ? 'Troisième réussite de suite : cette faute est corrigée.' : ok ? 'Encore ' + pl(3 - f.et, 'réussite') + ' et elle est corrigée. Elle reviendra le ' + jjm(f.due) + '.' : 'Elle reviendra demain, avec une autre question.';
    if (!q) return h + `<main><div class="lecture"><section class="carte">${f.x ? `<p>${T(f.x)}</p>` : ''}<p>Refais sur papier un exercice du même type dans ton cours, sans regarder la correction. Cette fois, as-tu évité la faute ?</p>${U.auto == null ? `<div class="rang">${bt('auto', 'Oui, sans aide', 1)}${bt('auto', 'Pas encore', 0, 'b2')}</div>` : `<div class="retourq ${U.auto ? 'oui' : 'non'}"><p>${suite(U.auto)}</p></div>${bt('fsuiv', 'Continuer')}`}</section></div></main>`;
    const ok = U.rep != null && U.or[U.rep] === 0;
    return h + `<main><div class="lecture"><section class="carte" style="font-size:17px">${blocTexte(q.q)}</section>${choix(q, U.or, U.rep, 'frep')}${U.rep != null ? correction(CH[f.c], q, ok, suite(false), suite(true)) + bt('fsuiv', 'Continuer') : ''}</div></main>`;
  },
  controle() {
    const m = U.cm || 'm', ch = CHAPITRES.filter(c => c.mat === m && S.vus[c.id]), sel = U.cs || [], av = ctrlAVenir(), ap = S.ctrl.filter(c => c.d <= jour()).sort((a, b) => a.d < b.d ? 1 : -1);
    return tete('J’ai un contrôle le…', 'L’appli répartit le travail jusqu’à la veille.', 'accueil') + `<main>${av.length ? edt() : ''}<div class="deux"><section class="carte"><h2>Nouveau contrôle</h2><div class="rang">${Object.entries(PROGRAMMES).map(([k, p]) => puce('cm', k, p.nom, k === m)).join('')}</div><label class="champ">Date du contrôle<input type="date" id="cd" min="${plus(jour(), 1)}" value="${U.cd || ''}"></label><div><b>Chapitres</b>${ch.map(c => `<label class="coche"><input type="checkbox" data-c="cs" data-v="${c.id}"${sel.includes(c.id) ? ' checked' : ''}><span>${c.nom}</span></label>`).join('') || '<p>Aucun chapitre coché dans cette matière.</p>'}</div><p class="petit">Il en manque un ? <a href="#chapitres">Coche-le dans tes chapitres vus</a>.</p>${U.err ? `<p class="orange" role="alert"><b>${U.err}</b></p>` : ''}<div>${bt('cajout', 'Préparer mes séances')}</div></section>
<div class="pile">${av.map(c => { const i = S.ctrl.indexOf(c), t = repartit(c), f = t.filter(x => x.fait).length; return `<section class="carte" style="gap:0"><h2>${PROGRAMMES[c.m].nom}, ${jjm(c.d)}</h2><p class="gris" style="padding:4px 0 10px">${quand(c.d)[0].toUpperCase() + quand(c.d).slice(1)}. ${pl(f, 'séance faite', 'séances faites')} sur ${t.length}.${c.court ? ' Peu de temps : on garde l’essentiel.' : ''}</p><details data-d="c${i}"${U['hc' + i] ? ' open' : ''}><summary>Cocher les séances faites</summary><div style="gap:0">${t.map(x => `<label class="coche"><input type="checkbox" data-c="cf" data-v="${i},${x.id}"${x.fait ? ' checked' : ''}><span>${x.r ? `<a href="#${x.r}">${x.nom}</a>` : x.nom}<br><span class="petit gris">${x.fait ? 'Fait' : (x.d === jour() ? 'Aujourd’hui' : jjm(x.d)[0].toUpperCase() + jjm(x.d).slice(1)) + ', ' + x.min + ' min'}</span></span></label>`).join('')}</div></details><div style="padding-top:10px">${bt('csup', U.sup === i ? 'Confirmer la suppression' : 'Supprimer ce contrôle', i, 'b2')}</div></section>`; }).join('') || '<section class="carte"><h2>Tes prochains contrôles</h2><p>Aucun pour l’instant. Les séances apparaîtront ici. Si tu en manques une, le reste se répartit sur les jours suivants.</p></section>'}
${ap.map(c => { const i = S.ctrl.indexOf(c); return `<section class="carte"><h2>${PROGRAMMES[c.m].nom}, ${jjm(c.d)}</h2>${c.note != null ? `<p>Ta note : <b>${nb(c.note, 2)}/20</b></p>` : `<label class="champ">Ta note sur 20<input id="n${i}" inputmode="decimal" autocomplete="off"></label><div>${bt('cnote', 'Enregistrer la note', i)}</div>`}<p>Range aussi les fautes relevées par ton professeur dans le <a href="#carnet">carnet d’erreurs</a>.</p></section>`; }).join('')}</div></div></main>`;
  },
  planning() {
    const p = S.plan, P = planning(), n = P.aFaire.length; let s = P.sem.filter(x => x.l.length);
    if (S.ecole.c.length) { const f = {}, q = {}; Object.entries(seancesPlan()).forEach(([d, l]) => l.forEach(x => { if ((q[x.id] = (q[x.id] || 0) + x.n) === MIN_CHAP) (f[lundiDe(d)] = f[lundiDe(d)] || []).push(chap(x.id)); })); s = Object.keys(f).sort().map(d => ({ d, f: plus(d, 6), l: f[d] })); } // même ordre que la grille
    const bilan = !p.jours.length ? ['non', 'Choisis au moins un jour.'] : P.trop.length ? ['non', `Ça ne tient pas encore : il resterait ${pl(P.trop.length, 'chapitre')} fin mai. Ajoute un jour ou allonge tes séances. Sinon, commence par les chapitres où tu fais le plus de fautes.`] : P.tard.length ? ['non', `${pl(P.tard.length, 'chapitre utile', 'chapitres utiles')} au concours ne ${P.tard.length > 1 ? 'tiennent' : 'tient'} pas avant le 28 avril : ${P.tard.map(c => c.nom).join(', ')}. Ajoute un jour ou allonge tes séances.`] : ['oui', n ? `Tes ${pl(n, 'chapitre')} à revoir tiennent : tu finis le ${jm(P.fin)}.` : 'Tous tes chapitres cochés sont revus.'];
    return tete('Planning jusqu’aux épreuves', 'Il se recalcule chaque jour à partir de ce qui reste.', 'accueil') + `<main>${edt()}<div class="deux"><div class="pile"><section class="carte"><h2>Quels jours es-tu disponible ?</h2><div class="rang">${[1, 2, 3, 4, 5, 6, 0].map(j => puce('pj', j, SEM[j].slice(0, 3), p.jours.includes(j), SEM[j])).join('')}</div>${p.jours.length ? `<h3>À quelle heure commences-tu ?</h3>${S.ecole.c.length ? '<p class="petit gris">Laisse vide pour un horaire automatique, après tes cours.</p>' : ''}<div class="rang">${[1, 2, 3, 4, 5, 6, 0].filter(j => p.jours.includes(j)).map(j => `<label class="champ heure">${SEM[j][0].toUpperCase() + SEM[j].slice(1)}<input type="time" data-c="ph" data-v="${j}" value="${S.ecole.c.length ? S.plan.h[j] || '' : heureJ(j)}"></label>`).join('')}</div>` : ''}<h3>Durée d’une séance</h3><div class="rang">${[10, 25, 45, 60].map(d => puce('pd', d, d + ' min', p.duree === d)).join('')}</div><label class="coche" style="border:0;padding:0"><input type="checkbox" data-c="geipi"${p.geipi ? ' checked' : ''}><span>Je m’inscris au concours Geipi Polytech <span class="petit gris">(les notions utiles sont placées avant le 28 avril)</span></span></label></section>
<section class="carte"><div class="retourq ${bilan[0]}" role="status"><p><b>${bilan[1]}</b></p></div><p>Compte environ ${MIN_CHAP} minutes par chapitre : c’est une estimation, à ajuster. Tu disposes de ${P.parSem} minutes par semaine.</p>${P.venir.length ? `<p>${pl(P.venir.length, 'chapitre')} pas encore ${P.venir.length > 1 ? 'vus' : 'vu'} en classe ${P.venir.length > 1 ? 'entreront' : 'entrera'} dans le planning quand tu les <a href="#chapitres">cocheras</a>. Pour tout revoir avant juin, il faudra en moyenne ${P.besoin} minutes par semaine.</p>` : ''}<p>Une semaine ratée ? Rien ne s’empile : le travail se répartit sur les semaines qui restent.</p></section>
<section class="carte" style="gap:0"><h2 style="padding-bottom:8px">Les dates à retenir</h2>${['geipi', 'philo', 'spe'].map(k => `<div class="semaine"><b>${EPREUVES[k].nom}, ${k === 'spe' ? '16 et 17 juin' : jm(EPREUVES[k].d)}</b><span class="gris">${EPREUVES[k].det}${k === 'geipi' ? ', si tu t’inscris' : ''}</span></div>`).join('')}<p class="petit gris" style="padding-top:8px">Sources : ${ext(EPREUVES.src, 'calendrier officiel des écrits 2027')} ; ${ext(EPREUVES.geipi.src, 'site du concours')}. Les maths expertes n’ont pas d’épreuve en juin : elles se préparent avec tes contrôles.</p></section></div>
<section class="carte"><h2>Vue d’ensemble</h2><details data-d="tout"${U.htout ? ' open' : ''}><summary>Quel chapitre finir chaque semaine ?</summary><div style="gap:0">${s.map(x => `<div class="semaine"><b>Du ${jm(x.d)} au ${jm(x.f)}</b>${x.l.map(c => `<div><span>${CH[c.id] ? `<a href="#${CH[c.id].slug}">${c.nom}</a>` : c.nom} <span class="petit gris">${PROGRAMMES[c.mat].nom}</span></span>${CH[c.id] ? '' : bt('revu', 'Revu', c.id, 'b2')}</div>`).join('')}</div>`).join('') || '<p style="padding:12px 0">Rien à placer pour l’instant.</p>'}<div class="semaine"><b>Du ${jm(FIN_PLAN)} au ${jm(plus(EPREUVES.philo.d, -1))}</b><span><a href="#blancs">Bacs blancs</a> et fautes du carnet</span></div><p class="petit gris">Pour les chapitres sans cours dans l’appli, travaille avec ton cours du lycée, puis touche « Revu ». Un chapitre qui a son cours ici sort du planning quand il est validé.</p>${Object.keys(S.revu).length ? `<p style="padding-top:8px">${bt('revu0', 'Remettre les chapitres revus', '', 'b2')}</p>` : ''}</div></details></section></div></main>`;
  },
  parametres() {
    const coche = (k, t, d) => `<label class="coche"><input type="checkbox" data-c="reg" data-v="${k}"${G[k] ? ' checked' : ''}><span>${t}${d ? `<br><span class="petit gris">${d}</span>` : ''}</span></label>`, m = MAJ.etat;
    const etat = m === 'dispo' ? `<div class="retourq oui" role="status"><p><b>La version ${esc(MAJ.v)} est disponible.</b></p>${MAJ.n.length ? '<ul>' + MAJ.n.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : ''}<div>${bt('installe', U.inst ? 'Installation…' : 'Installer la mise à jour')}</div></div>` : m ? `<p role="status">${{ ajour: '<b class="vert">Tu as la dernière version.</b>', reseau: 'Impossible de vérifier : il faut une connexion à Internet. L’appli continue de marcher.', local: 'Cette copie de l’appli ne se met pas à jour toute seule. Le bouton marchera dans la version ouverte depuis son adresse web.', attente: 'La nouvelle version est en cours de mise en ligne. Réessaie dans quelques minutes.' }[m]}</p>` : '';
    return tete('Paramètres', 'Pour cet appareil', 'accueil') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>Mise à jour</h2><p>Version ${VER}, du ${jm(VERSIONS[0][1])} ${VERSIONS[0][1].slice(0, 4)}.</p>${etat}${m === 'dispo' ? '' : `<div>${bt('cherche', 'Mise à jour')}</div>`}${HORS ? '<p><b class="vert">Prête hors connexion ✓</b></p>' : ''}<p class="petit gris">Tes progrès sont gardés : ils sont rangés à part de l’appli.${WEB ? ' Une nouvelle version s’installe aussi toute seule, à l’ouverture suivante.' : ''}</p><details><summary>Nouveautés</summary><div>${VERSIONS.map(v => `<div><b>Version ${v[0]}</b><ul>${v[2].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></details></section>
<section class="carte"><h2>Affichage</h2><h3>Thème</h3><div class="rang">${[['auto', 'Automatique'], ['clair', 'Clair'], ['sombre', 'Sombre']].map(([k, t]) => puce('theme', k, t, G.theme === k)).join('')}</div><p class="petit gris">« Automatique » suit le réglage de l’appareil.</p><label><b>Luminosité de l’appli : <span id="vlum">${G.lum}</span> %</b><input type="range" data-r="lum" min="40" max="100" step="5" value="${G.lum}"></label><p class="petit gris">Assombrit l’appli seulement. Pour l’écran entier, utilise le réglage de l’appareil.</p><h3>Taille du texte</h3><div class="rang">${[[90, 'Petite'], [100, 'Normale'], [115, 'Grande'], [130, 'Très grande']].map(([k, t]) => puce('taille', k, t, G.taille === k)).join('')}</div><div>${coche('con', 'Contraste renforcé', 'Textes gris et bordures plus marqués')}${coche('anim', 'Animations')}</div></section></div>
<div class="pile"><section class="carte"><h2>Son</h2><div>${coche('son', 'Sons des réponses', 'Réponse juste, réponse fausse, fin d’un QCM ou d’un exercice')}</div>${G.son ? `<label><b>Volume : <span id="vvol">${G.vol}</span> %</b><input type="range" data-r="vol" min="5" max="100" step="5" value="${G.vol}"></label><div class="rang">${bt('essai', 'Essayer : juste', 'juste', 'b2')}${bt('essai', 'Essayer : faux', 'faux', 'b2')}</div>` : ''}${navigator.vibrate && matchMedia('(pointer:coarse)').matches ? `<div>${coche('vib', 'Vibrations')}</div>` : ''}</section>
<section class="carte"><h2>Révision</h2><h3>Exigence pour valider un chapitre</h3><div class="rang">${puce('exi', 0, 'Normale : 8/10 et 14/20', !S.exi)}${puce('exi', 1, 'Élevée : 9/10 et 16/20', S.exi)}</div><p class="petit gris">Score au QCM, puis note au DS type.</p>${navigator.wakeLock ? `<div>${coche('eveil', 'Garder l’écran allumé pendant un exercice', 'Utile quand tu rédiges sur papier. Consomme plus de batterie.')}</div>` : ''}</section>
<section class="carte liste">${lien('planning', 'Mes jours et la durée des séances', S.plan.jours.length + ' jours par semaine, ' + S.plan.duree + ' minutes')}${lien('chapitres', 'Mes chapitres vus en classe', Object.keys(S.vus).length + ' cochés')}${lien('transfert', 'Sauvegarder ou transférer mes progrès', S.sauv ? 'Dernier fichier : ' + jm(S.sauv) : 'Aucun fichier enregistré')}</section>
${lienVisite()}
<section class="carte"><h2>Remettre à zéro</h2><div class="rang">${bt('regdef', 'Réglages d’origine', '', 'b2')}${bt('efface', U.eff ? 'Oui, tout effacer' : 'Effacer mes progrès', '', 'b2')}</div>${U.eff === 1 ? '<p class="piege" role="alert"><b>C’est définitif sur cet appareil.</b> Enregistre d’abord un fichier si tu veux pouvoir revenir en arrière.</p>' : ''}${U.fait ? `<p role="status">${U.fait}</p>` : ''}</section>
<section class="carte"><h2>À propos</h2><p>Cours, exercices et corrections rédigés pour l’appli à partir des programmes officiels. Ils n’ont pas été relus par un professeur : en cas de doute, c’est ton cours qui compte.</p><p>Tes progrès et tes réglages restent sur cet appareil.</p></section></div></div></main>`;
  },
  progres() {
    const v = CHAPITRES.filter(c => estValide(c.id)).length, x = PRETS.filter(K => commence(K) || S.vus[K.id]), ici0 = chapSuivant().mat; // matière en cours, ouverte d’avance
    return tete(v ? pl(v, 'chapitre validé', 'chapitres validés') + ', continue' : 'Tes progrès', 'Objectif : plus de 16.') + `<main><div class="deux"><section class="carte liste"><h2>Où j’en suis</h2>${radar(Object.entries(PROGRAMMES).map(([k, p]) => [p.nom, matiere(k)]), 'Maîtrise par matière')}${legRadar}${Object.entries(PROGRAMMES).map(([k, p], i) => { const c = CHAPITRES.filter(c => c.mat === k), n = c.filter(c => estValide(c.id)).length; return `<div class="ligne"><span><b>${i + 1}. ${p.nom}</b><small>${c.filter(c => S.vus[c.id]).length} vus sur ${c.length}${n ? ', ' + pl(n, 'validé') : ''}</small></span><b>${matiere(k)} %</b></div>`; }).join('')}</section><div class="pile"><section class="carte liste"><h2>Et au bac ?</h2>${lien('note-bac', 'Ma note du bac', (r => r.moy == null ? 'Tes notes, les coefficients, et ce qu’il te faut' : 'Moyenne pour l’instant : ' + nb(r.moy, 2) + ' sur 20')(bilanN()))}</section><section class="carte liste"><h2>Chapitre par chapitre</h2>${Object.entries(PROGRAMMES).map(([k, p]) => { const l0 = x.filter(K => K.mat === k), l = l0.length > 2 ? l0 : PRETS.filter(K => K.mat === k && (l0.includes(K) || PRETS.filter(Q => Q.mat === k && !l0.includes(Q)).indexOf(K) < 3 - l0.length)), n = l.filter(K => estValide(K.id)).length; return `<details class="grp"${k === ici0 || U['h' + k] ? ' open' : ''} data-d="${k}"><summary>${p.nom} <span class="gris petit">${pl(l0.length, 'chapitre')}${n ? ', ' + pl(n, 'validé') : ''}</span></summary><div>${radar(l.map(K => [K.nom, maitrise(K)]), 'Maîtrise en ' + p.nom.toLowerCase())}${l.map((K, i) => lien(K.slug + '-bilan', (i + 1) + '. ' + K.nom, maitrise(K) + ' %' + (commence(K) ? ' : ' + pl(lecturesFaites(K), 'leçon lue', 'leçons lues') + ' sur ' + K.LECONS.length + ', QCM ' + etat(K).qcm.best + '/10, DS ' + nb(bestExo(K, exoBac(K).id)) + '/20' : l0.includes(K) ? ', à commencer' : ', pas encore vu en classe'))).join('')}</div></details>`; }).join('')}<p class="petit gris" style="padding-top:10px">Un chapitre compte ses leçons lues (25 %), ton meilleur QCM (35 %) et ta meilleure note au DS type (40 %).</p></section><section class="carte liste"><h2>Mon suivi</h2>${lien('carnet', 'Carnet d’erreurs', pl(S.carnet.filter(f => f.et >= 3).length, 'faute corrigée', 'fautes corrigées') + ', ' + S.carnet.filter(f => f.et < 3).length + ' en cours')}${lien('transfert', 'Transférer ou sauvegarder mes progrès', S.sauv ? 'Dernier fichier : ' + jm(S.sauv) :  'Aucun fichier enregistré')}${lien('parametres', 'Paramètres', 'Mise à jour, thème, son, texte')}</section></div></div></main>`;
  },
  transfert() {
    const i = U.imp, r = o => `${o.maj ? jm(iso(new Date(o.maj))) + ' à ' + String(new Date(o.maj).getHours()).padStart(2, '0') + ' h ' + String(new Date(o.maj).getMinutes()).padStart(2, '0') : 'aucun progrès'}<br>${pl(PRETS.reduce((n, K) => n + Object.keys(etat(K, o).lec).length, 0), 'leçon lue', 'leçons lues')}, ${pl(PRETS.reduce((n, K) => n + etat(K, o).qcm.n, 0), 'QCM terminé', 'QCM terminés')}<br>${pl(o.carnet.length, 'faute')} au carnet`;
    return tete('Transfère tes progrès', 'D’un appareil à l’autre, sans compte.', 'accueil') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>1. Enregistre le fichier</h2><p>Sur l’appareil où tu as travaillé.</p><div>${bt('exp', 'Enregistrer mes progrès')}</div>${U.exp ? `<p role="status"><b>${U.exp}</b></p>` : ''}<details><summary>Le fichier ne s’enregistre pas ?</summary><div><p>Copie ce texte, envoie-le-toi, puis colle-le sur l’autre appareil.</p><div>${bt('copier', 'Copier mes progrès', '', 'b2')}</div>${U.cop ? `<p role="status">${U.cop}</p>` : ''}</div></details></section><section class="carte"><h2>2. Passe-le sur l’autre appareil</h2><p>Envoie-le-toi par mail, ou copie-le avec un câble ou une clé USB.</p></section></div>
<section class="carte"><h2>3. Ouvre-le là-bas</h2><label class="champ">Fichier de progrès<input type="file" id="fichier" accept=".json,application/json" data-c="fic"></label><details><summary>Coller le texte copié</summary><div><label class="champ">Texte des progrès<textarea id="colle" rows="3"></textarea></label><div>${bt('coller', 'Lire ce texte', '', 'b2')}</div></div></details>${U.ierr ? `<p class="orange" role="alert"><b>${U.ierr}</b></p>` : ''}${i ? `<div class="rang" style="align-items:stretch"><p class="def" style="flex:1 1 200px;display:block"><b>Cet appareil</b><br>${r(S)}</p><p class="def" style="flex:1 1 200px;display:block"><b>Le fichier</b><br>${r(i)}</p></div>${S.maj && i.maj < S.maj ? '<p class="piege"><b>Attention :</b> ce fichier est plus ancien. Tu perdrais tes derniers progrès.</p>' : ''}<p>Le fichier remplacera les progrès de cet appareil.</p><div class="rang">${bt('exp', 'Garder une copie avant', '', 'b2')}${bt('remplacer', 'Remplacer par le fichier')}</div>` : ''}${U.fait ? '<p class="vert" role="status"><b>C’est fait.</b> Tu reprends là où tu t’étais arrêté.</p>' : ''}<p class="petit gris">Tes progrès restent sur ton appareil, rien n’est envoyé en ligne. Effacer les données du navigateur peut les effacer : garde un fichier récent.</p></section></div></main>`;
  }
};
const repSu = i => !!S.rep[i] && S.rep[i][0] >= 3;
// Cinq repères : d’abord ceux ratés, puis les nouveaux dans l’ordre, puis ceux à consolider
const serieRep = () => { const l = REPERES.map((_, i) => i + 1), v = i => S.rep[i]; return [...l.filter(i => v(i) && !v(i)[0]), ...l.filter(i => v(i) && v(i)[0] && !repSu(i)).slice(0, 2), ...l.filter(i => !v(i)), ...l.filter(i => v(i) && v(i)[0] && !repSu(i)).slice(2), ...l.filter(repSu).sort((a, b) => v(a)[1] - v(b)[1])].slice(0, 5); };
function questionsRep(l) {
  const tous = [...new Set(REPERES.flatMap(r => r[1].map(d => d[0])))], q = [];
  // termes trop proches pour être proposés ensemble
  const PROCHES = ['En acte,Réel,En fait,Concret,Immédiat,Intuitif', 'En puissance,Possible,Contingent,Relatif,Accidentel', 'Abstrait,Idéal,Concept,Théorie,Formel', 'Convaincre,Preuve,Savoir,Vrai,Certain,Conclusion', 'Individu,Singulier,Privé,Subjectif,Particulier', 'Objectif,Absolu,Universel,Légitime,Essentiel,Nécessaire,Fondement', 'En droit,Légal,Légitime,Obligation,Fondement', 'Cause,Origine,Expliquer,Hypothèse,Principe', 'Image,Exemple,Ressemblance,Analogie,Métaphore', 'Médiat,Discursif', 'Croire,Probable,Hypothèse', 'Contrainte,Nécessaire', 'Public,Intersubjectif,Général,Universel', 'Conséquence,Conclusion', 'Matériel,Concret'].map(x => x.split(','));
  const proche = (a, b) => PROCHES.some(p => p.includes(a) && p.includes(b));
  l.forEach(n => { const D = REPERES[n - 1][1], k = Math.floor(Math.random() * D.length), e = melange(REPERES[n - 1][5])[0], memes = D.map(d => d[0]);
    const o = [D[k][0], ...memes.filter((_, i) => i !== k)]; o.push(...melange(tous.filter(t => !memes.includes(t) && !proche(t, D[k][0]))).slice(0, Math.max(0, 4 - o.length)));
    const p = [memes[e[1]], ...memes.filter((_, i) => i !== e[1])];
    q.push({ n, t: 1, q: D[k][1], o, or: melange(o.map((_, i) => i)), r: null }, { n, t: 0, q: e[0], o: p, or: p.map((_, i) => i).sort((a, b) => memes.indexOf(p[a]) - memes.indexOf(p[b])), r: null }); });
  return { i: 0, q: [...melange(q.filter(x => x.t)), ...melange(q.filter(x => !x.t))] };
}
// Maîtrise d’un chapitre, de 0 à 100 : leçons lues 25, meilleur QCM 35, meilleure note au DS type 40
const maitrise = K => Math.round(25 * lecturesFaites(K) / K.LECONS.length + 3.5 * etat(K).qcm.best + 2 * bestExo(K, exoBac(K).id));
const matiere = k => { const l = PRETS.filter(K => K.mat === k && (commence(K) || S.vus[K.id])); return l.length ? Math.round(l.reduce((a, K) => a + maitrise(K), 0) / l.length) : 0; };
// Diagramme radar : une branche par élément [nom, valeur de 0 à 100] ; les numéros renvoient à la liste placée dessous
function radar(l, titre) {
  const n = l.length, P = (i, v) => { const a = 2 * Math.PI * i / n - Math.PI / 2; return (150 + v * 1.12 * Math.cos(a)).toFixed(1) + ' ' + (140 + v * 1.12 * Math.sin(a)).toFixed(1); }, tour = v => 'M' + l.map((_, i) => P(i, v)).join('L') + 'Z';
  return `<svg class="radar" viewBox="0 0 300 280" role="img" aria-label="${esc(titre + ' : ' + l.map(([t, v]) => t + ' ' + v + ' %').join(', '))}">${[25, 50, 75, 100].map(v => `<path d="${tour(v)}" class="toile"/>`).join('')}<path d="${l.map((_, i) => 'M150 140L' + P(i, 100)).join('')}" class="toile"/><path d="${tour(80)}" class="vise"/><path d="${'M' + l.map(([, v], i) => P(i, v)).join('L') + 'Z'}" class="aire"/>${l.map(([, v], i) => { const [x, y] = P(i, v).split(' '), [a, b] = P(i, 113).split(' '); return `<circle cx="${x}" cy="${y}" r="4"${v >= 80 ? ' class="ok"' : ''}/><text x="${a}" y="${+b + 5}">${i + 1}</text>`; }).join('')}</svg>`;
}
const legRadar = '<p class="petit gris">Plus la surface bleue est grande, plus tu maîtrises. Le trait pointillé est l’objectif : 80 %.</p>';
function barre(k, nom) { const c = CHAPITRES.filter(c => c.mat === k), n = c.filter(x => S.vus[x.id]).length, v = c.filter(x => estValide(x.id)).length; return `<a class="mat" href="#chapitres"><div><b>${nom}</b><span class="gris petit">${n} vus sur ${c.length}${v ? ', ' + pl(v, 'validé') : ''}</span></div><div class="barre" aria-hidden="true">${c.map(x => `<i class="${etatChap(x)}"></i>`).join('')}</div></a>`; }
const aRevoir = ({ COMP, slug }, l) => '<ul>' + l.map(s => `<li><b>${COMP[s][0]}.</b> ${COMP[s][2]} <a href="#${slug}-cours-${COMP[s][1]}">Revoir la leçon ${COMP[s][1]}</a></li>`).join('') + '</ul>';
const correction = ({ COMP, slug }, q, ok, ko, bien) => `<div class="retourq ${ok ? 'oui' : 'non'}" aria-live="polite"><p><b>${ok ? 'Exact, bien vu.' : 'Pas encore. La réponse juste est encadrée en vert.'}</b></p><p>${T(q.e)}</p>${ok ? (bien ? `<p>${bien}</p>` : '') : `<p>${ko}</p>`}<p><b>Pour progresser :</b> ${COMP[q.s][2]} <a href="#${slug}-cours-${COMP[q.s][1]}">Leçon ${COMP[q.s][1]}</a></p></div>`;

// ---------- Actions ----------
let AEDITER = null; // cours à rouvrir en modification
const A = {
  dom(v) { act.dom[v] = !act.dom[v]; maj('dominos'); }, pas() { act.sn++; maj('seuil'); }, pas0() { act.sn = 0; maj('seuil'); }, her() { act.hn++; maj('heron'); }, her0() { act.hn = 0; maj('heron'); },
  clas(v) { const [i, j] = v.split(',').map(Number), n = +location.hash.split('-')[1]; U.cl[i] = j; sonne(REPERES[n - 1][5][i][1] === j ? 'juste' : 'faux'); },
  srep(v) { const z = U.se, q = z.q[z.i]; if (q.r != null) return; q.r = q.or[v]; const x = S.rep[q.n] = S.rep[q.n] || [0, 0]; x[1]++; x[0] = q.r === 0 ? x[0] + 1 : 0; sonne(q.r === 0 ? 'juste' : 'faux'); sauver(); },
  ssuiv() { U.se.i++; if (U.se.i >= U.se.q.length) { sonne('fin'); effort('', 5); sauver(); } scrollTo(0, 0); }, serie() { U.se = null; scrollTo(0, 0); },
  hdeb(v) { const [r, m] = v.split(','); S.con.h = { r, f: Date.now() + m * 6e4 }; sauver(); }, hfin() { S.con.h = null; sauver(); },
  sdeb(id) { S.con.z = { id, rep: {}, fini: 0 }; const r = 'concours-serie-' + id; if (S.con.h && S.con.h.r === r) S.con.h = null; sauver(); scrollTo(0, 0); },
  srepc(v) { const [k, w] = v.split(','), z = S.con.z; if (!z || z.fini) return; z.rep[k] = +w; sauver(); },
  sfin() { const z = S.con.z; if (!z || z.fini) return; const e = CON.SERIES.find(e => e.id === z.id), b = noteSerie(e, z.rep), x = S.con.s[z.id] || [0, 0]; z.fini = 1; effort('ser-' + z.id, e.min); S.con.s[z.id] = [Math.max(x[0], b.pts), x[1] + 1]; if (S.con.h && S.con.h.r === 'concours-serie-' + z.id) S.con.h = null; e.ex.forEach((q, i) => { if (q.a.some((a, j) => { const v = z.rep[i + '-' + j]; return v != null && v !== 2 && v !== a[1]; })) ajouteFaute('m', 'cou', '', 'Concours, vrai ou faux « ' + e.t + ' », exercice ' + (i + 1)); }); sonne('fin'); sauver(); scrollTo(0, 0); },
  pvoir(v) { const [id, i] = v.split(','), E = S.con.p, x = E[id] = E[id] || { g: {}, vu: {}, note: null, best: 0, d: '' }; x.vu[i] = 1; sauver(); },
  pnoter(id) { const e = pbs(id), x = S.con.p[id], prem = x.note == null; x.note = totalPb(e, x); x.best = Math.max(x.best || 0, x.note); x.d = jour(); sonne('fin'); effort('pb-' + id, e.min); if (S.con.h && S.con.h.r === adr(e)) S.con.h = null; if (prem && e.g !== 'challenge') { const m = {}; e.q.forEach((q, i) => q.g.forEach((g, j) => { if (!x.g[i + '-' + j]) m[g[2]] = m[g[2]] || g[1]; })); Object.entries(m).forEach(([t, c]) => ajouteFaute(e.m, t, '', ((e.g === 'blanc' ? 'Bac blanc' : 'Concours') + ', « ' + e.t + ' » : ' + c.replace(/[$`*\\]/g, '')).slice(0, 300))); } sauver(); },
  prefaire(id) { const x = S.con.p[id]; x.g = {}; x.vu = {}; x.note = null; sauver(); scrollTo(0, 0); },
  anote(v) { const [an, i] = v.split(',').map(Number), a = CON.ANNALES.find(a => a.an === an), n = parseFloat($('an' + i).value.replace(',', '.')); if (n >= 0 && n <= (a.vieux ? 100 : 40)) { (S.con.a[an] = S.con.a[an] || [null, null, null])[i] = n; sauver(); } },
  mcm(v) { U.br = { c: '', t: $('mct').value, x: $('mcx').value }; U.mm = v; U.ok = 0; },
  mcok() { const x = $('mcx').value.trim(), t = $('mct').value.trim(), c = $('mcc').value; U.br = { c, t, x }; U.ok = 0; if (x.length < 20) { U.err = 'Colle d’abord le texte de ton cours.'; return; } U.err = ''; const o = { c, t, x: x.slice(0, MAXT), d: jour() }; if (U.edit != null) S.cours[U.edit] = { ...o, d: S.cours[U.edit].d }; else S.cours.push(o); U.edit = null; U.mm = chap(c).mat; U.br = null; U.ok = 1; sauver(); },
  mcann() { U.edit = null; U.br = null; U.err = ''; },
  mcmod(v) { AEDITER = +v; location.hash = 'mes-cours'; return true; },
  mcsup(v) { if (!U.sup) { U.sup = 1; return; } S.cours.splice(+v, 1); sauver(); location.hash = 'mes-cours'; return true; },
  async mccop(v) { const c = S.cours[v], k = chap(c.c); try { await navigator.clipboard.writeText('Voici mon cours pour l’appli Révision Bac.\nMatière : ' + PROGRAMMES[k.mat].nom + '\nChapitre : ' + k.nom + (c.t ? '\nTitre : ' + c.t : '') + '\n\nPrépare une fiche, des questions et leurs corrections à partir de ce cours. Compare avec les sources officielles. S’il y a une différence, montre-moi les deux versions. Ne recopie pas mon cours : inspire-t’en. Étiquette le contenu « Mon cours » et attends ma validation avant de l’ajouter à l’appli.\n\n' + c.x); U.cop = '<b class="vert">C’est copié.</b> Colle-le dans ton projet.'; } catch (e) { U.cop = 'La copie est bloquée par ce navigateur. Sélectionne le texte à la main.'; } },
  mat(v) { U.mat = v; }, verif(v) { U.rep = +v; sonne(U.or[v] === 0 ? 'juste' : 'faux'); },
  theme(v) { regle('theme', v); }, taille(v) { regle('taille', +v); }, essai(v) { sonne(v); }, exi(v) { S.exi = +v; seuils(); sauver(); },
  regdef() { Object.assign(G, { theme: 'auto', lum: 100, taille: 100, con: 0, anim: 1, son: 1, vol: 40, vib: 0, eveil: 0 }); regle('son', 1); U.fait = 'Les réglages d’origine sont remis.'; },
  efface() { if (!U.eff) { U.eff = 1; return; } S = neuf(); seuils(); try { localStorage.removeItem(CLE); } catch (e) { } U.eff = 0; U.fait = 'Les progrès de cet appareil sont effacés.'; },
  async cherche() { MAJ.etat = ''; await cherche(); },
  async installe() { // on télécharge d’abord, puis on recharge : les progrès ne sont pas touchés
    try { const r = await fetch('./', { cache: 'reload' }), t = await r.clone().text(); if (!r.ok || !t.includes('VERSIONS = [\n  [\'' + MAJ.v + "'")) { MAJ.etat = 'attente'; return; }
      if (window.caches) for (const n of await caches.keys()) if (n.startsWith('revision-bac')) await (await caches.open(n)).put('./', r.clone());
      const w = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (w) w.update().catch(() => { });
      location.reload(); return true; } catch (e) { MAJ.etat = 'reseau'; } },
  pasact(v) { const [z, k, d] = v.split(','); act[k] = d[0] === '=' ? +d.slice(1) : act[k] + +d; maj(z); },
  lancer(v) { const T = act.tirs; if (v === '0') T.length = 0; else for (let i = 0; i < +v; i++) T.push(Math.random() < .5 ? 1 : 0); maj('pieces'); },
  lu(v) { const [n, r] = v.split(','), K = ici(); etat(K).lec[n] = 1; effort('lu-' + K.id + '-' + n, K.LECONS[n - 1].min); S.der = K.id; sauver(); location.hash = r; return true; },
  qdeb() {
    const K = ici(), E = etat(K), P = E.posees, { QUESTIONS, COMP } = K, k = Object.keys(COMP), dej = new Set(), noy = K.noyau || k, reste = k.filter(x => !noy.includes(x));
    const prend = s => { const q = melange(QUESTIONS.filter(q => q.s === s && !dej.has(q.id))).sort((a, b) => (P[a.id] || 0) - (P[b.id] || 0))[0]; if (q && dej.size < 10) dej.add(q.id); };
    (noy.length <= 10 ? noy : melange(noy)).forEach(prend); if (reste.length) melange(reste).forEach(prend); for (let i = 0; i < 9 && dej.size < 10; i++) melange(k).forEach(prend);
    const l = [...dej].map(i => QUESTIONS[i]).sort((a, b) => k.indexOf(a.s) - k.indexOf(b.s)); E.qz = { ids: l.map(q => q.id), or: l.map(q => melange(q.o.map((_, i) => i))), rep: [], i: 0 }; S.der = K.id; sauver(); scrollTo(0, 0);
  },
  qrep(v) { const K = ici(), z = etat(K).qz; if (z.rep[z.i] != null) return; z.rep[z.i] = +v; const q = K.QUESTIONS[z.ids[z.i]], ok = z.or[z.i][v] === 0; compte(K, q, ok); sonne(ok ? 'juste' : 'faux'); if (!ok) ajouteFaute(K.mat, q.t, q.s, '', K.id).u.push(q.id); sauver(); },
  qsuiv() { const E = etat(ici()), z = E.qz; z.i++; if (z.i >= z.ids.length) { sonne('fin'); effort('', 10); E.qcm.n++; E.qcm.best = Math.max(E.qcm.best, z.rep.filter((r, k) => z.or[k][r] === 0).length); } sauver(); scrollTo(0, 0); },
  voir(v) { const [id, i] = v.split(','), K = ici(), E = etat(K).exo, x = E[id] = E[id] || { g: {}, vu: {}, note: null, best: 0, d: '' }; x.vu[i] = 1; S.der = K.id; sauver(); },
  noter(id) {
    const K = ici(), e = exo(K, id), x = etat(K).exo[id], prem = x.note == null; x.note = e.q.reduce((s, q, i) => s + q.g.reduce((a, g, j) => a + (x.g[i + '-' + j] ? g[0] : 0), 0), 0); x.best = Math.max(x.best || 0, x.note); x.d = jour(); sonne('fin'); effort('exo-' + K.id + '-' + id, e.min); if (S.con.h && S.con.h.r === K.slug + '-exo-' + id) S.con.h = null;
    if (prem) { const m = {}; e.q.forEach((q, i) => q.g.forEach((g, j) => { if (!x.g[i + '-' + j]) { const k = g[2] + '|' + (q.s || K.types[g[2]]); (m[k] = m[k] || []).push(g[1]); } })); Object.entries(m).forEach(([k, l]) => { const [t, s] = k.split('|'); ajouteFaute(K.mat, t, s, ('Non coché dans « ' + e.t + ' » : ' + l[0]).slice(0, 300), K.id); }); } sauver();
  },
  refaire(id) { const x = etat(ici()).exo[id]; x.g = {}; x.vu = {}; x.note = null; sauver(); scrollTo(0, 0); },
  frep(v) { if (U.rep != null) return; U.rep = +v; const f = S.carnet[U.f], ok = U.or[v] === 0; f.u.push(U.q.id); compte(CH[f.c], U.q, ok); sonne(ok ? 'juste' : 'faux'); repondFaute(f, ok); U.fini = (U.fini || 0) + 1; effort('', 2); sauver(); },
  auto(v) { U.auto = +v; repondFaute(S.carnet[U.f], !!+v); U.fini = (U.fini || 0) + 1; effort('', 2); sauver(); },
  fsuiv() { U.f = null; scrollTo(0, 0); },
  fm(v) { U.fm = v; U.ok = 0; },
  fajout() { const m = U.fm || 'm', t = $('ft').value, x = $('fx').value.trim().replace(/[$`*]/g, ''); ajouteFaute(m, t, m === 'm' ? TYPES[t][1] : '', x, m === 'm' ? 'm5' : ''); U.ok = 1; sauver(); },
  cm(v) { U.cd = $('cd').value; U.cm = v; U.cs = []; U.err = ''; },
  cajout() { const d = U.cd = $('cd').value, m = U.cm || 'm', cs = U.cs || []; if (!estDate(d) || d <= jour()) { U.err = 'Choisis une date à partir de demain.'; return; } if (!cs.length) { U.err = 'Coche au moins un chapitre.'; return; } S.ctrl.push({ m, d, ch: cs, f: {}, court: ecart(jour(), d) <= 2 ? 1 : 0, note: null }); U.err = ''; U.cs = []; U.cd = ''; sauver(); },
  csup(v) { if (U.sup === +v) { S.ctrl.splice(+v, 1); U.sup = null; sauver(); } else U.sup = +v; },
  cnote(v) { const n = parseFloat($('n' + v).value.replace(',', '.')); if (n >= 0 && n <= 20) { S.ctrl[v].note = n; sauver(); } },
  sem(v) { U.sem = Math.max(0, (U.sem || 0) + +v); },
  pj(v) { const j = S.plan.jours; S.plan.jours = j.includes(+v) ? j.filter(x => x !== +v) : [...j, +v]; S.plan.ok = 1; sauver(); }, pd(v) { S.plan.duree = +v; S.plan.ok = 1; sauver(); },
  revu(v) { S.revu[v] = jour(); sauver(); }, revu0() { S.revu = {}; sauver(); },
  async exp() {
    const nom = 'revision-bac-' + jour() + '.json', data = JSON.stringify(S, null, 1); let ok = false;
    try { const c = window.claude && window.claude.use ? await window.claude.use('downloads') : null; if (c) { await c.save({ filename: nom, data }); ok = true; } else if (!(window.claude && window.claude.use)) { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.href = u; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5e3); ok = true; } } catch (e) { }
    if (ok) { S.sauv = jour(); const m = S.maj; sauver(); S.maj = m; try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { } }
    U.exp = ok ? 'Fichier prêt : ' + nom : 'Le fichier n’a pas pu être enregistré. Utilise « Copier mes progrès » juste en dessous.';
  },
  async copier() { try { await navigator.clipboard.writeText(JSON.stringify(S)); U.cop = 'C’est copié.'; } catch (e) { U.cop = 'La copie est bloquée par ce navigateur.'; } },
  coller() { lire($('colle').value); },
  remplacer() { const s = U.imp; if (!s) return; const m = s.maj; S = s; seuils(); sauver(); if (m) S.maj = m; try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { } U.imp = null; U.fait = 1; }
};
function lire(t) { U.fait = 0; U.imp = null; U.ierr = ''; let o = null; try { o = propre(JSON.parse(t)); } catch (e) { } if (o) U.imp = o; else U.ierr = 'Ce n’est pas un fichier de progrès de Révision Bac.'; }
const C = {
  reg(v, on) { regle(v, on ? 1 : 0); if (v === 'son' && on) sonne('juste'); },
  vu(v, on) { if (on) S.vus[v] = 1; else delete S.vus[v]; sauver(); },
  crit(v, on) { const [id, k] = v.split(','), x = etat(ici()).exo[id]; if (on) x.g[k] = 1; else delete x.g[k]; sauver(); },
  pcrit(v, on) { const [id, k] = v.split(','), x = S.con.p[id]; if (on) x.g[k] = 1; else delete x.g[k]; sauver(); },
  cs(v, on) { U.cd = $('cd').value; U.cs = (U.cs || []).filter(x => x !== v); if (on) U.cs.push(v); },
  cf(v, on) { const [i, k] = v.split(','); if (on) S.ctrl[i].f[k] = jour(); else delete S.ctrl[i].f[k]; sauver(); },
  ph(v, on, el) { if (!el.value) { delete S.plan.h[v]; sauver(); } else if (/^\d\d:\d\d$/.test(el.value)) { S.plan.h[v] = el.value; S.plan.ok = 1; sauver(); } },
  geipi(v, on) { S.plan.geipi = on ? 1 : 0; S.plan.ok = 1; sauver(); },
  async mcf(v, on, el) { const f = el.files[0], b = { c: $('mcc').value, t: $('mct').value, x: $('mcx').value }; if (!f) return; const t = await f.text(); if (/\u0000|\ufffd/.test(t.slice(0, 2000))) { U.br = b; U.err = 'Ce fichier n’est pas du texte. Envoie-le plutôt dans ton projet.'; return; } U.err = t.length > MAXT ? 'Le texte est long : seuls les 40 000 premiers caractères sont gardés.' : ''; U.br = { ...b, t: b.t || f.name.replace(/\.\w+$/, '').slice(0, 100), x: t.slice(0, MAXT) }; },
  async fic(v, on, el) { const f = el.files[0]; if (f) lire(await f.text()); }
};

Object.assign(V, VO, VE, VM, VB, VD, VR, VQ, VP, VV); Object.assign(A, AO, AE, AM, AB, AD, AR, AP, AV); chargeV(); Object.assign(C, CE, CB, CD, CQ);

// ---------- Navigation ----------
const racine = $('app');
function maj(n) { const z = racine.querySelector(`[data-act="${n}"]`); if (z) { const f = document.activeElement, a = f && f.dataset ? f.dataset.a : '', v = f && f.dataset ? f.dataset.v : ''; z.innerHTML = ACT[n](); if (a) { const b = [...z.querySelectorAll('[data-a]')].find(b => b.dataset.a === a && b.dataset.v === v) || z.querySelector('[data-a]'); if (b) b.focus({ preventScroll: true }); } } return true; }
const ici = () => { const p = location.hash.slice(1).split('-')[0]; return Object.hasOwn(PAR_SLUG, p) ? PAR_SLUG[p] : null; }; // chapitre ouvert
function ecran() {
  const r = location.hash.slice(1) || 'accueil', K = ici(); let m;
  if (K) {
    const x = r.slice(K.slug.length + 1);
    if ((m = /^cours-(\d+)$/.exec(x)) && K.LECONS[m[1] - 1]) return ['reviser', () => V.lecon(K, +m[1])];
    if ((m = /^exo-([a-z0-9]+)$/.exec(x)) && exo(K, m[1])) return ['reviser', () => V.exo(K, m[1])];
    if (x === 'demos' && demosDe(K.id).length) return ['cours', () => V.demos(K)];
    if (x === 'modele' && MOD[K.id]) return ['reviser', () => V.modele(K)];
    return ['reviser', () => V[x === 'fiches' ? 'fichesCh' : ['qcm', 'exos', 'bilan', 'resume', 'podcast', 'infographie', 'veille', 'premiere'].includes(x) ? x : 'chapitre'](K)];
  }
  if ((m = /^repere-(\d+)$/.exec(r)) && REPERES[m[1] - 1]) return ['reviser', () => V.repere(+m[1])];
  if ((m = /^concours-serie-([a-z]+)$/.exec(r)) && CON.SERIES.some(e => e.id === m[1])) return ['reviser', () => V.serieCon(m[1])];
  if ((m = /^(concours-pb|challenge|blanc)-([a-z]+)$/.exec(r)) && PBS.some(e => e.id === m[2] && e.g === m[1])) return ['reviser', () => V.probleme(m[2])];
  if ((m = /^moncours-(\d+)$/.exec(r)) && S.cours[m[1] - 1]) return ['reviser', () => V.moncours(+m[1])];
  if ((m = /^concours-fiche-([a-z]+)$/.exec(r)) && Object.hasOwn(CON.FICHES, m[1])) return ['reviser', () => V.ficheCon(m[1])];
  if ((m = /^concours-annale-(\d{4})$/.exec(r)) && CON.ANNALES.some(a => a.an === +m[1])) return ['reviser', () => V.annale(+m[1])];
  if ((m = /^demo-([a-z]+)$/.exec(r)) && Object.hasOwn(DEM, m[1])) return ['reviser', () => V.demo(DEM[m[1]])];
  if ((m = /^grand-oral-([a-z0-9]+)$/.exec(r)) && goQ(m[1]) && goQ(m[1]).t.trim()) return ['reviser', () => V.simuGo(m[1])];
  const p = { visite: ['parametres', 'visite'], 'visite-qcm': ['parametres', 'visiteQcm'], premieres: ['reviser', 'premieres'], recherche: ['reviser', 'recherche'], veilles: ['reviser', 'veilles'], organiser: ['accueil', 'organiser'], demonstrations: ['cours', 'demosTout'], 'demos-test': ['reviser', 'demosTest'], faibles: ['reviser', 'faibles'], calcul: ['reviser', 'calcul'], 'grand-oral': ['reviser', 'grandOral'], 'note-bac': ['progres', 'noteBac'], echeances: ['accueil', 'echeances'], concours: ['reviser', 'concours'], 'concours-cours': ['reviser', 'coursCon'], 'concours-annales': ['reviser', 'annalesCon'], challenges: ['reviser', 'challenges'], blancs: ['reviser', 'blancs'], quiz: ['reviser', 'quiz'], lycee: ['accueil', 'lycee'], modeles: ['reviser', 'modeles'], fiches: ['reviser', 'fiches'], resumes: ['reviser', 'resumes'], podcasts: ['reviser', 'podcasts'], infographies: ['reviser', 'infographies'], objectif: ['accueil', 'objectif'], 'mes-cours': ['reviser', 'mescours'], reperes: ['reviser', 'reperes'], 'reperes-serie': ['reviser', 'serie'], 'carnet-revoir': ['carnet', 'revoir'], chapitres: ['reviser', 'chapitres'], controle: ['accueil', 'controle'], planning: ['accueil', 'planning'], parametres: ['parametres', 'parametres'], transfert: ['progres', 'transfert'] }[r] || (NAV.some(n => n[0] === r) ? [r, r] : ['accueil', 'accueil']);
  return [p[0], V[p[1]]];
}
// Une formule plus large que son cadre défile seule. Les autres gardent leur retour à la ligne.
function longues() {
  const l = [...racine.querySelectorAll('.math')]; l.forEach(e => { if (e.classList.contains('long')) { e.classList.remove('long'); e.removeAttribute('tabindex'); } });
  l.filter(e => { const c = e.closest('p,li,td,button,div,summary,h2,h3') || racine, b = e.getBoundingClientRect(), k = c.getBoundingClientRect(); return b.width && b.right > k.right + 1; }).forEach(e => { e.classList.add('long'); if (!e.closest('button,a')) e.tabIndex = 0; });
}
function dessine(neuve) {
  const [n, f] = ecran(), a = document.activeElement, cle = !neuve && a && racine.contains(a) ? [a.dataset.a || a.dataset.c, a.dataset.v, a.id] : null;
  racine.innerHTML = `<div class="app">${f()}${garde ? '' : '<p class="piege" role="alert" style="margin:0 16px"><b>Attention :</b> ce navigateur ne garde pas tes progrès. Enregistre un fichier avant de fermer.</p>'}</div>${nav(n)}`;
  longues();
  const h = racine.querySelector('h1'); document.title = 'Révision Bac : ' + h.textContent;
  if (neuve) { scrollTo(0, 0); h.focus({ preventScroll: true }); }
  else if (cle) { const b = (cle[2] && $(cle[2])) || [...racine.querySelectorAll('[data-a],[data-c]')].find(e => (e.dataset.a || e.dataset.c) === cle[0] && e.dataset.v === cle[1] && !e.disabled) || racine.querySelector('.retourq') || h; if (!b.matches('button,input,a,select,textarea,h1')) b.tabIndex = -1; b.focus({ preventScroll: true }); }
  suitV(neuve);
}
racine.addEventListener('click', async e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const r = await A[b.dataset.a](b.dataset.v); if (r !== true && !['dom', 'pas', 'pas0', 'her', 'her0', 'pasact', 'lancer'].includes(b.dataset.a)) dessine(); });
racine.addEventListener('change', async e => { const b = e.target.closest('[data-c]'); if (!b) return; await C[b.dataset.c](b.dataset.v, b.checked, b); dessine(); });
racine.addEventListener('input', e => { const r = e.target.dataset.r; if (r) { regle(r, +e.target.value); $('v' + r).textContent = e.target.value; return; } const k = e.target.dataset.i; if (!k) return; act[k] = Math.round(e.target.value * 100) / 100; const z = e.target.closest('[data-act]'), n = z.dataset.act, t = document.createElement('div'); t.innerHTML = ACT[n](); // on garde le curseur en place pendant le glissement
  z.querySelector('svg').replaceWith(t.querySelector('svg')); z.querySelector('label b').replaceWith(t.querySelector('label b')); const p = z.querySelectorAll('p'), q = t.querySelectorAll('p'); p.forEach((x, i) => x.replaceWith(q[i])); });
racine.addEventListener('toggle', longues, true); addEventListener('resize', longues); if (document.fonts) document.fonts.ready.then(longues);
racine.addEventListener('toggle', e => { const d = e.target.dataset && e.target.dataset.d; if (d != null) U['h' + d] = e.target.open; }, true);
addEventListener('hashchange', () => { MO.joue = 0; MO.id = ''; Object.keys(U).forEach(k => delete U[k]); if (AEDITER != null) { if (S.cours[AEDITER]) U.edit = AEDITER; AEDITER = null; } dessine(true); eveille(); });
applique(); dessine(true);
if (WEB) { verifHors(); setTimeout(() => verifHors(), 15000); } if (WEB) cherche(true).then(() => { if (MAJ.etat === 'dispo' && /^#?(accueil)?$/.test(location.hash)) dessine(); else if (MAJ.etat === 'ajour') MAJ.etat = ''; });
