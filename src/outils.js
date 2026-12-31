// Réviser autrement : quiz, fiches à répétition espacée, résumés, podcasts, infographies, et objectif du jour
// Tout vient des leçons de l’appli : rien n’est ajouté au cours.

// ---------- Fiches ----------
const DELF = [1, 3, 7, 16, 35, 80], NEUVES = 10, TYF = { d: 'Définition', f: 'Formule ou propriété', a: 'Auteur' };
const cleF = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const net = s => s.replace(/[.\s]+$/, '');
const majus = s => s[0].toUpperCase() + s.slice(1);
let FCH = null, FID = null; // fiches par chapitre, et par identifiant
function fiches(c) {
  if (!FCH) {
    FCH = {}; FID = {};
    CHAPITRES.filter(x => CH[x.id]).forEach(({ id }) => {
      const K = CH[id], l = FCH[id] = [], vus = new Set();
      const pose = (t, q, r, n) => { if (vus.has(q)) return; vus.add(q); const f = { id: id + '.' + cleF(q), c: id, t, q, r, n }; l.push(f); FID[f.id] = f; };
      K.LECONS.forEach((L, i) => L.b.forEach(b => {
        const [k, x, y] = b, n = i + 1;
        if (k === 'def') pose('d', 'Donne la définition : **' + x + '**.', y, n);
        if (k === 'th') pose('f', K.mat === 's' || K.mat === 'h' ? 'Que dit la règle : **' + net(x) + '** ?' : 'Énonce : **' + net(x) + '**, avec les conditions.', y, n);
        if (k === 'tab' && !(K.mat === 'p' && (n === K.LECONS.length && id !== 'p18' || /en une ligne/.test(x)))) y.forEach(r => pose(K.mat === 'p' ? 'd' : 'f', '**' + x + '**\n' + majus(r[0]), r[1], n));
        if (k === 'aut') { const [, , nom, src, idee, , cit, exe] = b; pose('a', 'Quelle est la thèse de **' + nom + '** dans ce chapitre ?', '**' + idee + '**\n**Exemple.** ' + exe, n); if (cit) pose('a', 'Qui a écrit : « ' + cit + ' » ?', '**' + nom + '**\n' + SRC[src][0], n); }
      }));
    });
  }
  return c ? FCH[c] : FID;
}
const ouvertes = () => PRETS.filter(K => S.vus[K.id] || commence(K)); // chapitres dont les fiches peuvent sortir
const duesF = () => ouvertes().flatMap(K => fiches(K.id)).filter(f => S.fi[f.id] && S.fi[f.id][1] <= jour());
const neuvesF = () => { const n = Object.values(S.fi).filter(x => x[3] === jour()).length, l = ouvertes().map(K => fiches(K.id).filter(f => !S.fi[f.id])).filter(l => l.length), r = []; const d = chapSuivant().id; l.sort((a, b) => (b[0].c === d) - (a[0].c === d)); for (let i = 0; r.length < NEUVES - n && l.some(x => x[i]); i++) l.forEach(x => { if (x[i] && r.length < NEUVES - n) r.push(x[i]); }); return r; };
const suesF = K => fiches(K.id).filter(f => S.fi[f.id] && S.fi[f.id][0] >= 3).length;

// ---------- Objectif du jour ----------
const BUTS = [10, 20, 30, 45, 60];
const minJour = d => (S.jrs[d] || [0, 0])[0], reussi = d => !!(S.jrs[d] && S.jrs[d][1]);
// Compte des minutes de travail estimées ; une même leçon ou copie ne compte qu’une fois par jour
function effort(cle, min) {
  const d = jour(); if (S.fjr.d !== d) S.fjr = { d, k: [] }; if (cle) { if (S.fjr.k.includes(cle)) return; S.fjr.k.push(cle); }
  const x = S.jrs[d] = S.jrs[d] || [0, 0]; x[0] = Math.min(1440, Math.round((x[0] + min) * 10) / 10);
  if (!x[1] && x[0] >= S.but) { x[1] = 1; if (cle) setTimeout(() => sonne('fin'), 500); }
}
const repos = d => S.plan.ok && S.plan.jours.length > 0 && !S.plan.jours.includes(dat(d).getDay()); // jour sans séance prévue
function serieJ(fin = jour()) { let n = 0, d = reussi(fin) ? fin : plus(fin, -1); for (let i = 0; i < 400; i++, d = plus(d, -1)) { if (reussi(d)) n++; else if (!repos(d)) break; } return n; }
const recordJ = () => Object.keys(S.jrs).filter(reussi).reduce((m, d) => Math.max(m, serieJ(d)), 0);
const jauge = () => { const m = minJour(jour()), p = Math.min(100, Math.round(100 * m / S.but)); return `<div class="jauge" role="img" aria-label="${nb(m, 0)} minutes sur ${S.but}"><i style="width:${p}%"></i></div>`; };
const phraseJ = () => { const m = minJour(jour()), n = serieJ(); return reussi(jour()) ? 'Objectif atteint, bravo.' + (n > 1 ? ' ' + n + ' jours réussis de suite.' : '') : m ? 'Encore ' + pl(Math.max(1, Math.ceil(S.but - m)), 'minute') + '.' + (n ? ' Série en cours : ' + pl(n, 'jour') + '.' : '') : n ? 'Série en cours : ' + pl(n, 'jour réussi', 'jours réussis') + '.' : 'Une leçon et quelques fiches suffisent pour commencer.'; };
const carteBut = () => `<section class="carte"><div class="sr"><h2>Objectif du jour</h2><a href="#objectif">Régler</a></div>${jauge()}<p><b>${nb(minJour(jour()), 0)} min sur ${S.but}.</b> ${phraseJ()}</p></section>`;

