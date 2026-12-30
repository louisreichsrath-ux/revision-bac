// Emploi du temps du lycée : cours et activités de la semaine, vacances, moments libres pour les séances
const VACS = { src: 'https://www.education.gouv.fr/calendrier-scolaire-100148', // veille des vacances (samedi) et jour de reprise
  '': [['2026-10-17', '2026-11-02'], ['2026-12-19', '2027-01-04']], A: [['2027-02-13', '2027-03-01'], ['2027-04-10', '2027-04-26']], B: [['2027-02-20', '2027-03-08'], ['2027-04-17', '2027-05-03']], C: [['2027-02-06', '2027-02-22'], ['2027-04-03', '2027-04-19']] };
const FERIES = ['2026-11-11', '2027-03-29', '2027-05-01', '2027-05-06', '2027-05-07', '2027-05-08', '2027-05-17']; // jours fériés de l’année scolaire, et vendredi 7 mai sans classe
const conge = d => FERIES.includes(d) || d > '2027-07-02' || [...VACS[''], ...(VACS[S.ecole.z] || [])].some(([a, b]) => d > a && d < b);
const AUTRES = ['Histoire-géographie', 'Langue vivante A', 'Langue vivante B', 'Enseignement scientifique', 'EPS', 'EMC', 'Option', 'Autre cours'];
const videEcole = () => ({ c: [], ab: 0, ref: '', tr: 30, lim: '21:30', perm: 0, z: '' });
const MODH = /^([01]\d|2[0-3]):[0-5]\d$/, versH = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const lundiDe = d => plus(d, -((dat(d).getDay() + 6) % 7));
const semB = d => S.ecole.ab && S.ecole.ref ? Math.abs(Math.round(ecart(S.ecole.ref, lundiDe(d)) / 7)) % 2 === 1 : false; // semaine B, comptée depuis une semaine A
const nomC = c => c.m ? PROGRAMMES[c.m].nom : c.t;
const triC = l => l.sort((x, y) => minutes(x.a) - minutes(y.a));
const coursDu = d => conge(d) ? [] : triC(S.ecole.c.filter(c => c.j === dat(d).getDay() && (!S.ecole.ab || !c.q || (c.q === 2) === semB(d))));
// Moments libres d’une journée : heures de permanence (si demandé), puis du retour du lycée jusqu’à l’heure limite
function libres(j, l) {
  const E = S.ecole, lim = minutes(E.lim), h = S.plan.h[j], sc = l.filter(c => !c.x), fin = sc.length ? Math.max(...sc.map(c => minutes(c.b))) : 0, r = [];
  if (E.perm) { let q = null; sc.forEach(c => { const a = minutes(c.a); if (q != null && a - q >= 30) r.push([q + 5, a - 5]); q = Math.max(q || 0, minutes(c.b)); }); }
  let deb = h ? minutes(h) : sc.length ? Math.max(fin + E.tr, fin <= 810 ? 840 : 0) : 600; deb = Math.ceil(deb / 5) * 5;
  for (const c of triC(l.slice())) { const a = minutes(c.a), b = minutes(c.b); if (b <= deb) continue; if (a >= lim) break; if (a - deb >= 10) r.push([deb, a - (c.x ? 10 : 0)]); deb = Math.max(deb, b + 10); }
  if (lim - deb >= 10) r.push([deb, lim]);
  return r;
}
// Donne une heure à chaque séance du jour ; « tard » si elle ne tient dans aucun moment libre
function placeJour(d, l) {
  const j = dat(d).getDay(); if (!S.ecole.c.length) { let t = Math.min(minutes(heureJ(j)), 1320); return l.map(x => { const y = { ...x, a: t, b: t + x.n }; t = y.b; return y; }); }
  const L = libres(j, coursDu(d)), fin = L.length ? L[L.length - 1] : [Math.min(1320, minutes(S.ecole.lim)), 0]; let der = null;
  return l.map(x => { const f = L.find(f => f[1] - f[0] >= x.n); if (f) { const a = f[0]; f[0] += x.n; return { ...x, a, b: a + x.n }; } const a = Math.min(1435 - x.n, der != null ? der : fin[0]); der = a + x.n; if (fin === L[L.length - 1]) fin[0] = der; return { ...x, a, b: der, tard: 1 }; }).sort((x, y) => x.a - y.a);
}
// Jours les plus libres, espacés dans la semaine, avec au moins un jour de repos
const tempsJ = j => libres(j, triC(S.ecole.c.filter(c => c.j === j))).filter(f => f[1] - f[0] >= Math.min(25, S.plan.duree)).reduce((n, f) => n + f[1] - f[0], 0);
function conseil() {
  const n = Math.min(6, Math.max(3, Math.ceil(planning().besoin / S.plan.duree))), r = [], dist = j => r.length ? Math.min(...r.map(k => Math.min(Math.abs(j - k), 7 - Math.abs(j - k)))) : 0;
  while (r.length < n) { const l = [1, 2, 3, 4, 5, 6, 0].filter(j => !r.includes(j) && tempsJ(j) >= S.plan.duree).map(j => [j, Math.min(1, tempsJ(j) / 240) + .25 * dist(j)]).sort((a, b) => b[1] - a[1]); if (!l.length) break; r.push(l[0][0]); }
  return r.sort((a, b) => (a || 7) - (b || 7));
}
// Grille commune : séances (liens) et cours (cases grises). Les heures sans séance sont plus serrées.
function tableau(jours, nom) {
  const tr = l => new Set(l.flatMap(([a, b]) => { const r = []; for (let h = Math.floor(a / 30); h * 30 < b; h++) r.push(h); return r; }));
  const tous = jours.flatMap(x => x.l), fort = tr(tous.map(x => [x.a, x.b])), H = [...new Set([...fort, ...tr(jours.flatMap(x => x.c.map(c => [minutes(c.a), minutes(c.b)])))])].sort((a, b) => a - b);
  const k = Math.max(1.5, Math.min(3.4, 90 / Math.min(60, ...tous.map(x => x.n)))), R = H.map(h => fort.has(h) ? k : .8), top = []; let haut = 0; H.forEach((h, i) => { top.push(haut); haut += 30 * R[i]; });
  const y = m => { const i = H.indexOf(Math.floor(m / 30)); return top[i] + (m % 30) * R[i]; }, yb = m => { const i = H.indexOf(Math.floor((m - 1) / 30)); return top[i] + ((m - 1) % 30 + 1) * R[i]; };
  const trait = H.map((h, i) => `<i style="top:${top[i]}px"${i && H[i - 1] !== h - 1 ? ' class="saut"' : ''}></i>`).join('');
  return `<div class="edtg" tabindex="0" role="group" aria-label="${nom}"><div class="edtj" style="grid-template-columns:44px repeat(${jours.length},minmax(${jours.length > 3 ? 92 : 78}px,1fr))"><span></span>${jours.map(x => `<div class="edth${x.auj ? ' auj' : ''}"><b>${x.nom}</b>${x.f.map(t => `<em>${t}</em>`).join('')}</div>`).join('')}<div class="edta" style="height:${haut}px">${H.map((h, i) => R[i] > 1 || h % 2 === 0 || !i ? `<span style="top:${top[i]}px">${hm(h * 30)}</span>` : '').join('')}</div>${jours.map(x => `<div class="edtc" style="height:${haut}px">${trait}${x.c.map(c => { const a = y(minutes(c.a)), b = yb(minutes(c.b)); return `<span class="lyc${c.x ? ' act' : ''}" style="top:${a}px;height:${b - a - 2}px" title="${esc(nomC(c) + ', ' + hm(minutes(c.a)) + ' à ' + hm(minutes(c.b)))}">${esc(nomC(c))}${c.q ? ' <small>' + 'AB'[c.q - 1] + '</small>' : ''}</span>`; }).join('')}${x.l.map(e => `<a class="m${e.m}${e.f ? ' fait' : ''}" href="#${e.r}" title="${esc(e.t)}" aria-label="${esc(SEM[x.j] + ' de ' + hm(e.a) + ' à ' + hm(e.b) + ', ' + PROGRAMMES[e.m].nom + ' : ' + e.t + (e.k ? ', ' + e.k : ''))}" style="top:${y(e.a)}px;height:${yb(e.b) - y(e.a) - 2}px"><b style="-webkit-line-clamp:${Math.max(1, Math.floor((e.n * k - 8 - (e.n * k < 48 ? 0 : 29)) / 15.6))}">${esc(court(e.t))}</b>${e.n * k < 48 ? '' : `<small>${e.n} min${e.k ? ', ' + e.k : ''}</small>`}</a>`).join('')}</div>`).join('')}</div></div>`;
}
const Maj1 = s => s[0].toUpperCase() + s.slice(1), listeJ = l => l.map(j => SEM[j]).join(', ').replace(/, ([^,]*)$/, ' et $1');
const lienEcole = () => lien('lycee', 'Mon emploi du temps du lycée', S.ecole.c.length ? pl(S.ecole.c.filter(c => !c.x).length, 'cours', 'cours') + (S.ecole.c.some(c => c.x) ? ' et ' + pl(S.ecole.c.filter(c => c.x).length, 'activité') : '') + ' par semaine' : 'Ajoute tes cours, l’appli place tes séances');
const lisForm = () => { if (!$('ea')) return; U.ea = $('ea').value; U.eb = $('eb').value; U.em = $('em').value; U.et = $('et') ? $('et').value : U.et || ''; };
const VE = {
  lycee() {
    const E = S.ecole, j = U.ej == null ? 1 : U.ej, l = triC(E.c.filter(c => c.j === j)), ed = U.ee != null ? E.c[U.ee] : null, der = l[l.length - 1], a = U.ea || (der ? der.b : '08:00'), b = U.eb || versH(Math.min(1439, minutes(a) + 60)), m = U.em || 'm', q = U.eq || 0;
    const jt = [1, 2, 3, 4, 5, 6, 0].filter(j => E.c.some(c => c.j === j)).map(j => ({ j, nom: Maj1(SEM[j].slice(0, 3)) + '.', f: [], l: [], c: triC(E.c.filter(c => c.j === j && !(E.ab && c.q === 2))) })), co = E.c.length ? conseil() : [], pareil = co.length === S.plan.jours.length && co.every(x => S.plan.jours.includes(x)), serre = E.c.length ? S.plan.jours.filter(j => !libres(j, triC(E.c.filter(c => c.j === j))).some(f => f[1] - f[0] >= S.plan.duree)) : [];
    const opt = (v, t) => `<option value="${esc(v)}"${v === m ? ' selected' : ''}>${esc(t)}</option>`;
    return tete('Mon emploi du temps du lycée', 'Tes séances se placent autour de tes cours.', 'planning') + `<main><div class="deux"><div class="pile"><section class="carte"><h2>${ed ? 'Modifier ce cours' : 'Ajouter un cours'}</h2><div class="rang">${[1, 2, 3, 4, 5, 6, 0].map(k => puce('ej', k, Maj1(SEM[k].slice(0, 3)), k === j, SEM[k])).join('')}</div>
<label class="champ">Matière ou activité<select id="em" data-c="em">${Object.entries(PROGRAMMES).map(([k, p]) => opt(k, p.nom)).join('')}${AUTRES.map(t => opt(t, t)).join('')}${opt('*', 'Activité (sport, musique…)')}</select></label>${m === '*' ? `<label class="champ">Nom de l’activité<input id="et" maxlength="30" value="${esc(U.et || '')}" autocomplete="off"></label>` : ''}
<div class="deuxn"><label class="champ">Début<input type="time" id="ea" data-c="ea" step="300" value="${a}"></label><label class="champ">Fin<input type="time" id="eb" step="300" value="${b}"></label></div>${E.ab ? `<div class="rang">${['Toutes les semaines', 'Semaine A', 'Semaine B'].map((t, i) => puce('eq', i, t, q === i)).join('')}</div>` : ''}${U.err ? `<p class="orange" role="alert"><b>${U.err}</b></p>` : ''}<div class="rang">${bt('eajout', ed ? 'Enregistrer' : 'Ajouter à ' + SEM[j])}${ed ? bt('esup', 'Supprimer', '', 'b2') + bt('eann', 'Annuler', '', 'b2') : ''}</div>
<h3>${Maj1(SEM[j])}</h3>${l.length ? `<div class="liste" style="padding:0">${l.map(c => `<button type="button" class="lien" data-a="eed" data-v="${E.c.indexOf(c)}"><span><b>${esc(nomC(c))}</b><small>${hm(minutes(c.a))} à ${hm(minutes(c.b))}${E.ab && c.q ? ', semaine ' + 'AB'[c.q - 1] : ''}</small></span></button>`).join('')}</div>` : '<p class="gris">Rien ce jour-là pour l’instant.</p>'}</section></div>
<div class="pile">${E.c.length ? `<section class="carte"><div class="retourq oui"><p><b>Jours conseillés : ${listeJ(co)}.</b> Ce sont tes jours les plus libres, espacés dans la semaine.${co.length * S.plan.duree >= planning().besoin ? ` Avec ${co.length} séances de ${S.plan.duree} min, tout le programme tient avant juin.` : ' Avec des séances plus longues, il en faudrait moins.'}</p>${pareil ? '<p>C’est déjà ton choix.</p>' : `<div>${bt('econs', 'Travailler ces jours-là')}</div>`}</div>${serre.length ? `<p class="piege"><b>Attention.</b> Une séance de ${S.plan.duree} min ne tient pas avant ${hm(minutes(E.lim))} : ${listeJ(serre)}. Raccourcis tes séances ou change de jour.</p>` : ''}<div><a class="bt b2" href="#planning">Voir mes séances</a></div></section>` : ''}
<section class="carte"><h2>Mes réglages</h2><h3>Pause et trajet après les cours</h3><div class="rang">${[0, 15, 30, 45, 60, 90].map(t => puce('etr', t, t ? t + ' min' : 'Aucun', E.tr === t)).join('')}</div><label class="champ heure">Je ne travaille plus après<input type="time" data-c="elim" value="${E.lim}"></label><label class="coche"><input type="checkbox" data-c="eperm"${E.perm ? ' checked' : ''}><span>Utiliser mes heures de permanence <span class="petit gris">(les trous entre deux cours)</span></span></label><label class="coche"><input type="checkbox" data-c="eab"${E.ab ? ' checked' : ''}><span>J’ai des semaines A et B</span></label>${E.ab ? `<div class="rang"><span>Cette semaine est :</span>${puce('eref', 'A', 'A', !semB(jour()))}${puce('eref', 'B', 'B', semB(jour()))}</div>` : ''}<h3>Zone de vacances</h3><div class="rang">${['A', 'B', 'C'].map(z => puce('ez', z, 'Zone ' + z, E.z === z)).join('')}</div><p class="petit gris">Pendant les vacances et les jours fériés, tes journées sont libres. Source : ${ext(VACS.src, 'calendrier scolaire officiel')}.</p></section></div></div>
${jt.length ? `<section class="carte edt"><h2>Ma semaine type${E.ab ? ' (A)' : ''}</h2>${tableau(jt, 'Semaine type')}</section>` : ''}</main>`;
  }
};
const AE = {
  ej(v) { lisForm(); U.ej = +v; U.ea = U.eb = ''; U.err = ''; U.ee = null; }, eq(v) { lisForm(); U.eq = +v; },
  eajout() {
    lisForm(); const a = U.ea, b = U.eb, E = S.ecole, j = U.ej == null ? 1 : U.ej, act = U.em === '*', q = E.ab ? U.eq || 0 : 0;
    if (!MODH.test(a) || !MODH.test(b) || minutes(b) - minutes(a) < 10) { U.err = 'L’heure de fin doit être après l’heure de début.'; return; }
    const gene = E.c.find((c, i) => i !== U.ee && c.j === j && (!q || !c.q || c.q === q) && minutes(c.a) < minutes(b) && minutes(a) < minutes(c.b)); if (gene) { U.err = 'Ce créneau chevauche ' + esc(nomC(gene)) + ', de ' + hm(minutes(gene.a)) + ' à ' + hm(minutes(gene.b)) + '.'; return; }
    if (U.ee == null && E.c.length >= 80) { U.err = 'Ton emploi du temps est déjà plein.'; return; }
    const o = { j, a, b, m: PROGRAMMES[U.em] ? U.em : '', t: PROGRAMMES[U.em] ? '' : act ? (U.et || '').trim().slice(0, 30) || 'Activité' : U.em, q, x: act ? 1 : 0 };
    if (U.ee != null) E.c[U.ee] = o; else E.c.push(o); U.ee = null; U.err = ''; U.et = ''; U.ea = b; U.eb = versH(Math.min(1439, minutes(b) + 60)); sauver();
  },
  eed(v) { const c = S.ecole.c[v]; U.ee = +v; U.ea = c.a; U.eb = c.b; U.em = c.m || (c.x ? '*' : c.t); U.et = c.x ? c.t : ''; U.eq = c.q; U.err = ''; scrollTo(0, 0); },
  esup() { S.ecole.c.splice(U.ee, 1); U.ee = null; U.ea = U.eb = ''; U.err = ''; sauver(); }, eann() { U.ee = null; U.ea = U.eb = ''; U.err = ''; },
  etr(v) { lisForm(); S.ecole.tr = +v; sauver(); }, ez(v) { lisForm(); S.ecole.z = S.ecole.z === v ? '' : v; sauver(); }, eref(v) { lisForm(); S.ecole.ref = plus(lundiDe(jour()), v === 'A' ? 0 : 7); sauver(); },
  econs() { S.plan.jours = conseil(); S.plan.ok = 1; sauver(); }, sco() { U.sco = U.sco ? 0 : 1; }
};
const CE = {
  em() { lisForm(); }, ea(v, on, el) { lisForm(); if (MODH.test(el.value) && !(U.ee != null)) U.eb = versH(Math.min(1439, minutes(el.value) + 60)); },
  elim(v, on, el) { lisForm(); if (MODH.test(el.value)) { S.ecole.lim = el.value; sauver(); } }, eperm(v, on) { lisForm(); S.ecole.perm = on ? 1 : 0; sauver(); },
  eab(v, on) { lisForm(); S.ecole.ab = on ? 1 : 0; if (on && !S.ecole.ref) S.ecole.ref = lundiDe(jour()); if (!on) U.eq = 0; sauver(); }
};
function propreEcole(o, n) {
  const e = obj(o.ecole), E = n.ecole; if (Array.isArray(e.c)) E.c = e.c.slice(0, 80).filter(c => c && [0, 1, 2, 3, 4, 5, 6].includes(c.j) && MODH.test(c.a) && MODH.test(c.b) && c.a < c.b).map(c => ({ j: c.j, a: c.a, b: c.b, m: Object.hasOwn(PROGRAMMES, c.m) ? c.m : '', t: typeof c.t === 'string' && c.t ? c.t.slice(0, 30) : Object.hasOwn(PROGRAMMES, c.m) ? '' : 'Cours', q: [0, 1, 2].includes(c.q) ? c.q : 0, x: c.x ? 1 : 0 }));
  E.ab = e.ab ? 1 : 0; if (estDate(e.ref)) E.ref = lundiDe(e.ref); if ([0, 15, 30, 45, 60, 90].includes(e.tr)) E.tr = e.tr; if (MODH.test(e.lim)) E.lim = e.lim; E.perm = e.perm ? 1 : 0; if (['A', 'B', 'C'].includes(e.z)) E.z = e.z;
}
