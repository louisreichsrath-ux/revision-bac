// ---------- Contrôle d’une démonstration : chaque égalité écrite est essayée avec plusieurs valeurs ----------
// Une égalité qui échoue est fausse pour l’exemple affiché. Une égalité qui passe n’est pas démontrée pour autant, et le raisonnement n’est pas jugé ici.
const { verifie, montreV } = (() => {
const cx = (x, y = 0) => ({ x, y }), NT = m => { throw new Error('nt ' + m); };
const estM = a => Array.isArray(a), CO = {
  add: (a, b) => cx(a.x + b.x, a.y + b.y), mul: (a, b) => cx(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x), mod: a => Math.hypot(a.x, a.y), arg: a => Math.atan2(a.y, a.x),
  inv: a => { const n = a.x * a.x + a.y * a.y; if (n < 1e-18) NT('division par zéro'); return cx(a.x / n, -a.y / n); }, exp: a => cx(Math.exp(a.x) * Math.cos(a.y), Math.exp(a.x) * Math.sin(a.y))
};
const unM = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => cx(i === j ? 1 : 0)));
const plusV = (a, b) => { if (estM(a) !== estM(b)) { if (estM(a) && !CO.mod(b)) return a; if (estM(b) && !CO.mod(a)) return b; NT('types'); } if (!estM(a)) return CO.add(a, b); if (a.length !== b.length || a[0].length !== b[0].length) NT('tailles'); return a.map((l, i) => l.map((v, j) => CO.add(v, b[i][j]))); };
const foisV = (a, b) => { if (!estM(a) && !estM(b)) return CO.mul(a, b); if (!estM(a)) return b.map(l => l.map(v => CO.mul(a, v))); if (!estM(b)) return a.map(l => l.map(v => CO.mul(b, v))); if (a[0].length !== b.length) NT('tailles'); return a.map(l => b[0].map((_, j) => l.reduce((s, v, k) => CO.add(s, CO.mul(v, b[k][j])), cx(0)))); };
const invV = a => { if (!estM(a)) return CO.inv(a); if (a.length !== 2 || a[0].length !== 2) NT('inverse'); const [[p, q], [r, s]] = a, m = v => cx(-v.x, -v.y), d = CO.inv(CO.add(CO.mul(p, s), m(CO.mul(q, r)))); return foisV(d, [[s, m(q)], [m(r), p]]); };
const puisV = (a, b) => {
  if (estM(b)) NT('exposant'); const n = Math.round(b.x);
  if (Math.abs(b.y) < 1e-9 && Math.abs(b.x - n) < 1e-9 && Math.abs(n) < 60) { let r = estM(a) ? unM(a.length) : cx(1); const f = n < 0 ? invV(a) : a; for (let i = 0; i < Math.abs(n); i++) r = foisV(r, f); return r; }
  if (!estM(a) && Math.abs(a.y) < 1e-9 && a.x > 0) return CO.exp(foisV(cx(Math.log(a.x)), b)); return NT('puissance');
};
const reel = v => { if (estM(v) || Math.abs(v.y) > 1e-7) NT('réel attendu'); return v.x; }, entier = v => { const x = reel(v); if (Math.abs(x - Math.round(x)) > 1e-6) NT('entier attendu'); return Math.round(x); };
const pgcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const egalV = (a, b) => { if (estM(a) !== estM(b)) { const [m, s] = estM(a) ? [a, b] : [b, a]; if (CO.mod(s) > 1e-9) NT('types'); return m.every(l => l.every(v => CO.mod(v) < 1e-7)); } if (estM(a)) return a.length === b.length && a[0].length === b[0].length && a.every((l, i) => l.every((v, j) => egalV(v, b[i][j]))); const d = CO.mod(cx(a.x - b.x, a.y - b.y)); if (!isFinite(d)) NT('trop grand'); return d < 1e-7 * (1 + CO.mod(a) + CO.mod(b)); };