// ---------- Quiz ----------
function tireQuiz(m, tous) {
  const l = PRETS.filter(K => (m === '*' || K.mat === m) && (tous || S.vus[K.id] || commence(K))), r = [];
  const par = m === '*' ? melange([...new Set(l.map(K => K.mat))]).map(x => melange(l.filter(K => K.mat === x))) : melange(l).map(K => [K]);
  for (let t = 0; t < 40 && r.length < 10; t++) for (const g of par) { if (r.length >= 10) break; const K = g[t % g.length]; if (!K) continue; const P = etat(K).posees, q = melange(K.QUESTIONS.filter(q => !r.some(x => x.K === K && x.q === q))).sort((a, b) => (P[a.id] || 0) - (P[b.id] || 0))[0]; if (q) r.push({ K, q, or: melange(q.o.map((_, i) => i)), r: null }); }
  return melange(r);
}

// ---------- Écoute ----------
const LEC = { k: '', l: [], i: 0, on: false, j: 0, a: null, f: '', panne: 0 };
const voixOk = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
const voixFr = () => { const l = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)); return l.find(v => v.name === G.voix) || l.find(v => /fr[-_]FR/i.test(v.lang) && /natural|google|premium|enhanced|amélie|thomas|audrey/i.test(v.name)) || l.find(v => /fr[-_]FR/i.test(v.lang)) || l[0]; };
// Une étape : [leçon, bloc à afficher, texte à lire]
function script(K) {
  const x = /^x[1-5]$/.test(K.id), D = s => parle(s, x), l = [[0, ['p', '**' + K.nom + '.** ' + majus(pl(K.LECONS.length, 'leçon')) + ', à écouter puis à revoir avec les fiches.'], K.nom + '. ' + pl(K.LECONS.length, 'leçon') + '. Écoute, puis revois avec les fiches.']];
  K.LECONS.forEach((L, i) => {
    l.push([i + 1, null, 'Leçon ' + (i + 1) + '. ' + D(L.t) + '.']);
    L.b.forEach(b => { const [k, a, c] = b; let t = '';
      if (k === 'p') { if (/```/.test(a)) return; t = D(a); } else if (k === 'def') t = 'Définition. ' + D(a) + '. ' + D(c); else if (k === 'th') t = 'À retenir. ' + D(a) + '. ' + D(c); else if (k === 'piege') t = 'Attention. ' + D(a);
      else if (k === 'meth') { if (/```/.test(c)) return; t = 'Méthode : ' + D(a) + '. ' + D(c); } else if (k === 'aut') t = b[2] + '. ' + D(b[4]) + ' ' + D(b[5]) + (b[6] ? ' Citation : ' + b[6] + '. ' : ' ') + 'Exemple. ' + D(b[7]) + (b[8] ? ' Attention. ' + D(b[8]) : '');
      else if (k === 'tab') t = D(a) + '. ' + c.map(r => D(r[0]) + ' : ' + D(r[1])).join('. ') + '.'; else return;
      l.push([i + 1, b, t]); });
  });
  l.push([K.LECONS.length, ['p', '**C’est terminé.** Teste-toi maintenant avec les fiches ou le QCM.'], 'C’est terminé. Teste-toi maintenant avec les fiches ou le Q C M.']);
  return l;
}
const dureeL = (l, K) => Math.max(1, Math.round((K && enreg(K) ? PODS[K.id].n : l.reduce((n, x) => n + x[2].length, 0) / 14) / 60 / G.vit));
// Voix enregistrée : un fichier par chapitre, valable seulement si le texte n’a pas changé depuis
const cleT = l => { let h = 5381; for (const c of l.map(x => x[2]).join('\n')) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
const enreg = K => /^http/.test(location.protocol) && !LEC.panne && G.voix !== 'appareil' && !!PODS[K.id] && PODS[K.id].h === cleT(script(K));
const voixE = () => LEC.a && LEC.k && LEC.f === LEC.k;
function rangEt() { const d = PODS[LEC.k].d, t = LEC.a.currentTime + .05; let i = 0; while (i + 1 < d.length && d[i + 1] <= t) i++; return i; }
function lisFichier() {
  const K = CH[LEC.k], P = PODS[K.id]; LEC.on = true; LEC.j++;
  if (!LEC.a) {
    const a = LEC.a = new Audio(); a.preload = 'auto';
    a.addEventListener('timeupdate', () => { if (!LEC.on || !voixE() || a.seeking) return; const i = rangEt(); if (i === LEC.i) return;
      if (i === LEC.i + 1) { effort('pod-' + LEC.k + '-' + LEC.i, (PODS[LEC.k].d[i] - PODS[LEC.k].d[i - 1]) / 60); sauver(); } LEC.i = i; if (location.hash === '#' + CH[LEC.k].slug + '-podcast') dessine(); });
    a.addEventListener('ended', () => { if (!voixE()) return; effort('pod-' + LEC.k + '-' + LEC.i, .1); sauver(); tais(); LEC.i = 0; LEC.f = ''; sonne('fin'); dessine(); });
    a.addEventListener('pause', () => { if (a.paused && LEC.on && voixE() && !a.ended) { LEC.on = false; dessine(); } }); // appel ou écouteurs retirés
    a.addEventListener('error', () => { if (LEC.f) enPanne(); });
  }
  const a = LEC.a, neuf = LEC.f !== K.id; if (neuf) { LEC.f = K.id; a.src = 'podcasts/' + K.id + '-' + P.h + '.mp3'; }
  a.playbackRate = a.defaultPlaybackRate = G.vit; if (neuf || rangEt() !== LEC.i) a.currentTime = P.d[LEC.i];
  const jet = LEC.j, q = a.play(); if (q) q.catch(e => { if (jet !== LEC.j || !LEC.on) return; if (e.name === 'NotAllowedError') { LEC.on = false; dessine(); } else enPanne(); });
  try { const s = navigator.mediaSession; s.metadata = new MediaMetadata({ title: K.nom, artist: 'Révision Bac' }); s.setActionHandler('play', () => { if (voixE() && !LEC.on) { lisFichier(); dessine(); } }); s.setActionHandler('pause', () => { tais(); dessine(); }); } catch (e) { }
}
// Fichier absent ou réseau coupé : la voix de l’appareil prend le relais au même endroit
function enPanne() { if (LEC.panne) return; const on = LEC.on; LEC.panne = 1; LEC.f = ''; tais(); if (on && voixOk()) lisSuite(); if (/-podcast$/.test(location.hash)) dessine(); }
// Phrases courtes : certains navigateurs coupent les longues lectures
const phrases = t => t.split(/\n|(?<=[.!?;:])\s+/).flatMap(s => { const r = []; while (s.length > 180) { let k = s.lastIndexOf(',', 180); if (k < 40) k = s.lastIndexOf(' ', 180); if (k < 1) k = 180; r.push(s.slice(0, k + 1)); s = s.slice(k + 1); } r.push(s); return r; }).map(s => s.trim()).filter(s => /[\p{L}\d]/u.test(s));
function tais() { LEC.on = false; LEC.j++; if (LEC.a) LEC.a.pause(); try { speechSynthesis.cancel(); } catch (e) { } }
function lisSuite() {
  const x = LEC.l[LEC.i]; if (!x) { tais(); LEC.i = 0; sonne('fin'); dessine(); return; }
  if (enreg(CH[LEC.k])) return lisFichier();
  const jet = ++LEC.j, l = phrases(x[2]), v = voixFr(); LEC.on = true; let p = 0; try { speechSynthesis.cancel(); } catch (e) { }
  const suiv = () => {
    if (jet !== LEC.j) return;
    if (p >= l.length) { effort('pod-' + LEC.k + '-' + LEC.i, x[2].length / 14 / 60); sauver(); LEC.i++; if (LEC.l[LEC.i]) { lisSuite(); if (location.hash === '#' + CH[LEC.k].slug + '-podcast') dessine(); } else lisSuite(); return; }
    const u = new SpeechSynthesisUtterance(l[p++]); u.lang = 'fr-FR'; if (v) u.voice = v; u.rate = G.vit; u.onend = suiv; u.onerror = e => { if (jet === LEC.j && e.error !== 'interrupted' && e.error !== 'canceled') { tais(); U.muet = 1; dessine(); } }; LEC.u = u; speechSynthesis.speak(u);
  };
  setTimeout(suiv, 60);
}

// ---------- Écrans ----------
const ICOT = { premiere: 'M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5M12 8v4l3 2', veille: 'M6 3h12v18H6zM9 7h6M9 11h6M9 15h3M15 14v4M13 16h4', reperes: 'M12 3v18M5 7h14M5 7l-2 6h5zM19 7l-3 6h5z', 'mes-cours': 'M12 15V4M8 8l4-4 4 4M5 14v6h14v-6', challenges: 'M3 20l6-11 4 6 3-4 5 9zM9 9V4l4 2-4 2', ds: 'M5 4h14v17H5zM9 9h6M9 13h6M9 17h3', concours: 'M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 15v5M8 20h8', 'demos-test': 'M5 4h14M5 9h9M5 14h6M13 19l1-4 6-6 3 3-6 6z', faibles: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M16 4h4v4', calcul: 'M6 3h12v18H6zM9 7h6M9 12h.1M12 12h.1M15 12h.1M9 16h.1M12 16h.1M15 16h.1', 'grand-oral': 'M9 4a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6', quiz: 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.7M12 17v.1M4 4h16v16H4z', fiches: 'M7 7h13v13H7zM4 16V4h12', resumes: 'M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3', blancs: 'M5 4h14v17H5zM9 2h6v4H9zM8 11l2 2 4-4M8 17h8', podcasts: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z', infographies: 'M4 20h16M7 20v-6M12 20V6M17 20v-9', modeles: 'M4 7h16M4 17h16M9 4v6M15 14v6' };
// Rubriques rangées par intention : [adresse, nom, description, icône]
const GROUPES = [
  ['Apprendre', 'Comprendre et retenir le cours', [['cours', 'Cours', 'Toutes les leçons', 'cours'], ['premieres', 'Rappel de première', 'Les bases, sans note', 'premiere'], ['resumes', 'Résumés', 'L’essentiel à relire'], ['veilles', 'Fiche de la veille', 'Une page à imprimer', 'veille'], ['infographies', 'Infographies', 'Un chapitre d’un coup d’œil'], ['podcasts', 'Podcasts', 'Les leçons à écouter'], ['reperes', 'Repères', 'Le vocabulaire de philo', 'reperes'], ['mes-cours', 'Mes cours', 'Déposer ou relire', 'mes-cours']]],
  ['S’entraîner', 'S’exercer un peu chaque jour', [['faibles', 'Points faibles', '15 minutes ciblées'], ['fiches', 'Fiches', 'À retourner, au bon moment'], ['quiz', 'Quiz', '10 questions mêlées'], ['calcul', 'Calcul', '5 minutes sans calculatrice'], ['modeles', 'Modèles', 'Physique et SI à manipuler'], ['challenges', 'Challenges', 'Problèmes difficiles', 'challenges'], ['demos-test', 'Démonstrations', 'À rédiger, maths expertes']]],
  ['Se tester', 'Se mettre dans les conditions de l’épreuve', [['ds', 'DS type', 'Celui de ton chapitre', 'ds'], ['blancs', 'Examens blancs', 'Maths, SI, philo'], ['concours', 'Geipi Polytech', 'Le concours', 'concours'], ['grand-oral', 'Grand oral', 'Questions et simulation']]]
];
const tuile = (r, n, d, i) => `<a class="tuile" href="#${r}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICOT[i] || ICO[i]}"/></svg><b>${n}</b><small>${d}</small></a>`;
const groupes = (de, a) => { const d = duesF().length + neuvesF().length, o = DEFIS.filter(ouvert).length, re = REPERES.filter((_, i) => repSu(i + 1)).length, su = { fiches: d ? pl(d, 'fiche') + ' aujourd’hui' : '', challenges: o ? pl(o, 'ouvert') + ' sur ' + DEFIS.length : '', reperes: re ? pl(re, 'su') + ' sur 31' : '', 'mes-cours': S.cours.length ? pl(S.cours.length, 'cours déposé', 'cours déposés') : '' }; return GROUPES.slice(de, a).map(([n, s, l]) => `<section class="carte"><div><h2>${n}</h2><p class="petit gris">${s}</p></div><div class="grille">${l.map(([r, t, x, i]) => tuile(r === 'ds' ? chapSuivant().slug + '-exo-ds' : r, t, su[r] || x, i || r)).join('')}</div></section>`).join(''); };
const grilleCh = K => `<section class="carte"><h2>Réviser ce chapitre</h2><div class="grille">${tuile(K.slug + '-resume', 'Résumé', 'L’essentiel', 'resumes')}${tuile(K.slug + '-fiches', 'Fiches', suesF(K) + ' sues sur ' + fiches(K.id).length, 'fiches')}${tuile(K.slug + '-podcast', 'Podcast', 'À écouter', 'podcasts')}${tuile(K.slug + '-infographie', 'Infographie', 'D’un coup d’œil', 'infographies')}${tuile(K.slug + '-veille', 'Fiche de la veille', 'Une page à imprimer', 'veille')}</div></section>`;
const figure = K => { for (const L of K.LECONS) for (const b of L.b) if (b[0] === 'act') { let h = ''; try { h = ACT[b[1]](); } catch (e) { } const m = /<svg[\s\S]*?<\/svg>/.exec(h), t = /<h3>([\s\S]*?)<\/h3>/.exec(h); if (m) return m[0]; } return ''; };
// Bloc le plus parlant d’une leçon : la propriété ou la définition la plus courte
const cleL = L => { const t = b => b[0] === 'tab' ? b[2].flat().join('').length * .8 : b[2].length + (b[0] === 'th' && !/[=≤<]|leq|geq/.test(b[2]) ? 150 : 0), l = L.b.filter(b => ['th', 'def', 'tab'].includes(b[0])).sort((a, b) => (a[0] === 'th' ? 0 : a[0] === 'def' ? 60 : 120) + t(a) - (b[0] === 'th' ? 0 : b[0] === 'def' ? 60 : 120) - t(b)); return l[0] || L.b.find(b => b[0] === 'meth') || L.b.find(b => b[0] === 'piege'); };
const choixCh = (route, titre, desc, sous) => {
  const o = U.mat || chapSuivant().mat, l = PRETS.filter(K => K.mat === o), v = l.filter(K => S.vus[K.id]), a = l.filter(K => !S.vus[K.id]), li = K => lien(K.slug + '-' + route, K.nom, sous(K));
  return tete(titre, desc, 'reviser') + `<main><div class="rang">${Object.entries(PROGRAMMES).map(([k, p]) => puce('mat', k, p.nom, k === o)).join('')}</div>${v.length ? `<section class="carte liste"><h2>Vus en classe</h2>${v.map(li).join('')}</section>` : ''}${a.length ? `<section class="carte liste"><h2>${v.length ? 'Pas encore vus' : 'Chapitres'}</h2>${a.map(li).join('')}</section>` : ''}</main>`;
};
const VO = {
  quiz() {
    const z = U.qu, m = U.mat || '*', tous = !!U.tous;
    if (!z) { const n = PRETS.filter(K => (m === '*' || K.mat === m) && (tous || S.vus[K.id] || commence(K))).length;
      return tete('Quiz', '10 questions mêlées, corrigées une par une', 'reviser') + `<main><div class="lecture"><section class="carte"><h2>Sur quoi ?</h2><div class="rang">${puce('mat', '*', 'Tout', m === '*')}${Object.entries(PROGRAMMES).map(([k, p]) => puce('mat', k, p.nom, k === m)).join('')}</div><div class="rang">${puce('qtous', '', 'Chapitres vus ou commencés', !tous)}${puce('qtous', '1', 'Tous les chapitres', tous)}</div><p>${n ? 'Le quiz pioche dans ' + pl(n, 'chapitre') + '.' : 'Aucun chapitre vu dans cette matière. Choisis « Tous les chapitres ».'}</p><div>${n ? bt('qzdeb', 'Commencer') : ''}</div></section><p class="petit gris">Mélanger les chapitres oblige à reconnaître la bonne méthode, comme au bac. Chaque erreur va dans ton carnet.</p></div></main>`; }
    if (z.i >= z.l.length) { const bon = z.l.filter(x => x.r === 0).length, faux = z.l.filter(x => x.r !== 0), par = [...new Set(faux.map(x => x.K))];
      return tete(bon >= 8 ? 'Quiz réussi, bravo' : bon >= 5 ? 'Tu progresses, continue' : 'Un premier repérage utile', 'Quiz', 'quiz') + `<main><div class="lecture"><section class="carte"><p class="note">${bon} / ${z.l.length}</p><p>${faux.length ? 'Reprends les points ci-dessous, puis relance un quiz demain.' : 'Aucune erreur. Attaque un exercice pour aller plus loin.'}</p><div class="rang">${bt('qzdeb', 'Nouveau quiz')}<a class="bt b2" href="#reviser">Terminer</a></div></section>${par.map(K => `<section class="carte"><h2>À approfondir : ${K.nom}</h2>${aRevoir(K, [...new Set(faux.filter(x => x.K === K).map(x => x.q.s))])}</section>`).join('')}</div></main>`; }
    const x = z.l[z.i], ok = x.r === 0;
    return tete('Question ' + (z.i + 1) + ' sur ' + z.l.length, x.K.nom, 'reviser') + `<main><div class="lecture"><section class="carte" style="font-size:17px">${blocTexte(x.q.q)}</section>${choix(x.q, x.or, x.r == null ? null : x.or.indexOf(x.r), 'qzrep')}${x.r != null ? correction(x.K, x.q, ok, 'Cette faute est rangée dans ton carnet.') + bt('qzsuiv', z.i + 1 < z.l.length ? 'Question suivante' : 'Voir mon résultat') : ''}</div></main>`;
  },
  fiches() {
    if (U.fs) return VO.serieF('fiches');
    const d = duesF().length, n = neuvesF().length, o = U.mat || chapSuivant().mat, sues = Object.values(S.fi).filter(x => x[0] >= 3).length;
    return tete('Fiches', 'Formules, définitions et auteurs', 'reviser') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>Aujourd’hui</h2><p>${d || n ? [d ? '<b>' + pl(d, 'fiche') + ' à revoir</b>' : '', n ? '<b>' + pl(n, 'nouvelle fiche', 'nouvelles fiches') + '</b>' : ''].filter(Boolean).join(' et ') + '.' : 'Tout est à jour. Les prochaines fiches reviendront au bon moment.'}</p><div>${d || n ? bt('fideb', 'Commencer') : ''}</div><p class="petit gris">${pl(Object.keys(S.fi).length, 'fiche commencée', 'fiches commencées')}, ${pl(sues, 'bien sue', 'bien sues')}.</p></section><section class="carte"><h2>Comment ça marche</h2><p>Lis la question, réponds à voix haute ou sur un brouillon, puis retourne la fiche. Une fiche sue revient après ${DELF.slice(0, -1).join(', ')} puis ${DELF[DELF.length - 1]} jours. Une fiche ratée revient dans la série, puis demain.</p><p class="petit gris">Ces délais sont un choix de l’appli. Tu reçois au plus ${NEUVES} nouvelles fiches par jour, tirées des chapitres vus ou commencés.</p></section></div>
<div class="pile"><div class="rang">${Object.entries(PROGRAMMES).map(([k, p]) => puce('mat', k, p.nom, k === o)).join('')}</div><section class="carte liste"><h2>Par chapitre</h2>${PRETS.filter(K => K.mat === o).map(K => lien(K.slug + '-fiches', K.nom, suesF(K) + ' sues sur ' + fiches(K.id).length)).join('')}</section></div></div></main>`;
  },
  fichesCh(K) {
    if (U.fs) return VO.serieF(K.slug + '-fiches');
    const l = fiches(K.id), e = f => S.fi[f.id] ? S.fi[f.id][0] >= 3 ? '<b class="vert">sue</b>' : 'en cours' : 'nouvelle';
    return tete('Fiches ' + K.sur, pl(l.length, 'fiche') + ', ' + suesF(K) + ' bien sues', K.slug) + `<main><div class="lecture"><section class="carte"><p>Révise tout le chapitre d’un coup, par exemple avant un contrôle. Les moins sues sortent en premier.</p><div class="rang">${bt('fich', 'Réviser ' + Math.min(15, l.length) + ' fiches', K.id)}</div></section>${Object.entries(TYF).map(([t, n]) => { const m = l.filter(f => f.t === t); return m.length ? `<details data-d="t${t}"${U['ht' + t] ? ' open' : ''}><summary>${t === 'a' ? 'Auteurs' : t === 'd' ? 'Définitions' : 'Formules et propriétés'} (${m.length})</summary><div>${m.map(f => `<div class="def">${blocTexte(f.q)}<p class="petit gris">${e(f)}</p>${blocTexte(f.r)}</div>`).join('')}</div></details>` : ''; }).join('')}</div></main>`;
  },
  serieF(ret) {
    const z = U.fs, f = fiches()[z.l[z.i]];
    if (!f) return tete('Série terminée, bravo', 'Fiches', ret) + `<main><div class="lecture"><section class="carte"><p class="note">${z.ok} / ${z.n}</p><p>${z.ok === z.n ? 'Tout était su du premier coup.' : pl(z.n - z.ok, 'fiche revient', 'fiches reviennent') + ' bientôt. C’est normal : c’est comme ça que la mémoire se construit.'}</p><div class="rang"><a class="bt" href="#accueil">Terminer</a>${bt('fifin', 'Retour aux fiches', '', 'b2')}</div></section>${z.rat.length ? `<section class="carte liste"><h2>À relire</h2>${[...new Set(z.rat.map(i => { const g = fiches()[i]; return g.c + '-' + g.n; }))].map(x => { const [c, n] = x.split('-'), K = CH[c]; return lien(K.slug + '-cours-' + n, K.LECONS[n - 1].t, K.nom); }).join('')}</section>` : ''}</div></main>`;
    const K = CH[f.c];
    return tete('Fiche ' + (z.i + 1) + ' sur ' + z.l.length, K.nom, ret) + `<main><div class="lecture"><section class="carte fiche"><p class="petit gris">${TYF[f.t]}, leçon « ${K.LECONS[f.n - 1].t} »</p><div class="recto">${blocTexte(f.q)}</div>${z.v ? `<div class="verso" aria-live="polite">${blocTexte(f.r)}</div>` : ''}</section>${z.v ? `<p>Ta réponse était-elle la bonne ?</p><div class="trois">${bt('finot', 'Non', '0', 'b2')}${bt('finot', 'Avec effort', '1', 'b2')}${bt('finot', 'Oui', '2')}</div>` : bt('fivoir', 'Retourner la fiche')}</div></main>`;
  },
  resumes() { return choixCh('resume', 'Résumés', 'L’essentiel de chaque chapitre, à relire ou à imprimer', K => pl(K.LECONS.length, 'leçon') + ' en une page'); },
  resume(K) {
    return tete('Résumé', K.nom, K.slug) + `<main><div class="lecture resume">${K.LECONS.map((L, i) => { const l = L.b.filter(b => ['def', 'th', 'tab', 'meth', 'piege', 'aut'].includes(b[0])); return l.length ? `<section class="carte"><h2>${i + 1}. ${L.t}</h2>${l.map(b => b[0] === 'aut' ? `<p><b>${b[2]}.</b> ${T(b[4])}${b[6] ? ` <span class="gris">« ${T(b[6])} »</span>` : ''}</p>` : b[0] === 'def' ? `<p><b>${b[1]} :</b> ${T(b[2])}</p>` : bloc(b)).join('')}</section>` : ''; }).join('')}<div class="rang"><a class="bt" href="#${K.slug}-fiches">Me tester avec les fiches</a>${bt('impr', 'Imprimer', '', 'b2')}</div>${sources(K.src, K.note)}</div></main>`;
  },
  podcasts() { return choixCh('podcast', 'Podcasts', 'Les leçons lues à voix haute', K => 'Environ ' + dureeL(script(K), K) + ' minutes'); },
  podcast(K) {
    if (LEC.k !== K.id) { tais(); LEC.k = K.id; LEC.l = script(K); LEC.i = 0; LEC.panne = 0; LEC.f = ''; }
    const E = enreg(K), dispo = !!PODS[K.id] && /^http/.test(location.protocol);
    const x = LEC.l[LEC.i] || LEC.l[0], n = x[0], b = x[1];
    if (!E && !voixOk()) return tete('Podcast', K.nom, K.slug) + `<main><div class="lecture"><section class="carte"><p><b>Cet appareil ne sait pas lire à voix haute dans ce navigateur.</b> Essaie avec Chrome, Edge ou Safari, ou lis le résumé.</p><div><a class="bt" href="#${K.slug}-resume">Ouvrir le résumé</a></div></section></div></main>`;
    return tete('Podcast', K.nom + ', environ ' + dureeL(LEC.l, K) + ' minutes', K.slug) + `<main><div class="lecture"><section class="carte"><div class="jauge" role="img" aria-label="Avancement : ${LEC.i + 1} sur ${LEC.l.length}"><i style="width:${Math.round(100 * (LEC.i + 1) / LEC.l.length)}%"></i></div><div class="lecteur">${bt('podm', '<span aria-hidden="true">‹</span>', '-1', 'b2')}${bt('podj', LEC.on ? 'Pause' : LEC.i ? 'Reprendre' : 'Écouter')}${bt('podm', '<span aria-hidden="true">›</span>', '1', 'b2')}</div><div class="rang" style="justify-content:center">${[.8, 1, 1.2, 1.5].map(v => puce('podv', v, '×' + nb(v, 1), G.vit === v, 'Vitesse ' + nb(v, 1))).join('')}</div>${dispo ? `<div class="rang" style="justify-content:center">${puce('podw', '', 'Voix Estelle', G.voix !== 'appareil')}${puce('podw', 'appareil', 'Voix de l’appareil', G.voix === 'appareil')}</div>` : ''}${LEC.panne ? '<p class="orange" role="status"><b>L’enregistrement n’a pas pu être chargé.</b> La voix de ton appareil prend le relais.</p>' : ''}${U.muet ? '<p class="orange" role="alert"><b>La lecture s’est arrêtée.</b> Vérifie qu’une voix française est installée sur ton appareil, puis réessaie.</p>' : ''}</section>${n ? `<h2>Leçon ${n}. ${K.LECONS[n - 1].t}</h2>` : ''}${b ? bloc(b) : ''}<section class="carte liste"><h2>Aller à une leçon</h2>${K.LECONS.map((L, i) => `<button type="button" class="lien" data-a="podl" data-v="${i + 1}"${n === i + 1 ? ' aria-current="true"' : ''}><span><b>${i + 1}. ${L.t}</b></span></button>`).join('')}</section><p class="petit gris">${E ? 'Estelle est une voix de synthèse, faite avec <a href="https://huggingface.co/kyutai/pocket-tts-without-voice-cloning" target="_blank" rel="noopener">Pocket TTS de Kyutai</a> (licence CC BY 4.0). Elle peut mal prononcer un mot : le texte affiché fait foi. Un podcast déjà lancé avec internet se réécoute ensuite hors connexion.' : 'La voix est celle de ton appareil : elle peut mal prononcer un mot ou une formule. Garde l’écran allumé, car certains téléphones coupent la lecture en veille.'} Les exemples corrigés restent dans les leçons.</p></div></main>`;
  },
  infographies() { return choixCh('infographie', 'Infographies', 'Un chapitre d’un coup d’œil', K => K.mat === 'p' ? 'Notion, auteurs et problèmes' : 'Une idée clé par leçon'); },
  infographie(K) {
    const aut = K.LECONS.flatMap(L => L.b.filter(b => b[0] === 'aut')), def = K.LECONS.flatMap(L => L.b).find(b => b[0] === 'def'), pie = K.LECONS.flatMap(L => L.b.filter(b => b[0] === 'piege')).sort((a, b) => a[1].length - b[1].length).slice(0, 2), fig = figure(K); let h;
    if (aut.length) {
      const pb = K.LECONS[K.LECONS.length - 1].b.find(b => b[0] === 'tab');
      h = `<div class="noeud"><h3>${def[1]}</h3><p>${T(def[2])}</p></div><div class="trio">${aut.map((b, i) => `<div class="a${i}"><small>${b[1]}</small><h3>${b[2]}</h3><p>${T(b[4])}</p></div>`).join('')}</div>${pb ? `<div class="pbs"><h3>${pb[1]}</h3>${pb[2].map(r => `<div><b>${T(r[0])}</b><span>${T(r[1])}</span></div>`).join('')}</div>` : ''}`;
    } else h = `${fig ? `<div class="fig">${fig}</div>` : ''}<ol class="fil">${K.LECONS.map(L => { const b = cleL(L); return `<li><h3>${L.t}</h3>${b ? `<div class="cle ${b[0]}">${b[0] !== 'piege' ? `<b>${b[0] === 'meth' ? 'Méthode : ' : ''}${b[1]}</b>` : ''}${b[0] === 'tab' ? `<div class="mini">${b[2].slice(0, 4).map(r => `<span>${T(r[0])}</span><span>${T(r[1])}</span>`).join('')}</div>` : blocTexte(b[0] === 'piege' ? b[1] : b[2])}</div>` : ''}</li>`; }).join('')}</ol>`;
    return tete('Infographie', K.nom, K.slug) + `<main><article class="info i${K.mat}"><header><small>${PROGRAMMES[K.mat].nom}, terminale</small><h2>${K.nom}</h2></header>${h}${pie.length ? `<div class="stop"><h3>Les pièges</h3>${pie.map(b => `<p>${T(b[1])}</p>`).join('')}</div>` : ''}</article><div class="rang" style="justify-content:center"><a class="bt" href="#${K.slug}-resume">Voir le résumé</a>${bt('impr', 'Imprimer', '', 'b2')}</div></main>`;
  },
  objectif() {
    const n = serieJ(), r = Math.max(n, recordJ()), j = jour(), lundi = plus(j, -((dat(j).getDay() + 6) % 7)), J = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    return tete('Objectif du jour', 'Un peu chaque jour vaut mieux qu’une longue soirée.', 'accueil') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>Aujourd’hui</h2>${jauge()}<p><b>${nb(minJour(j), 0)} min sur ${S.but}.</b> ${phraseJ()}</p></section><section class="carte"><h2>Mon objectif</h2><div class="rang">${BUTS.map(b => puce('but', b, b + ' min', S.but === b)).join('')}</div><p class="petit gris">Les minutes sont estimées d’après ce que tu termines : leçon lue, QCM, quiz, fiches, exercice corrigé, podcast. Le temps passé devant l’écran ne compte pas.</p></section></div><section class="carte"><div class="deuxn"><div><p class="note">${n}</p><p>${n > 1 ? 'jours réussis de suite' : 'jour réussi de suite'}</p></div><div><p class="note">${r}</p><p>meilleure série</p></div></div><div class="cal" role="img" aria-label="${pl([...Array(35)].filter((_, i) => reussi(plus(lundi, i - 28))).length, 'jour réussi', 'jours réussis')} sur les cinq dernières semaines">${J.map(x => `<small>${x}</small>`).join('')}${[...Array(35)].map((_, i) => { const d = plus(lundi, i - 28); return `<i class="${reussi(d) ? 'ok' : minJour(d) ? 'vu' : ''}${d === j ? ' auj' : ''}${d > j ? ' fut' : ''}">${+d.slice(8)}</i>`; }).join('')}</div><div class="leg"><span><i class="ok"></i>objectif atteint</span><span><i class="vu"></i>commencé</span></div><p class="petit gris">${S.plan.ok ? 'Les jours sans séance dans ton <a href="#planning">planning</a> ne cassent pas la série.' : 'Choisis tes jours de travail dans le <a href="#planning">planning</a> : les autres jours ne casseront pas la série.'}</p></section></div></main>`;
  }
};

// ---------- Actions ----------
const AO = {
  qtous(v) { U.tous = v ? 1 : 0; },
  qzdeb() { U.qu = { i: 0, l: tireQuiz(U.mat || '*', !!U.tous) }; if (!U.qu.l.length) U.qu = null; scrollTo(0, 0); },
  qzrep(v) { const x = U.qu.l[U.qu.i]; if (x.r != null) return; x.r = x.or[v]; const ok = x.r === 0; compte(x.K, x.q, ok); sonne(ok ? 'juste' : 'faux'); if (!ok) ajouteFaute(x.K.mat, x.q.t, x.q.s, '', x.K.id).u.push(x.q.id); sauver(); },
  qzsuiv() { U.qu.i++; if (U.qu.i >= U.qu.l.length) { sonne('fin'); effort('', 8); sauver(); } scrollTo(0, 0); },
  fideb() { const l = [...melange(duesF()).slice(0, 30), ...neuvesF()].map(f => f.id); if (l.length) U.fs = { i: 0, l, n: l.length, ok: 0, rat: [], v: 0 }; scrollTo(0, 0); },
  fich(c) { const n = f => S.fi[f.id] ? S.fi[f.id][0] : -1, l = melange(fiches(c)).sort((a, b) => n(a) - n(b)).slice(0, 15).map(f => f.id); U.fs = { i: 0, l, n: l.length, ok: 0, rat: [], v: 0 }; scrollTo(0, 0); },
  fivoir() { U.fs.v = 1; },
  finot(v) {
    const z = U.fs, id = z.l[z.i], j = jour(), a = S.fi[id], x = S.fi[id] = a || [0, j, 0, j], deja = z.rat.includes(id); x[2]++; z.v = 0; z.i++;
    if (v === '0') { x[0] = 0; x[1] = plus(j, 1); if (!deja) z.rat.push(id); if (z.l.length < z.n * 3) z.l.push(id); sonne('faux'); }
    else { sonne('juste'); if (!deja) { z.ok++; if (v === '2') { x[1] = plus(j, DELF[Math.min(x[0], DELF.length - 1)]); x[0] = Math.min(DELF.length, x[0] + 1); } else x[1] = plus(j, DELF[Math.max(0, x[0] - 1)]); } }
    effort('', .4); if (z.i >= z.l.length) sonne('fin'); sauver(); scrollTo(0, 0);
  },
  fifin() { U.fs = null; scrollTo(0, 0); },
  podj() { U.muet = 0; if (LEC.on) tais(); else lisSuite(); },
  podm(v) { const on = LEC.on; tais(); LEC.i = Math.min(LEC.l.length - 1, Math.max(0, LEC.i + +v)); if (on) lisSuite(); },
  podl(v) { const i = LEC.l.findIndex(x => x[0] === +v); tais(); LEC.i = Math.max(0, i); lisSuite(); scrollTo(0, 0); },
  podv(v) { regle('vit', +v); if (LEC.on) { tais(); lisSuite(); } },
  podw(v) { const on = LEC.on; tais(); LEC.panne = 0; LEC.f = ''; regle('voix', v); if (on) lisSuite(); },
  impr() { try { print(); } catch (e) { } return true; },
  but(v) { S.but = +v; const x = S.jrs[jour()]; if (x && x[0] >= S.but) x[1] = 1; sauver(); }
};
addEventListener('hashchange', () => { if (LEC.on && !/-podcast$/.test(location.hash)) tais(); });
addEventListener('pagehide', () => { if (LEC.on) tais(); });
// Relit les fiches et l’objectif d’un fichier de progrès
function propreOutils(o, n) {
  Object.entries(obj(o.fi)).slice(0, 5000).forEach(([k, x]) => { if (Object.hasOwn(fiches(), k) && Array.isArray(x) && estDate(x[1])) n.fi[k] = [num(x[0], 0, DELF.length, 0), x[1], num(x[2], 0, 9999, 0), estDate(x[3]) ? x[3] : x[1]]; });
  Object.entries(obj(o.jrs)).slice(-800).forEach(([d, x]) => { if (estDate(d) && Array.isArray(x)) n.jrs[d] = [num(x[0], 0, 1440, 0), x[1] ? 1 : 0]; });
  if (BUTS.includes(o.but)) n.but = o.but; const f = obj(o.fjr); if (estDate(f.d) && Array.isArray(f.k)) n.fjr = { d: f.d, k: f.k.filter(k => typeof k === 'string' && k.length < 60).slice(0, 400) };
}