// ----- Lecture : le texte devient une suite de symboles ; les mots français coupent les formules -----
const EXPO = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁺': '+', '⁻': '-', 'ⁿ': 'n', 'ᵏ': 'k', 'ⁱ': 'i', 'ᵖ': 'p', 'ʲ': 'j' }, INDI = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9, '₊': '+', '₋': '-', 'ₙ': 'n', 'ₖ': 'k', 'ᵢ': 'i', 'ⱼ': 'j' };
const MOTS = new Set('ab ac or on et un une de du des le la les en ou où si se sa ce ces car par pas ici donc dont avec est soit soient ainsi alors aussi pour pose posons pu il ils elle elles que qui dans sur tout tous toute deux cas ne ni vu vaut non oui bien ca nb eq cd cqfd hr nul aux ses son mes ma ton ta cet via def rec init les tel qu puis reel ici lui moi toi soi ai'.split(' ').filter(x => !['ab', 'ac', 'cd'].includes(x)));
const FONC = ['cos', 'sin', 'tan', 'exp', 'arg', 'barre', 'conj', 'vec', 'binom', 'pgcd', 'PGCD', 'Re', 'Im'], HYP = /(?<!\p{L})(si|suppos\p{L}*|absurde|lorsque|quand|cas|pose|posons|note|notons|soit|soient|tels?|telles?|cherch\p{L}*|contradiction|impossible|imposs\p{L}*|hypothese(?! de rec))(?!\p{L})/iu;
function lexV(s, connu) {
  s = s.replace(/^\s*(\d+[.)]|\p{L}\)|[-•–*])\s+/u, '').replace(/[≠≢∉]/g, '#').normalize('NFD').replace(/[’′]/g, '\'').replace(/[−–]/g, '-').replace(/\u0305/g, '\u0304')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏⁱᵖʲ]+/g, m => '^(' + [...m].map(c => EXPO[c]).join('') + ')').replace(/[₀-₉₊₋ₙₖᵢⱼ]+/g, m => '_(' + [...m].map(c => INDI[c]).join('') + ')')
    .replace(/(?<!\p{L})(on|nous|il|elle|cela|qui)(\s+(en|y))?\s+a(?!\p{L}|\p{M}|')/giu, m => '§'.repeat(m.length)).replace(/(?<![\p{L}\p{M}'])(l|d|n|c|s|j|m|t|qu|lorsqu|puisqu)'(?=\p{L}\p{M}*\p{L})/giu, m => '§'.repeat(m.length));
  const seuls = new Set([...s.matchAll(/(?<![\p{L}\p{M}'])(\p{L})\u0304?('*)(?![\p{L}\p{M}])/gu)].map(m => m[1] + m[2])), sait = c => connu(c) || seuls.has(c), l = []; let i = 0;
  const fin = i => { const f = s[i] === '(' ? ')' : ']'; let n = 0; for (let j = i; j < s.length; j++) { if (s[j] === s[i]) n++; else if (s[j] === f && !--n) return j; } return -1; };
  while (i < s.length) {
    const c = String.fromCodePoint(s.codePointAt(i)), esp = i === 0 || /\s/.test(s[i - 1]), met = (k, v, n) => { l.push({ k, v, esp, a: i, b: i + n }); i += n; }; let m;
    if (/\s/.test(c)) { i++; continue; }
    if ((m = /^\d+([.,]\d+)?/.exec(s.slice(i)))) { met('n', +m[0].replace(',', '.'), m[0].length); continue; }
    if (s.startsWith('...', i)) { met('?', '…', 3); continue; } if (/[…⋯]/.test(c)) { met('?', c, 1); continue; }
    if (/[ℂℝℕℤ𝕌∞]/u.test(c)) { met('stop', c, c.length); continue; }
    if (c !== 'Σ' && (m = /^(?:(?!Σ)\p{L}\p{M}*'*)+/u.exec(s.slice(i)))) {
      const r = m[0], p = []; let k = 0, bon = !/[\u0300-\u0303\u0306-\u036f]/.test(r) && !(MOTS.has(r.toLowerCase()) && r.length > 1) && !(r === 'au' && !/^\s*[+=\-)≡*×]/.test(s.slice(i + 2)));
      const court = r.replace(/\P{L}/gu, '').length < 4 && [...r].some(connu);
      while (bon && k < r.length) { const q = r.slice(k), f = FONC.find(f => q.startsWith(f)); if (f) { p.push(['f', f, f.length]); k += f.length; continue; } const w = /^(\p{L})(\u0304?)('*)(\u0304?)/u.exec(q), nom = w[1] + w[3]; if (r.length > w[0].length && !sait(nom) && !'ieπ'.includes(nom) && !court && !(r.length <= 3 && (r[0] === 'i' || r.endsWith('i')))) { bon = false; break; } p.push(['v', nom, w[0].length, w[2] || w[4]]); k += w[0].length; }
      if (!bon || r === 'e' && s[i + 1] !== '^') { met('stop', r, r.length); continue; }
      const e0 = esp; p.forEach(([k, v, n, bar], j) => { const o = { k, v, bar: !!bar, esp: j ? false : e0, a: i, b: i + n }; i += n; l.push(o); });
      const d = l[l.length - 1]; if (d.k === 'v' && s[i] === '_') { let j = i + 1, t; if (s[j] === '(') { const f = fin(j); if (f < 0) { met('stop', '_', 1); continue; } t = s.slice(j + 1, f); j = f + 1; } else { t = (/^[\p{L}\d]/u.exec(s.slice(j)) || [''])[0]; j += t.length; } d.v += '_' + t.replace(/\s/g, ''); i = j; d.b = i; }
      continue;
    }
    if (c === '[') { const j = fin(i), t = j < 0 ? '' : s.slice(i + 1, j); if (j < 0) { met('stop', c, 1); continue; } if (t.includes(';') || t.includes('|')) met('m', t.split('|').map(x => x.split(';')), j + 1 - i); else met('mod', t, j + 1 - i); continue; }
    if (c === '(' && /[;]/.test(s.slice(i, fin(i) + 1)) || c === 'Σ') { const j = fin(c === 'Σ' ? i + 1 : i); if (j < 0) { met('stop', c, 1); continue; } met(c === 'Σ' ? 'Σ' : 'args', s.slice(c === 'Σ' ? i + 2 : i + 1, j), j + 1 - i); continue; }
    if (/[+\-×*·⋅/÷^!()|√]/.test(c)) { met('o', { '×': '*', '·': '*', '⋅': '*', '÷': '/' }[c] || c, 1); continue; }
    if (c === '=' || c === '≡') { met('r', c, 1); continue; }
    met('stop', c, c.length);
  }
  return [l, s];
}
// ----- Calcul : analyse d’une suite de symboles ; serre = le produit sans signe passe avant la division (1/2a lu 1/(2a)) -----
function arbreV(l, serre, connu) {
  let i = 0, barres = 0; const noms = new Set(), sous = t => { const [x] = lexV(t, connu); const [f, n] = arbreV(x, serre, connu); n.forEach(v => noms.add(v)); return f; };
  const est = v => l[i] && l[i].k === 'o' && l[i].v === v, debut = () => { const t = l[i]; return t && (['n', 'v', 'f', 'm', 'Σ', 'args', '?'].includes(t.k) || t.k === 'o' && (t.v === '(' || t.v === '√' || t.v === '|' && !barres)); };
  const groupe = () => { const b = barres; barres = 0; i++; const r = somme(); if (!est(')')) NT('parenthèse'); i++; barres = b; return r; };
  const expo = () => { i++; if (est('(')) return groupe(); let n = 0; if (est('-')) { n = 1; i++; } const f = simple(); return n ? e => foisV(cx(-1), f(e)) : f; };
  function simple() {
    const t = l[i]; if (!t) NT('fin');
    if (t.k === 'n') { i++; return () => cx(t.v); }
    if (t.k === 'm') { i++; const m = t.v.map(r => r.map(sous)); return e => m.map(r => r.map(f => f(e))); }
    if (t.k === 'Σ') { i++; const a = t.v.split(';'), d = /^\s*(\p{L})\s*=(.*)$/u.exec(a[0]); if (!d || a.length !== 2) NT('somme'); const de = sous(d[2]), jq = sous(a[1]), avant = new Set(noms), f = produit(); if (!avant.has(d[1])) noms.delete(d[1]); return e => { let s = cx(0); const n = entier(jq(e)); if (n > 80) NT('somme longue'); for (let k = entier(de(e)); k <= n; k++) s = plusV(s, f({ ...e, [d[1]]: cx(k) })); return s; }; }
    if (t.k === 'v') { i++; let f; if (t.v === 'i' && !connu('i')) f = () => cx(0, 1); else if (t.v === 'e' && est('^')) { const x = expo(); return e => CO.exp(x(e)); } else if (t.v === 'π' && !connu('π')) f = () => cx(Math.PI); else { if (est('(') && !l[i].esp && /^\p{Lu}/u.test(t.v) && !connu(t.v)) NT('fonction'); noms.add(t.v); f = e => e[t.v] || NT(t.v); } return t.bar ? e => { const v = f(e); return estM(v) ? NT('conjugué') : cx(v.x, -v.y); } : f; }
    if (t.k === 'f') {
      i++; if (t.v === 'vec') NT('vecteur'); let ex = null; if (est('^')) ex = expo(); let g;
      if (['binom', 'pgcd', 'PGCD'].includes(t.v)) { const a = l[i]; if (!a || a.k !== 'args') NT('deux nombres'); i++; const [p, q] = a.v.split(';').map(sous); return t.v === 'binom' ? e => { const n = entier(p(e)), k = entier(q(e)); if (n < 0) NT('binôme'); let r = 1; for (let j = 1; j <= k; j++) r = r * (n - k + j) / j; return cx(k < 0 || k > n ? 0 : Math.round(r)); } : e => cx(pgcdN(entier(p(e)), entier(q(e)))); }
      if (est('(')) g = groupe(); else { g = suite1(); while (l[i] && !l[i].esp && ['v', 'n'].includes(l[i].k)) { const a = g, b = suite1(); g = e => foisV(a(e), b(e)); } }
      const F = { cos: v => v.y ? NT('cos') : cx(Math.cos(v.x)), sin: v => v.y ? NT('sin') : cx(Math.sin(v.x)), tan: v => cx(Math.tan(reel(v))), exp: CO.exp, arg: v => cx(CO.arg(v)), barre: v => cx(v.x, -v.y), conj: v => cx(v.x, -v.y), Re: v => cx(v.x), Im: v => cx(v.y) }[t.v]; const r = e => { const v = g(e); return estM(v) ? NT('matrice') : F(v); }; return ex ? e => puisV(r(e), ex(e)) : r;
    }
    if (est('(')) return groupe();
    if (est('√')) { i++; const f = est('(') ? groupe() : simple(); return e => { const v = reel(f(e)); return v < -1e-9 ? NT('racine') : cx(Math.sqrt(Math.max(0, v))); }; }
    if (est('|')) { i++; barres++; const f = somme(); if (!est('|')) NT('barre'); i++; barres--; return e => { const v = f(e); return estM(v) ? NT('module') : cx(CO.mod(v)); }; }
    return NT('symbole ' + t.v);
  }
  function suite1() { let f = simple(); for (;;) { if (est('^')) { const a = f, b = expo(); f = e => puisV(a(e), b(e)); } else if (est('!')) { i++; const a = f; f = e => { let r = 1; const n = entier(a(e)); if (n < 0 || n > 20) NT('factorielle'); for (let k = 2; k <= n; k++) r *= k; return cx(r); }; } else return f; } }
  const colle = () => { let f = suite1(); while (serre && debut()) { const a = f, b = suite1(); f = e => foisV(a(e), b(e)); } return f; };
  function produit() { let f = colle(); for (;;) { const o = l[i] && l[i].k === 'o' && '*/'.includes(l[i].v) ? l[i++].v : !serre && debut() ? '*' : ''; if (!o) return f; let n = 0; if (est('-')) { i++; n = 1; } const a = f, b0 = colle(), b = n ? e => foisV(cx(-1), b0(e)) : b0; f = o === '*' ? e => foisV(a(e), b(e)) : e => foisV(a(e), invV(b(e))); } }
  function somme() { let n = est('-'); if (n || est('+')) i++; const p = produit(); let f = n ? e => foisV(cx(-1), p(e)) : p; while (est('+') || est('-')) { const s = l[i++].v, a = f, b = produit(); f = s === '+' ? e => plusV(a(e), b(e)) : e => plusV(a(e), foisV(cx(-1), b(e))); } return f; }
  const f = somme(); if (i < l.length) NT('reste'); return [f, noms];
}
// ----- Essais -----
const hasard = g => { let s = g * 7919 + 13; const u = () => (s = (s * 48271) % 2147483647) / 2147483647, E = (a, b) => a + Math.floor(u() * (b - a + 1)), nn = (a, b) => { let v; do v = E(a, b); while (!v); return v; }; return { E, nn, z: () => cx(nn(-4, 4), nn(-4, 4)), r: () => cx(Math.round((.3 + 1.1 * u()) * 100) / 100), M: () => { for (;;) { const m = [[nn(-3, 3), nn(-3, 3)], [nn(-3, 3), nn(-3, 3)]]; if (m[0][0] * m[1][1] - m[0][1] * m[1][0]) return m.map(l => l.map(v => cx(v))); } } }; };
const bez = (a, b) => b ? (([d, x, y]) => [d, y, x - Math.floor(a / b) * y])(bez(b, a - Math.floor(a / b) * b)) : [a, 1, 0], N_ = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? cx(v) : v]));
// Pour chaque démonstration : des valeurs qui respectent les hypothèses de l’énoncé. Absente : elle ne se prête pas à des essais numériques.
const VALEURS = {
  conjproduit: h => ({ z: h.z(), 'z\'': h.z() }), conjinverse: h => ({ z: h.z() }), conjpuissance: h => ({ z: h.z(), n: h.E(2, 5) }), binome: h => ({ a: h.z(), b: h.z(), n: h.E(2, 5) }), modulecarre: h => ({ z: h.z() }), moduleproduit: h => ({ z: h.z(), 'z\'': h.z() }), modulepuissance: h => ({ z: h.z(), n: h.E(2, 5) }),
  stabilite: h => ({ z: CO.exp(cx(0, h.E(1, 60) / 10)), 'z\'': CO.exp(cx(0, h.E(1, 60) / 10)) }), addition: h => ({ a: h.r(), b: h.r() }), expproduit: h => ({ θ: h.r(), 'θ\'': h.r() }), zna: h => ({ z: h.z(), a: h.z(), n: h.E(3, 5) }),
  un: h => { const n = h.E(3, 7), k = h.E(1, n - 1); return { n, k, θ: 2 * k * Math.PI / n, z: CO.exp(cx(0, 2 * k * Math.PI / n)) }; }, sommeun: h => { const n = h.E(3, 7); return { n, ω: CO.exp(cx(0, 2 * Math.PI / n)) }; }, angle: h => { const a = h.z(); return { a, b: CO.add(a, h.z()), c: CO.add(a, h.z()) }; },
  combinaison: h => { const a = h.nn(2, 6); return { a, b: a * h.nn(-4, 4), c: a * h.nn(-5, 5), u: h.nn(-4, 4), v: h.nn(-5, 5) }; }, congproduit: h => { const n = h.E(3, 9), a = h.nn(-9, 9), c = h.nn(-9, 9); return { n, a, c, b: a + n * h.nn(-3, 3), d: c + n * h.nn(-2, 3) }; },
  bezout: h => { const a = h.E(4, 30), b = h.E(4, 30), [d, u, v] = bez(a, b); return { a, b, d, u, v, m: d }; }, gauss: h => { let a, b; do { a = h.E(3, 9); b = h.E(3, 15); } while (pgcdN(a, b) > 1); const [, u, v] = bez(a, b); return { a, b, u, v, c: a * h.nn(-4, 4) }; },
  euclide: h => { const b = h.E(4, 9), q = h.E(2, 6), r = h.E(1, b - 1); return { a: b * q + r, b, q, r }; }, inversemod: h => { let a, n; do { a = h.E(3, 15); n = h.E(4, 12); } while (pgcdN(a, n) > 1); return { a, n }; }, fermat: h => { const p = [3, 5, 7][h.E(0, 2)]; return { p, a: p * h.E(0, 1) + h.E(1, p - 1) }; },
  inversible: h => { const A = h.M(); return { A, a: A[0][0], b: A[0][1], c: A[1][0], d: A[1][1], I: unM(2), I_2: unM(2) }; }, puissancemat: h => { const P = h.M(), D = [[cx(h.nn(-3, 3)), cx(0)], [cx(0), cx(h.nn(-3, 3))]]; return { P, D, A: foisV(foisV(P, D), invV(P)), n: h.E(2, 4), I: unM(2), I_2: unM(2) }; },
  suitemat: h => { let A, B; do { A = h.M(); B = plusV(unM(2), foisV(cx(-1), A)); } while (!CO.mod(CO.add(CO.mul(B[0][0], B[1][1]), foisV(cx(-1), CO.mul(B[0][1], B[1][0]))))); const col = () => [[cx(h.nn(-5, 5))], [cx(h.nn(-5, 5))]], C = col(), U = col(), X = foisV(invV(B), C), U1 = plusV(foisV(A, U), C), m = foisV(cx(-1), X); return { A, C, X, U_n: U, 'U_n+1': U1, V_n: plusV(U, m), 'V_n+1': plusV(U1, m), I: unM(2), I_2: unM(2) }; },
  markov: h => { const p = h.E(1, 9) / 10, q = h.E(1, 9) / 10, P = [[cx(1 - p), cx(p)], [cx(q), cx(1 - q)]], n = h.E(2, 4), z = [[cx(.3), cx(.7)]], pn = foisV(z, puisV(P, cx(n))); return { P, n, I: unM(2), I_2: unM(2), π_0: z, π_n: pn, 'π_n+1': foisV(pn, P) }; }
};
function essaie(id, texte, g, avant) {
  const h = hasard(g), env = { ...N_(VALEURS[id](h)), ...avant }, formes = {}, fixe = new Set(Object.keys(env)), lies = new Set(Object.keys(avant || {})), out = [], connu = c => c in env;
  texte.split('\n').forEach((ligne, nl) => {
    const [l, s] = lexV(ligne, connu), local = {}; let deb = 0;
    const chaines = []; let c = []; l.forEach(t => { if (t.k === 'stop') { if (c.length) chaines.push(c); c = []; } else c.push(t); }); if (c.length) chaines.push(c);
    for (const c0 of chaines) {
      let ch = c0, mo = null; const im = ch.findIndex(t => t.k === 'mod'); if (im > 0) { mo = ch[im].v; ch = ch.slice(0, im); }
      const cotes = [[]], rel = []; ch.forEach(t => { if (t.k === 'r') { rel.push(t.v); cotes.push([]); } else cotes[cotes.length - 1].push(t); }); if (!rel.length) continue;
      const av = s.slice(0, ch[0].a), ph = av.slice(Math.max(av.lastIndexOf('. '), av.lastIndexOf('. ')) + 1).normalize('NFD').replace(/\p{M}/gu, ''), hyp = HYP.test(ph) || /[⇔⇒⟺⟹]/.test(s);
      for (let k = 0; k < rel.length; k++) {
        const G = cotes[k], D = cotes[k + 1], o = { nl, k: out.length, src: G.length && D.length ? s.slice(G[0].a, D[D.length - 1].b).normalize('NFC') + (rel[k] === '≡' && mo ? ' [' + mo + ']' : '') : ligne, e: 'nt', g }; out.push(o);
        const lire = (x, serre) => arbreV(x, serre, connu), modes = [true, false]; let der = null;
        for (const mode of modes) { try {
          const [f, nf] = lire(G, mode), [d, nd] = lire(D, mode), noms = [...new Set([...nf, ...nd])], E = () => ({ ...env, ...local }), inc = noms.filter(n => !(n in env) && !(n in local));
          const m = mo && (rel[k] === '≡' || /π/.test(mo)) ? arbreV(lexV(mo, connu)[0], true, connu)[0](E()) : null; if (rel[k] === '≡' && !m) NT('modulo');
          const juste = e => { const x = f(e), y = d(e); if (m) { const q = (reel(x) - reel(y)) / reel(m); return Math.abs(q - Math.round(q)) < 1e-6; } return egalV(x, y); };
          // « n = 0 » ou « z = 0 » : un cas particulier, valable pour la ligne
          const seul = G.length === 1 && G[0].k === 'v' && !G[0].bar && noms.length === 1 && !nd.size && fixe.has(G[0].v); if (seul && !inc.length && !juste(E())) { local[G[0].v] = d(E()); der = { e: 'nt' }; break; }
          if (!inc.length) { const b = juste(E()); der = { e: b ? 'ok' : hyp ? 'nt' : 'ko' }; if (!b) { const x = f(E()), y = d(E()); der.v = noms.map(n => [n, E()[n]]); der.x = x; der.y = y; der.lie = noms.filter(n => lies.has(n)); } if (b) break; continue; }
          if (m || inc.length > 2) { der = der || { e: 'nt' }; continue; }
          const alea = u => { const a = { ...E() }; inc.forEach(n => a[n] = cx(h.E(2, 6) + u)); try { return juste(a); } catch (e) { return false; } }, vrai = alea(.37) || inc.every(n => /^[jkmnpqN]/.test(n)) && alea(0) && alea(0); if (vrai) { der = { e: 'ok' }; break; }
          const val = []; [f, d].forEach(q => { try { const v = q(E()); if (!estM(v)) val.push(v); else if (inc.length === 1) val.push(v); } catch (e) { /* contient l’inconnue */ } });
          const cand = val.filter(v => !estM(v)).flatMap(v => [cx(v.x), cx(v.y), cx(CO.mod(v)), cx(CO.arg(v))]), test = x => { try { return juste({ ...E(), ...x }); } catch (e) { return false; } }; let sol = null;
          if (inc.length === 1) {
            const n = inc[0], F = x => plusV(f({ ...E(), [n]: x }), foisV(cx(-1), d({ ...E(), [n]: x }))); val.forEach(v => { if (!sol && test({ [n]: v })) sol = { [n]: v }; });
            if (!sol) try { const b = F(cx(0)), a = plusV(F(cx(1)), foisV(cx(-1), b)); if (!estM(a) && CO.mod(a) > 1e-9) { const x = foisV(foisV(cx(-1), b), CO.inv(a)); if (test({ [n]: x }) && egalV(F(cx(2)), plusV(b, foisV(cx(2), a)))) sol = { [n]: x }; } } catch (e) { /* pas du premier degré */ }
            if (!sol) for (const v of cand) if (test({ [n]: v })) { sol = { [n]: v }; break; }
          } else if (val.some(v => !estM(v) && Math.abs(v.y) > 1e-6)) for (const v of cand) { for (const w of cand) if (!sol && test({ [inc[0]]: v, [inc[1]]: w })) sol = { [inc[0]]: v, [inc[1]]: w }; if (sol) break; }
          if (sol) { if (inc.length === 2) Object.assign(formes, sol); Object.assign(env, sol); Object.keys(sol).forEach(n => lies.add(n)); der = { e: 'def' }; break; } der = der || { e: 'nt' };
        } catch (e) { if (!/^nt/.test(e.message)) throw e; der = der || { e: 'nt' }; } }
        Object.assign(o, der);
      }
    }
  });
  return avant || !Object.keys(formes).length ? out : essaie(id, texte, g, formes); // z = a + ib, même écrit plus bas
}
// Quatre jeux de valeurs : une égalité n’est signalée que si un essai la contredit
function verifie(id, texte) {
  if (!VALEURS[id] || !texte.trim()) return null; const t = [1, 2, 3, 4].map(g => essaie(id, texte, g));
  return t[0].map((o, i) => { const l = t.map(x => x[i]).filter(Boolean), k = l.find(x => x.e === 'ko'); return k || (l.some(x => x.e === 'ok') ? { ...o, e: 'ok' } : l.some(x => x.e === 'def') ? { ...o, e: 'def' } : { ...o, e: 'nt' }); });
}
const montreV = v => { const r = x => nb(Math.round(x * 100) / 100, 2).replace(/,00$|(,\d)0$/, '$1'); if (estM(v)) return '(' + v.map(l => l.map(montreV).join(' ; ')).join(' | ') + ')'; const a = Math.abs(v.x) > 5e-3, b = Math.abs(v.y) > 5e-3, y = Math.abs(Math.abs(v.y) - 1) < 5e-3 ? '' : r(Math.abs(v.y)); return b ? (a ? r(v.x) + (v.y < 0 ? ' − ' : ' + ') : v.y < 0 ? '−' : '') + y + 'i' : r(v.x); };
return { verifie, montreV };
})();
