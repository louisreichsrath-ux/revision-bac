// Modèles à manipuler : un exemple concret par chapitre de physique et de SI, avec curseurs, objets à déplacer, temps et défis
const LX = (x, d = 1) => nb(x, d).replace('−', '-').replace(',', '{,}'), RAD = Math.PI / 180, borne = (x, a, b) => Math.max(a, Math.min(b, x));
const sci = x => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return LX(x / 10 ** e, 2) + '\\times10^{' + e + '}'; };
const hd = m => Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''); // durée, sans repasser à zéro après 24 h
const UNI = u => '\\ \\text{' + u + '}';
// Dessin : flèche, texte, courbe
function fl(x, y, dx, dy, col, nom = '', px = 6, py = -4) {
  const n = Math.hypot(dx, dy); if (n < 3) return ''; const u = dx / n, v = dy / n, h = Math.min(9, n * .6), a = x + dx, b = y + dy;
  return `<path d="M${x} ${y}L${a - u * h * .7} ${b - v * h * .7}" stroke="var(--${col})" stroke-width="3"/><path d="M${a} ${b}l${-u * h - v * h * .55} ${-v * h + u * h * .55}l${v * h * 1.1} ${-u * h * 1.1}z" fill="var(--${col})"/>${nom ? px === 'd' ? tx(a + u * 13, b + v * 11 + 4, nom, 'middle', col) : tx(a + px, b + py, nom, 'start', col) : ''}`;
}
const tx = (x, y, t, a = 'start', col = 'encre', st = '') => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:var(--${col});${st}">${t}</text>`;
const li2 = (d, col = 'encre', w = 1.5, plus_ = '') => `<path d="${d}" fill="none" stroke="var(--${col})" stroke-width="${w}" ${plus_}/>`;
const rc = (x, y, w, h, col, plus_ = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="var(--${col})" ${plus_}/>`;
const rond2 = (x, y, r, col, plus_ = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${col})" ${plus_}/>`;
const joli = x => { const p = 10 ** Math.floor(Math.log10(x)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(v => v >= x * .999); };
// Graphique : f(x) tracée entre x0 et x1, point courant
function graphe(b, [x0, x1], [y0, y1], l, o = {}) {
  const X = x => b.x + (x - x0) / (x1 - x0) * b.w, Y = y => b.y + b.h - (borne(y, y0, y1) - y0) / (y1 - y0) * b.h, z = Y(borne(0, y0, y1));
  return li2(`M${b.x} ${b.y - 6}V${b.y + b.h}M${b.x} ${z}H${b.x + b.w}`, 'gris', 1) + l.map(([f, col, st]) => { let d = ''; for (let i = 0; i <= 90; i++) { const x = x0 + (x1 - x0) * i / 90; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); } return li2(d, col, 2.2, st || ''); }).join('')
    + (o.t != null ? li2(`M${X(o.t)} ${b.y}V${b.y + b.h}`, 'gris', 1, 'stroke-dasharray="3 3"') + l.filter(z => !z[2]).map(([f, col]) => rond2(X(o.t), Y(f(o.t)), 4.5, col)).join('') : '')
    + tx(b.x + 4, b.y - 5, o.ny || '') + tx(b.x + b.w, b.y + b.h + 14, o.nx || '', 'end', 'gris') + (o.my !== undefined ? tx(b.x - 4, b.y + 6, o.my, 'end', 'gris') : '') + (o.mx !== undefined ? tx(b.x, b.y + b.h + 14, o.mx, 'start', 'gris') : '');
}
const memo = {}; // dernière simulation pas à pas de chaque modèle
const garde1 = (id, p, f) => { const k = JSON.stringify(p); if (!memo[id] || memo[id][0] !== k) memo[id] = [k, f()]; return memo[id][1]; };
const hasard = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/* Un modèle : t titre, d situation, hyp hypothèses, par [clé, nom, min, max, pas, départ, unité, décimales], ch choix [clé, nom, options, départ],
   dur(p) durée étudiée, vit secondes simulées par seconde réelle, ut unité du temps, t0 temps de départ, calc(p, t), H hauteur du dessin, dess, lect mesures, lois en LaTeX, dit phrase,
   prise objets à déplacer, defis [consigne, test, réglage solution, explication] */
const MOD = {};
MOD.h1 = {
  t: 'Mesurer une table au ruban', d: 'Tu mesures plusieurs fois une table dont la longueur de référence est 1 500 mm. Chaque trait est une mesure.', hyp: 'Mesures tirées au hasard par l’appli autour de la vraie valeur.',
  par: [['n', 'Nombre de mesures', 3, 200, 1, 10, ''], ['s', 'Dispersion de tes gestes', 1, 20, 1, 8, 'mm'], ['b', 'Ruban mal posé, décalage', -20, 20, 1, 0, 'mm']], btn: ['g', 'Refaire la série'],
  calc: p => garde1('h1', p, () => { const r = hasard(7 + (p.g || 0) * 101), v = Array.from({ length: p.n }, () => Math.round(1500 + p.b + p.s * gauss(r))), m = v.reduce((a, x) => a + x, 0) / p.n, s = Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / (p.n - 1)), u = s / Math.sqrt(p.n); return { v, m, s, u, z: u ? Math.abs(m - 1500) / u : 0 }; }),
  H: 180, dess(p, t, c) {
    const X = v => 170 + (v - 1500) * 2.4, N = {}; let g = '';
    c.v.forEach(v => { const k = Math.round(v / 2) * 2; N[k] = (N[k] || 0) + 1; }); const h = Math.min(9, 105 / Math.max(...Object.values(N)));
    Object.entries(N).forEach(([v, n]) => { if (Math.abs(v - 1500) < 70) g += rc(X(+v) - 2, 130 - n * h, 4, n * h - .5, 'bleu'); });
    return rc(X(c.m - 2 * c.u), 14, 4.8 * 2 * c.u, 116, 'pale') + g + li2('M8 130H332', 'encre') + li2(`M${X(1500)} 14V140`, 'vert', 2, 'stroke-dasharray="5 4"') + li2(`M${X(c.m)} 14V130`, 'orange', 2) + [1440, 1480, 1520, 1560].map(v => tx(X(v), 146, v, 'middle', 'gris')).join('') + tx(170, 164, 'longueur mesurée (mm)', 'middle', 'gris') + `<circle cx="14" cy="8" r="0"/>` + tx(8, 12, 'moyenne', 'start', 'orange') + tx(332, 12, 'référence', 'end', 'vert');
  },
  lect: (p, t, c) => [['Moyenne', nb(c.m, 1) + ' mm'], ['Écart type s', nb(c.s, 1) + ' mm'], ['Incertitude-type u', nb(c.u, 2) + ' mm'], ['Quotient', nb(c.z, 2)]],
  lois: (p, t, c) => [R`u(\bar x)=\dfrac{s}{\sqrt n}=\dfrac{${LX(c.s, 1)}}{\sqrt{${p.n}}}\approx${LX(c.u, 2)}\ \text{mm}`, R`\dfrac{|\bar x-x_{\text{ref}}|}{u(\bar x)}=\dfrac{${LX(Math.abs(c.m - 1500), 1)}}{${LX(c.u, 2)}}\approx${LX(c.z, 2)}`],
  dit: (p, t, c) => c.z <= 2 ? 'Quotient inférieur ou égal à 2 : la mesure est compatible avec la référence.' : p.b ? 'Quotient supérieur à 2 : la mesure n’est pas compatible. Le ruban décalé crée une erreur que la répétition ne corrige pas.' : 'Quotient supérieur à 2 : la mesure n’est pas compatible. Cela arrive parfois par hasard, refais la série.',
  defis: [['Garde une dispersion d’au moins 8 mm et obtiens une incertitude-type inférieure à 1 mm.', (p, t, c) => p.s >= 8 && c.u < 1, { n: 150, s: 8, b: 0 }, 'L’incertitude-type diminue comme √n. Avec s ≈ 8 mm, il faut n > 64. Prends une marge, car s varie d’une série à l’autre.'],
    ['Trouve un réglage où 100 mesures ou plus donnent un résultat non compatible.', (p, t, c) => p.n >= 100 && c.z > 2 && p.b !== 0, { n: 150, s: 8, b: 10 }, 'Un ruban décalé donne une erreur systématique. Répéter réduit u, mais pas le décalage : le quotient augmente.']]
};
MOD.h2 = {
  t: 'Une voiture sur la route', d: 'La voiture roule en ligne droite ou dans un virage. Le mobile est repéré toutes les 0,5 s. Fais glisser le temps et observe les vecteurs.', hyp: 'La voiture est ramenée à un point et son accélération tangentielle est constante.',
  ch: [['v', 'Trajectoire', [['l', 'Ligne droite'], ['c', 'Virage']], 'c']],
  par: [['v0', 'Vitesse au départ', 0, 15, 1, 8, 'm/s'], ['a', 'Accélération tangentielle', -3, 3, .5, .5, 'm/s²'], ['R', 'Rayon du virage', 20, 100, 5, 50, 'm']], dur: () => 4, vit: 1, t0: 1.5,
  calc(p, t) { const f = p.a < 0 ? p.v0 / -p.a : 1e9, s = t => { const u = Math.min(t, f); return p.v0 * u + p.a * u * u / 2; }, fini = t >= f, v = fini ? 0 : p.v0 + p.a * t; return { s, d: s(t), v, at: fini ? 0 : p.a, an: p.v === 'c' ? v * v / p.R : 0, f }; },
  H: 250, dess(p, t, c) {
    const droit = p.v === 'l', K = 1.1, r = p.R * K, P = s => droit ? [22 + s * 3.4, 150] : [170 + r * Math.sin(s / p.R), 125 + r * Math.cos(s / p.R)], [x, y] = P(c.d), th = c.d / p.R, tg = droit ? [1, 0] : [Math.cos(th), -Math.sin(th)], no = droit ? [0, 0] : [-Math.sin(th), -Math.cos(th)];
    let g = droit ? li2('M10 158H330', 'trait', 3) : `<circle cx="170" cy="125" r="${r}" fill="none" stroke="var(--trait)" stroke-width="10"/>` + rond2(170, 125, 2.5, 'gris');
    for (let k = 0; k * .5 <= t + 1e-9; k++) { const q = P(c.s(k * .5)); g += rond2(q[0].toFixed(1), q[1].toFixed(1), 3.5, 'clair'); }
    return g + rond2(x, y, 7, 'encre') + fl(x, y, tg[0] * c.v * 3, tg[1] * c.v * 3, 'bleu', 'v', 'd') + fl(x + no[0] * -7, y + no[1] * -7, tg[0] * c.at * 14, tg[1] * c.at * 14, 'vert', 'aT', 'd') + fl(x, y, no[0] * c.an * 6, no[1] * c.an * 6, 'orange', 'aN', 'd');
  },
  lect: (p, t, c) => [['Distance parcourue', nb(c.d, 1) + ' m'], ['Vitesse', nb(c.v, 1) + ' m/s'], ['Accél. tangentielle', nb(c.at, 1) + ' m/s²'], ['Accél. normale', nb(c.an, 2) + ' m/s²']],
  lois: (p, t, c) => [R`a_T=\dfrac{\mathrm dv}{\mathrm dt}=${LX(c.at)}\ \text{m/s}^2`, p.v === 'c' ? R`a_N=\dfrac{v^2}{R}=\dfrac{${LX(c.v, 1)}^2}{${p.R}}\approx${LX(c.v * c.v / p.R, 2)}\ \text{m/s}^2` : R`a_N=0`, R`a=\sqrt{a_T^2+a_N^2}\approx${LX(Math.hypot(c.at, c.an), 2)}\ \text{m/s}^2`],
  dit: (p, t, c) => !c.v ? 'La voiture est à l’arrêt.' : p.v === 'l' ? (c.at ? 'La vitesse change de valeur mais pas de direction : l’accélération est dans l’axe du mouvement.' : 'Mouvement rectiligne uniforme : l’accélération est nulle.') : c.at ? 'Dans le virage, la vitesse change de direction et de valeur : il y a deux composantes.' : 'Mouvement circulaire uniforme : la vitesse garde sa valeur, mais l’accélération n’est pas nulle. Elle est dirigée vers le centre.',
  defis: [['Obtiens un mouvement circulaire uniforme d’accélération 5,0 m/s².', (p, t, c) => p.v === 'c' && !p.a && Math.abs(c.an - 5) < .06, { v: 'c', v0: 10, a: 0, R: 20 }, 'Uniforme : accélération tangentielle nulle. Il faut v² / R = 5. Avec v = 10 m/s, R = 100 / 5 = 20 m.'],
    ['En ligne droite, pars à 10 m/s et arrête-toi en moins de 20 m.', (p, t, c) => p.v === 'l' && p.v0 === 10 && !c.v && c.d < 20, { v: 'l', v0: 10, a: -3, t: 3.5 }, 'L’arrêt a lieu à t = v₀ / |a|, après d = v₀² / (2|a|). Avec |a| = 3 m/s², d ≈ 16,7 m et t ≈ 3,3 s.']]
};
MOD.h3 = {
  t: 'Tirer un traîneau', d: 'Tu tires un traîneau, d’abord immobile, avec une corde horizontale. Puis tu lâches la corde. Déplace la pointe de la force, ou le traîneau le long de la piste.', hyp: 'Sol horizontal, force de traction et frottement constants, g = 9,81 N/kg. Le traîneau ne démarre que si F dépasse f.',
  par: [['F', 'Force de traction F', 0, 80, 5, 50, 'N'], ['f', 'Frottement f', 0, 40, 5, 15, 'N'], ['m', 'Masse m', 5, 40, 1, 20, 'kg'], ['d', 'Durée de la traction', 1, 5, .5, 3, 's']], dur: () => 8, vit: 1, t0: 1.5,
  mv(p) { const a1 = p.F > p.f ? (p.F - p.f) / p.m : 0, v1 = a1 * p.d, x1 = a1 * p.d * p.d / 2, a2 = -p.f / p.m, ar = !v1 ? 0 : p.f ? p.d + v1 / -a2 : 1e9; return { a1, ar, a: t => t < p.d ? a1 : t < ar && v1 ? a2 : 0, v: t => t <= p.d ? a1 * t : v1 ? Math.max(0, v1 + a2 * (t - p.d)) : 0, x: t => { if (t <= p.d) return a1 * t * t / 2; const u = Math.min(t, ar || t) - p.d; return v1 ? x1 + v1 * u + a2 * u * u / 2 : 0; } }; },
  calc(p, t) { const q = this.mv(p), tire = t < p.d; return { q, a: q.a(t), v: q.v(t), x: q.x(t), tire, F: tire ? p.F : 0, f: tire && !q.a1 ? p.F : q.v(t) > 1e-9 || tire ? p.f : 0, L: joli(Math.max(4, q.x(8))) }; },
  H: 280, ici: (p, t, c) => 66 + c.x / c.L * 160,
  dess(p, t, c) { // dessin proposé par Gemini, repris : F et f à la même échelle, P et N selon la masse
    const x = this.ici(p, t, c), y = 92, vm = Math.max(1, c.q.v(p.d)), w = p.m * 9.81 * .13, h = 8 + p.m * .5, s = Math.min(1, c.v / 6), n = v => +v.toFixed(1);
    const sapin = (a, b, k) => `<path d="M${a} ${b}l${-9 * k} ${-14 * k}h${5 * k}l${-6 * k} ${-11 * k}h${5 * k}l${5 * k} ${-12 * k}l${5 * k} ${12 * k}h${5 * k}l${-6 * k} ${11 * k}h${5 * k}z" fill="var(--trait)"/>`;
    const neige = c.v > .05 ? [0, 1, 2, 3, 4].map(k => { const u = (c.x * 1.7 + k / 5) % 1; return `<circle cx="${n(x - 24 - u * (10 + 26 * s))}" cy="${n(106 - Math.sin(u * Math.PI) * (3 + 12 * s) * (.6 + k % 3 * .3))}" r="${n(1.2 + 1.6 * (1 - u))}" fill="var(--clair)"/>`; }).join('') : '';
    return `<defs><linearGradient id="h3-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--trait)" stop-opacity=".7"/><stop offset="1" stop-color="var(--trait)" stop-opacity="0"/></linearGradient><linearGradient id="h3-caisse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--pale)"/><stop offset="1" stop-color="var(--clair)"/></linearGradient></defs>`
      + `<path d="M6 108V84q40 -26 84 -8t92 -10t92 4t60 -8V108z" fill="var(--fin)"/>` + sapin(26, 108, .9) + sapin(278, 108, 1) + sapin(300, 108, .7) + sapin(150, 108, .6)
      + `<rect x="6" y="108" width="328" height="24" fill="url(#h3-sol)"/>` + li2('M6 108H334', 'encre', 2) + [0, .25, .5, .75, 1].map(k => li2(`M${66 + 160 * k} 108v6`, 'encre', 1.4) + tx(66 + 160 * k, 150, nb(c.L * k, 2), 'middle', 'gris', 'font-size:12px')).join('') + tx(334, 150, 'm', 'end', 'gris', 'font-size:12px')
      + `<ellipse cx="${n(x)}" cy="110" rx="28" ry="3" fill="var(--encre)" opacity=".22"/>` + neige + (c.tire ? li2(`M${n(x + 23)} 98L336 88`, 'gris', 1.4) : li2(`M${n(x + 23)} 98q8 10 18 9t16 -1t18 0`, 'gris', 1.4))
      + `<rect x="${n(x - 16)}" y="${n(94 - h)}" width="32" height="${n(h)}" rx="2" fill="url(#h3-caisse)" stroke="var(--encre)" stroke-width="1.5"/>` + li2(`M${n(x - 16)} ${n(94 - h / 2)}h32`, 'gris', 1) + li2(`M${n(x - 22)} 95.5H${n(x + 21)}`, 'gris', 4, 'stroke-linecap="round"') + li2(`M${n(x - 13)} 97v9M${n(x + 11)} 97v9`, 'encre', 2) + li2(`M${n(x - 25)} 107H${n(x + 18)}q9 0 7 -10`, 'encre', 2.6, 'stroke-linecap="round"')
      + fl(x, 88, 0, w, 'encre') + tx(n(x - 9), n(Math.max(125, 88 + w)), 'P', 'end') + fl(x, 88, 0, -w, 'vert') + tx(n(x + 8), n(Math.min(88 - w + 6, 90 - h)), 'N', 'start', 'vert') + rond2(n(x), 88, 3, 'encre') + (c.tire ? fl(x + 24, y - 2, c.F, 0, 'bleu', c.F ? 'F' : '', -4, -18) : '') + fl(x - 24, y + 4, -c.f, 0, 'orange', c.f ? 'f' : '', 2, -9)
      + tx(334, 16, c.tire ? 'corde tendue' : 'corde lâchée', 'end', c.tire ? 'bleu' : 'gris', 'font-weight:600') + tx(8, 16, 'P et N : autre échelle', 'start', 'gris', 'font-size:12px')
      + graphe({ x: 40, y: 180, w: 280, h: 78 }, [0, 8], [0, vm * 1.1], [[c.q.v, 'bleu']], { t, ny: 'vitesse (m/s)', nx: 't = 8 s', mx: '0', my: nb(vm, 1) });
  },
  prise: [{ n: 'Pointe de la force', de(p, t, c) { return c.tire ? [this.ici(p, t, c) + 24 + p.F, 90] : null; }, vers(p, x, y, t, c) { return { F: x - this.ici(p, t, c) - 24 }; } },
    { n: 'Traîneau', de(p, t, c) { return [this.ici(p, t, c), 90]; }, vers(p, x, y, t, c) { const X = (x - 66) / 160 * c.L; if (!c.q.a1) return {}; let a = 0, b = 8; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (c.q.x(m) < X) a = m; else b = m; } return { t: a }; } }],
  lect: (p, t, c) => [['Distance x', nb(c.x, 2) + ' m'], ['Vitesse v', nb(c.v, 2) + ' m/s'], ['Accélération a', nb(c.a, 2) + ' m/s²'], ['Poids P = N', nb(p.m * 9.81, 0) + ' N']],
  lois: (p, t, c) => [R`\sum\vec F=m\vec a\;:\quad F-f=${LX(c.F)}-${LX(c.f)}=${LX(c.F - c.f)}\ \text N`, R`a=\dfrac{F-f}{m}=\dfrac{${LX(c.F - c.f)}}{${p.m}}\approx${LX(c.a, 2)}\ \text{m/s}^2`, R`\vec P+\vec N=\vec0\;:\quad N=mg\approx${LX(p.m * 9.81, 0)}\ \text N`],
  dit: (p, t, c) => c.tire ? (c.a ? 'La résultante est vers l’avant : la vitesse augmente régulièrement.' : p.F === 0 ? 'Aucune traction : le traîneau reste au repos.' : 'La traction ne dépasse pas le frottement : les forces se compensent et le traîneau reste au repos.') : c.v > 1e-9 ? (p.f ? 'Tu as lâché la corde. Seul le frottement agit dans l’axe : la vitesse diminue.' : 'Tu as lâché la corde et il n’y a pas de frottement : les forces se compensent, la vitesse reste constante. C’est la première loi de Newton.') : 'Le traîneau est arrêté.',
  defis: [['Obtiens un mouvement rectiligne uniforme : une vitesse constante, non nulle.', (p, t, c) => !c.a && c.v > 0, { F: 50, f: 0, m: 20, d: 3, t: 5 }, 'Sans frottement et la corde lâchée, la somme des forces est nulle : le traîneau garde sa vitesse. Il n’y a pas besoin de force pour entretenir un mouvement.'],
    ['Avec m = 20 kg et f = 10 N, obtiens une accélération de 2,0 m/s².', (p, t, c) => p.m === 20 && p.f === 10 && c.tire && Math.abs(c.a - 2) < .01, { F: 50, f: 10, m: 20, d: 3, t: 1 }, 'F − f = m a, donc F = 20 × 2,0 + 10 = 50 N.'],
    ['Avec un frottement non nul, arrête le traîneau entre 9 et 11 m.', (p, t, c) => p.f > 0 && !c.tire && !c.v && c.x >= 9 && c.x <= 11, { F: 55, f: 20, m: 20, d: 2, t: 6 }, 'Pendant 2 s : a = 1,75 m/s², puis v = 3,5 m/s et x = 3,5 m. Ensuite a = −1 m/s² : il parcourt encore 3,5² / 2 ≈ 6,1 m. Total : 9,6 m.']]
};
MOD.h4 = {
  t: 'Tir au panier', d: 'Le ballon part à 2,00 m du sol. Le panier est à 3,05 m. Tire sur la flèche pour choisir la vitesse, ou déplace le panier.', hyp: 'Sans frottement de l’air, g = 9,81 m/s², ballon de 0,60 kg ramené à un point.',
  par: [['v0', 'Vitesse initiale', 4, 12, .1, 7, 'm/s'], ['al', 'Angle de tir', 20, 75, 1, 45, '°'], ['D', 'Distance du panier', 3, 8, .1, 6, 'm']],
  dur: p => { const w = p.v0 * Math.sin(p.al * RAD); return (w + Math.sqrt(w * w + 4 * 9.81)) / 9.81; }, vit: .8, t0: .6,
  calc(p, t) { const vx = p.v0 * Math.cos(p.al * RAD), w = p.v0 * Math.sin(p.al * RAD), tp = p.D / vx, yp = 2 + w * tp - 4.905 * tp * tp; return { vx, w, vy: w - 9.81 * t, x: vx * t, y: 2 + w * t - 4.905 * t * t, dedans: Math.abs(yp - 3.05) < .12 && w - 9.81 * tp < 0, yp, tp, sol: tp > this.dur(p) }; },
  H: 270, X: x => 26 + x * 28, Y: y => 258 - y * 28,
  dess(p, t, c) {
    const { X, Y } = this, T = this.dur(p); let d = ''; for (let i = 0; i <= 60; i++) { const u = T * i / 60; d += (i ? 'L' : 'M') + X(c.vx * u).toFixed(1) + ' ' + Y(2 + c.w * u - 4.905 * u * u).toFixed(1); }
    return li2('M6 258H334', 'encre', 2) + li2(d, 'clair', 2, 'stroke-dasharray="4 4"') + li2(`M${X(p.D) + 14} 258V${Y(4)}M${X(p.D) + 13} ${Y(4)}V${Y(3)}`, 'gris', 3) + li2(`M${X(p.D) - 8} ${Y(3.05)}h18`, c.dedans ? 'vert' : 'orange', 4) + fl(X(0), Y(2), c.vx * 7, -c.w * 7, 'bleu', 'v₀') + rond2(X(c.x), Y(c.y), 7, 'orange') + fl(X(c.x), Y(c.y), c.vx * 5, 0, 'vert', 'vx', 3, 12) + fl(X(c.x), Y(c.y), 0, -c.vy * 5, 'vert', 'vy', 6, 4);
  },
  prise: [{ n: 'Vitesse initiale', de(p) { return [26 + p.v0 * 7 * Math.cos(p.al * RAD), 202 - p.v0 * 7 * Math.sin(p.al * RAD)]; }, vers: (p, x, y) => ({ v0: Math.hypot(x - 26, 202 - y) / 7, al: Math.atan2(202 - y, x - 26) / RAD }) }, { n: 'Panier', de(p) { return [27 + p.D * 28, 172.6]; }, vers: (p, x) => ({ D: (x - 27) / 28 }) }],
  lect: (p, t, c) => [['Position x', nb(c.x, 2) + ' m'], ['Hauteur y', nb(c.y, 2) + ' m'], ['Vitesse v', nb(Math.hypot(c.vx, c.vy), 2) + ' m/s'], ['Énergie mécanique', nb(.3 * (c.vx ** 2 + c.vy ** 2) + .6 * 9.81 * c.y, 1) + ' J']],
  lois: (p, t, c) => [R`v_x=v_0\cos\alpha\approx${LX(c.vx, 2)}\ \text{m/s}`, R`v_y=v_0\sin\alpha-gt\approx${LX(c.vy, 2)}\ \text{m/s}`, R`E_c+E_{pp}\approx${LX(.3 * (c.vx ** 2 + c.vy ** 2), 1)}+${LX(.6 * 9.81 * c.y, 1)}\ \text J`],
  dit: (p, t, c) => c.dedans ? 'Panier ! Le ballon passe dans l’anneau en descendant.' : c.sol ? 'Trop court : le ballon touche le sol avant le panier.' : (c.yp > 3.05 ? 'Trop haut : au niveau du panier, le ballon est à ' : 'Trop bas ou en montée : au niveau du panier, le ballon est à ') + nb(c.yp, 2) + ' m.',
  defis: [['Marque un panier à plus de 6 m.', (p, t, c) => p.D > 6 && c.dedans, { v0: 8.6, al: 55, D: 6.3 }, 'L’équation de la trajectoire donne y(6,3) ≈ 3,05 m pour α = 55° et v₀ ≈ 8,6 m/s.'],
    ['Place le ballon au sommet de sa trajectoire.', (p, t, c) => t > 0 && Math.abs(c.vy) < .15, { v0: 7, al: 45, D: 6, t: .5046 }, 'Au sommet, vy = 0, donc t = v₀ sin α / g ≈ 0,50 s. La composante vx, elle, n’est pas nulle.']]
};
const GM = 6.67e-11 * 5.97e24, RT = 6.37e6;
MOD.h5 = {
  t: 'Mettre un satellite en orbite', d: 'Règle le point le plus proche et le point le plus éloigné de la Terre. Les secteurs colorés sont balayés pendant des durées égales. Déplace le satellite.', hyp: 'Satellite soumis à la seule attraction de la Terre. Valeurs utilisées : G = 6,67 × 10⁻¹¹ unités SI, M = 5,97 × 10²⁴ kg, rayon 6 370 km.',
  par: [['a', 'Première altitude extrême', 400, 40000, 100, 5000, 'km'], ['b', 'Seconde altitude extrême', 400, 40000, 100, 30000, 'km']], ut: 'h', dt: 2,
  orb(p) { const r1 = RT + 1e3 * Math.min(p.a, p.b), r2 = RT + 1e3 * Math.max(p.a, p.b), A = (r1 + r2) / 2; return { r1, r2, A, e: (r2 - r1) / (r2 + r1), T: 2 * Math.PI * Math.sqrt(A ** 3 / GM) }; },
  dur(p) { return this.orb(p).T / 3600; }, reel: 10, t0: 1.6,
  E(M, e) { let E = M; for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; },
  calc(p, t) { const o = this.orb(p), E = this.E(2 * Math.PI * t * 3600 / o.T, o.e), r = o.A * (1 - o.e * Math.cos(E)); return { ...o, E, r, v: Math.sqrt(GM * (2 / r - 1 / o.A)) }; },
  H: 300, geo(c) { const k = Math.min(150 / c.A, 1), b = c.A * Math.sqrt(1 - c.e * c.e); return { k, b, P: E => [170 - c.A * k * Math.cos(E), 150 + b * k * Math.sin(E)], F: [170 - c.A * c.e * k, 150] }; },
  dess(p, t, c) {
    const g = this.geo(c), [fx, fy] = g.F, [x, y] = g.P(c.E); let s = '';
    for (let i = 0; i < 8; i++) { let d = `M${fx} ${fy}`; for (let j = 0; j <= 14; j++) { const q = g.P(this.E(2 * Math.PI * (i + j / 14) / 8, c.e)); d += `L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; } s += `<path d="${d}z" fill="var(--${i % 2 ? 'pale' : 'opale'})"/>`; }
    const d = Math.hypot(fx - x, fy - y); return s + `<ellipse cx="170" cy="150" rx="${c.A * g.k}" ry="${g.b * g.k}" fill="none" stroke="var(--encre)" stroke-width="1.5"/>` + rond2(fx, fy, Math.max(4, RT * g.k), 'bleu') + rond2(x, y, 7, 'encre') + fl(x, y, (fx - x) / d * Math.min(d, 34), (fy - y) / d * Math.min(d, 34), 'orange', 'F', 4, 12);
  },
  prise: [{ n: 'Satellite', de(p, t, c) { return this.geo(c).P(c.E); }, vers(p, x, y, t, c) { const g = this.geo(c); let E = Math.atan2((y - 150) / (g.b * g.k), -(x - 170) / (c.A * g.k)); if (E < 0) E += 2 * Math.PI; return { t: (E - c.e * Math.sin(E)) / (2 * Math.PI) * c.T / 3600 }; } }],
  lect: (p, t, c) => [['Période T', hd(Math.round(c.T / 60))], ['Demi-grand axe', nb(c.A / 1e3, 0) + ' km'], ['Distance au centre', nb(c.r / 1e3, 0) + ' km'], ['Vitesse', nb(c.v / 1e3, 2) + ' km/s']],
  lois: (p, t, c) => [R`\dfrac{T^2}{a^3}=\dfrac{(${sci(c.T)})^2}{(${sci(c.A)})^3}\approx${sci(c.T ** 2 / c.A ** 3)}\ \text s^2/\text m^3`, R`\dfrac{T^2}{a^3}=\dfrac{4\pi^2}{GM}\quad\text{ne dépend que de la Terre}`],
  dit: (p, t, c) => c.e < .005 ? 'Orbite circulaire : la vitesse garde la même valeur.' : 'Le satellite va plus vite quand il est proche de la Terre : les secteurs, tous de même aire, y sont plus larges.',
  defis: [['Trouve l’orbite circulaire du satellite géostationnaire (T ≈ 23 h 56 min).', (p, t, c) => Math.abs(p.a - p.b) <= 200 && Math.abs(c.T - 86164) < 900, { a: 35800, b: 35800 }, 'De T² / a³ = 4π² / (GM), on tire a ≈ 42 200 km. On retire le rayon de la Terre : altitude proche de 35 800 km.'],
    ['Avec deux altitudes bien différentes, place le satellite là où il va le plus vite.', (p, t, c) => c.e > .2 && c.r < 1.02 * c.r1, { a: 5000, b: 30000, t: 0 }, 'C’est le point le plus proche de la Terre. La loi des aires impose d’y balayer un secteur court et large.']]
};
MOD.h6 = {
  t: 'Faire chauffer l’eau du thé', d: 'La bouilloire électrique contient de l’eau à 20 °C. Une partie de l’énergie part dans l’air et dans la bouilloire.', hyp: 'c = 4 180 J/(kg·K), pertes proportionnelles à l’énergie électrique, arrêt automatique à 100 °C avant l’ébullition.',
  par: [['m', 'Masse d’eau', .2, 1.7, .1, 1, 'kg'], ['P', 'Puissance électrique', 500, 2400, 100, 1500, 'W'], ['k', 'Part des pertes', 0, 40, 5, 15, '%']], dur: () => 600, dt: 1, vit: 40, t0: 60,
  calc(p, t) { const f = p.m * 4180 * 80 / (p.P * (1 - p.k / 100)), u = Math.min(t, f), W = p.P * u, Q = -W * p.k / 100; return { f, u, W, Q, U: W + Q, th: 20 + (W + Q) / (p.m * 4180), fin: t >= f }; },
  H: 210, dess(p, t, c) {
    const h = p.m / 1.7 * 110, col = Math.round((c.th - 20) / 80 * 100), k = 120 / Math.max(c.W, 1), H = c.th * 1.4;
    return `<path d="M50 40L38 176H142L130 40z" fill="none" stroke="var(--encre)" stroke-width="3"/><path d="M132 64q34 0 26 60l-18 26" fill="none" stroke="var(--encre)" stroke-width="6"/><path d="M${40 + (174 - (174 - h)) * 12 / 136} ${174 - h}H${140 - h * 12 / 136}L140 174H40z" fill="color-mix(in srgb,var(--orange) ${col}%,var(--clair))"/>` + li2('M44 184H136', c.fin ? 'gris' : 'orange', 5) + rc(186, 36, 12, 144, 'fin', 'rx="6"') + rc(186, 180 - H, 12, H, 'orange', 'rx="6"') + rond2(192, 184, 10, 'orange') + tx(204, 184 - H, nb(c.th, 0) + ' °C')
      + rc(262, 180 - 120, 22, c.W ? 120 : 0, 'bleu') + rc(300, 180 - c.U * k, 22, c.U * k, 'vert') + rc(300, 180 - c.W * k, 22, -c.Q * k, 'orange') + li2('M254 180H332') + tx(273, 196, 'reçu', 'middle') + tx(311, 196, 'réparti', 'middle');
  },
  lect: (p, t, c) => [['Température', nb(c.th, 1) + ' °C'], ['Travail électrique W', nb(c.W / 1e3, 1) + ' kJ'], ['Chaleur Q', nb(c.Q / 1e3, 1) + ' kJ'], ['Variation ΔU', nb(c.U / 1e3, 1) + ' kJ']],
  lois: (p, t, c) => [R`\Delta U=W+Q=${LX(c.W / 1e3, 1)}${c.Q ? LX(c.Q / 1e3, 1) : '-0'}=${LX(c.U / 1e3, 1)}\ \text{kJ}`, R`\Delta U=mc\,(T_f-T_i)=${LX(p.m)}\times4180\times${LX(c.th - 20, 1)}\approx${LX(c.U / 1e3, 1)}\ \text{kJ}`],
  dit: (p, t, c) => c.fin ? 'L’eau est à 100 °C, la bouilloire s’est arrêtée à ' + Math.floor(c.f / 60) + ' min ' + Math.round(c.f % 60) + ' s.' : 'W est positif : l’eau reçoit de l’énergie électrique. Q est négatif : elle en cède à l’extérieur. Le reste augmente son énergie interne.',
  defis: [['Amène 1 kg d’eau à 80 °C (à 1 °C près) en 3 minutes au plus.', (p, t, c) => p.m === 1 && Math.abs(c.th - 80) <= 1 && t <= 180, { m: 1, P: 2000, k: 10, t: 139 }, 'ΔU = 1 × 4 180 × 60 ≈ 251 kJ. Avec 10 % de pertes et 2 000 W, 1 800 W chauffent l’eau : t ≈ 251 000 / 1 800 ≈ 139 s.'],
    ['Avec 20 % de pertes ou plus, augmente l’énergie interne de 100 kJ (à 3 kJ près).', (p, t, c) => p.k >= 20 && Math.abs(c.U - 1e5) <= 3e3, { m: 1, P: 1500, k: 20, t: 83 }, 'Il faut fournir W = 100 / 0,80 = 125 kJ. À 1 500 W, cela prend 125 000 / 1 500 ≈ 83 s.']]
};
MOD.h7 = {
  t: 'Une maison sans chauffage', d: 'Il fait 20 °C dedans quand le chauffage s’arrête. Choisis l’isolant et la température extérieure, puis laisse passer les heures.', hyp: 'Murs de 100 m², 20 cm de brique (λ = 0,80) plus ta couche. La maison a une seule température et une capacité thermique de 10 MJ/K. On néglige les fenêtres et l’air qui se renouvelle.',
  ch: [['l', 'Couche ajoutée', [['.04', 'Isolant'], ['.15', 'Bois'], ['1.5', 'Béton']], '.04']], par: [['e', 'Épaisseur de la couche', 0, 30, 1, 5, 'cm'], ['Te', 'Température dehors', -10, 15, 1, 0, '°C']], dur: () => 72, dt: .5, ut: 'h', vit: 7, t0: 6,
  calc(p, t) { const R1 = .2 / 80, R2 = p.e / 100 / (+p.l * 100), Rt = R1 + R2, tau = Rt * 1e7 / 3600, f = t => p.Te + (20 - p.Te) * Math.exp(-t / tau), T = f(t); return { R1, R2, Rt, tau, f, T, fi: (T - p.Te) / Rt }; },
  H: 270, dess(p, t, c) {
    const w = 6 + p.e * 1.1, n = borne(c.fi / 700, 0, 22), ch = Math.round(borne((c.T + 10) / 30, 0, 1) * 60);
    return `<path d="M60 62L140 18L220 62z" fill="var(--gris)"/><rect x="70" y="62" width="140" height="68" fill="color-mix(in srgb,var(--orange) ${ch}%,var(--clair))"/>` + rc(70, 62, 9, 68, 'orange') + rc(201, 62, 9, 68, 'orange') + rc(70 - w + 6, 62, w - 6, 68, 'vert') + rc(210, 62, w - 6, 68, 'vert') + li2('M10 130H330', 'encre', 2) + tx(140, 102, nb(c.T, 1) + ' °C', 'middle', 'encre', 'font-size:18px;font-weight:700') + tx(330, 34, 'dehors ' + nb(p.Te, 0) + ' °C', 'end') + (n > .5 ? `<g>${li2(`M${212 + w} 96h30`, 'orange', n)}<path d="M${242 + w} ${96 - n / 2 - 7}l14 ${n / 2 + 7}l-14 ${n / 2 + 7}z" fill="var(--orange)"/></g>` : '')
      + graphe({ x: 40, y: 160, w: 280, h: 80 }, [0, 72], [-10, 20], [[c.f, 'bleu'], [() => p.Te, 'gris', 'stroke-dasharray="4 4"']], { t, ny: 'température (°C)', nx: 't = 72 h', my: '20' });
  },
  lect: (p, t, c) => [['Température', nb(c.T, 1) + ' °C'], ['Flux perdu', nb(c.fi, 0) + ' W'], ['Résistance totale', nb(c.Rt * 1e3, 2) + ' mK/W'], ['Constante de temps τ', nb(c.tau, 1) + ' h']],
  lois: (p, t, c) => [R`R=\dfrac{e_1}{\lambda_1S}+\dfrac{e_2}{\lambda_2S}\approx${LX(c.R1 * 1e3, 2)}+${LX(c.R2 * 1e3, 2)}=${LX(c.Rt * 1e3, 2)}\ \text{mK/W}`, R`\Phi=\dfrac{T-T_e}{R}\approx${LX(c.fi, 0)}\ \text W`, R`T(t)=T_e+(T_0-T_e)\,e^{-t/\tau}\approx${LX(c.T, 1)}\ °\text C`],
  dit: (p, t, c) => p.l === '1.5' && p.e > 5 ? 'Le béton conduit bien la chaleur : même épais, il isole très peu.' : p.e ? 'Les résistances thermiques s’ajoutent. Plus la résistance est grande, plus la maison refroidit lentement.' : 'Sans isolant, le flux perdu est élevé et la maison refroidit vite.',
  defis: [['Par 0 °C dehors, au moment de la coupure (t = 0), perds moins de 1 500 W.', (p, t, c) => p.Te === 0 && t === 0 && c.fi < 1500, { l: '.04', e: 5, Te: 0, t: 0 }, 'Il faut R > 20 / 1 500 ≈ 13,3 mK/W. La brique donne 2,5, il manque 10,8 : e = 0,0108 × 0,04 × 100 ≈ 4,3 cm d’isolant.'],
    ['Par 0 °C dehors, garde au moins 18 °C après 10 heures.', (p, t, c) => p.Te === 0 && t >= 10 && c.T >= 18, { l: '.04', e: 14, Te: 0, t: 10 }, 'Il faut e^(−10/τ) ≥ 0,9, donc τ ≥ 95 h, soit R ≥ 34 mK/W. Cela demande environ 13 cm d’isolant.']]
};
MOD.h8 = {
  t: 'À quelle distance des enceintes ?', d: 'Déplace l’auditeur devant la scène. Ajoute des enceintes ou des bouchons d’oreilles.', hyp: 'Enceintes identiques, au même endroit, émettant dans toutes les directions, en plein air et sans obstacle.',
  par: [['r', 'Distance', 1, 100, 1, 10, 'm'], ['n', 'Nombre d’enceintes', 1, 8, 1, 2, ''], ['P', 'Puissance sonore de chacune', .1, 5, .1, 1, 'W'], ['A', 'Atténuation des bouchons', 0, 30, 1, 0, 'dB']],
  calc(p) { const f = r => p.n * p.P / (4 * Math.PI * r * r), I = f(p.r), L = 10 * Math.log10(I / 1e-12); return { I, L, R: L - p.A, f }; },
  H: 250, X: r => 30 + r * 2.9, dess(p, t, c) {
    let g = ''; for (let k = 0; k < 6; k++) g += `<circle cx="24" cy="70" r="${20 + k * 52}" fill="none" stroke="var(--clair)" stroke-width="${3.5 - k * .5}"/>`;
    for (let i = 0; i < p.n; i++) g += rc(8 + (i % 2) * 15, 96 - Math.floor(i / 2) * 15, 13, 13, 'encre') + rond2(14.5 + (i % 2) * 15, 102.5 - Math.floor(i / 2) * 15, 4, 'clair');
    const x = this.X(p.r); return g + li2('M4 112H336', 'encre', 2) + rond2(x, 72, 8, 'orange') + li2(`M${x} 80V98M${x} 98l-7 14M${x} 98l7 14M${x - 9} 88H${x + 9}`, 'orange', 3) + [0, 25, 50, 75, 100].map(r => tx(this.X(r), 127, r, 'middle', 'gris')).join('') + tx(336, 20, nb(c.R, 1) + ' dB', 'end', 'encre', 'font-size:22px;font-weight:700')
      + graphe({ x: 40, y: 158, w: 280, h: 68 }, [1, 100], [50, 130], [[r => 10 * Math.log10(c.f(r) / 1e-12) - p.A, 'bleu']], { t: p.r, ny: 'niveau reçu (dB)', nx: '100 m', my: '130', mx: '1 m' });
  },
  prise: [{ n: 'Auditeur', de(p) { return [this.X(p.r), 88]; }, vers: (p, x) => ({ r: (x - 30) / 2.9 }) }],
  lect: (p, t, c) => [['Intensité I', T('$' + sci(c.I) + '$') + ' W/m²'], ['Niveau avant bouchons', nb(c.L, 1) + ' dB'], ['Niveau reçu', nb(c.R, 1) + ' dB'], ['À distance double', nb(c.R - 20 * Math.log10(2), 1) + ' dB']],
  lois: (p, t, c) => [R`I=\dfrac{n\,P}{4\pi d^2}=\dfrac{${LX(p.n * p.P, 1)}}{4\pi\times${p.r}^2}\approx${sci(c.I)}\ \text W\cdot\text m^{-2}`, R`L=10\log\left(\dfrac{I}{I_0}\right)\approx${LX(c.L, 1)}\ \text{dB}`],
  dit: p => p.n === 2 ? 'Deux enceintes identiques donnent 3 dB de plus qu’une seule, pas le double.' : 'Chaque fois que tu doubles la distance, tu perds environ 6 dB.',
  defis: [['Avec 4 enceintes de 1 W et sans bouchons, descends sous 85 dB.', (p, t, c) => p.n === 4 && p.P === 1 && !p.A && c.L < 85, { r: 32, n: 4, P: 1, A: 0 }, '85 dB correspond à I = 10⁻¹² × 10^8,5 ≈ 3,2 × 10⁻⁴ W/m². Alors d = √(4 / (4π I)) ≈ 31,7 m.'],
    ['À 10 m d’une seule enceinte de 1 W, reçois 75 dB (à 0,5 dB près).', (p, t, c) => p.r === 10 && p.n === 1 && p.P === 1 && Math.abs(c.R - 75) <= .5, { r: 10, n: 1, P: 1, A: 14 }, 'I = 1 / (4π × 100) ≈ 8,0 × 10⁻⁴ W/m², soit L ≈ 89 dB. Il faut une atténuation de 14 dB.']]
};
// Couleur approchée d’une longueur d’onde visible
const coul = l => { const f = (a, b) => borne((l - a) / (b - a), 0, 1); let r = 0, g = 0, b = 0; if (l < 440) { r = .75 * (1 - f(400, 440)); b = 1; } else if (l < 490) { g = f(440, 490); b = 1; } else if (l < 510) { g = 1; b = 1 - f(490, 510); } else if (l < 580) { r = f(510, 580); g = 1; } else if (l < 645) { r = 1; g = 1 - f(580, 645); } else r = 1; return [r, g, b].map(x => Math.round(255 * x)).join(','); };
MOD.h9 = {
  t: 'Les fentes d’Young', d: 'Un laser éclaire deux fentes. Règle la lumière et les distances, puis déplace le point M sur l’écran.', hyp: 'Petits angles, D très grand devant b. La largeur des fentes crée l’enveloppe de diffraction. Couleurs approchées.',
  par: [['l', 'Longueur d’onde λ', 400, 700, 10, 600, 'nm'], ['b', 'Distance entre les fentes b', .1, .5, .05, .2, 'mm', 2], ['D', 'Distance à l’écran D', 1, 3, .1, 2, 'm'], ['a', 'Largeur de chaque fente a', .02, .1, .01, .04, 'mm', 2], ['x', 'Position du point M', -20, 20, .1, 0, 'mm']],
  calc(p) { const i = p.l * 1e-3 * p.D / p.b, f = x => { const u = Math.PI * p.a * x / (p.l * 1e-3 * p.D), s = Math.abs(u) < 1e-6 ? 1 : Math.sin(u) / u; return [Math.cos(Math.PI * x / i) ** 2 * s * s, s * s]; }; return { i, f, dl: p.b * p.x / p.D * 1e3, k: p.x / i, th: p.l * 1e-6 / p.a }; }, // i en mm, δ en nm
  H: 230, dess(p, t, c) {
    let g = ''; const rgb = coul(p.l); for (let k = 0; k < 160; k++) { const x = -20 + k * .25 + .125, v = Math.sqrt(c.f(x)[0]); g += `<rect x="${10 + k * 2}" y="20" width="2.2" height="60" fill="rgba(${rgb},${v.toFixed(3)})"/>`; }
    const X = 170 + p.x * 8; return '<rect x="10" y="20" width="320" height="60" fill="#0B1216"/>' + g + li2(`M${X} 14V200`, 'orange', 2) + tx(X + (p.x > 15 ? -6 : 6), 14, 'M', p.x > 15 ? 'end' : 'start', 'orange') + graphe({ x: 10, y: 108, w: 320, h: 92 }, [-20, 20], [0, 1], [[x => c.f(x)[1], 'gris', 'stroke-dasharray="4 4"'], [x => c.f(x)[0], 'bleu']], { ny: 'intensité lumineuse', nx: '20 mm', mx: '−20 mm' }) + li2(`M170 214h${Math.min(160, c.i * 8)}m0 -4v8M170 210v8`, 'vert', 2) + tx(170 + Math.min(160, c.i * 8) / 2, 230, 'i', 'middle', 'vert');
  },
  prise: [{ n: 'Point M', de: p => [170 + p.x * 8, 50], vers: (p, x) => ({ x: (x - 170) / 8 }) }],
  lect: (p, t, c) => [['Interfrange i', nb(c.i, 2) + ' mm'], ['Différence de marche δ', nb(c.dl, 0) + ' nm'], ['Quotient δ / λ', nb(c.k, 2)], ['Angle de diffraction θ', nb(c.th * 1e3, 1) + ' mrad']],
  lois: (p, t, c) => [R`i=\dfrac{\lambda D}{b}=\dfrac{${p.l}\times10^{-9}\times${LX(p.D)}}{${LX(p.b, 2)}\times10^{-3}}\approx${LX(c.i, 2)}\ \text{mm}`, R`\delta\approx\dfrac{b\,x}{D}\approx${LX(c.dl, 0)}\ \text{nm}\approx${LX(c.k, 2)}\,\lambda`],
  dit: (p, t, c) => { const r = Math.abs(c.k - Math.round(c.k)); return r < .06 ? 'δ est un multiple entier de λ : interférences constructives, la frange est brillante.' : r > .44 ? 'δ est un multiple impair de λ/2 : interférences destructives, la frange est sombre.' : 'M est entre une frange brillante et une frange sombre.'; },
  defis: [['Avec λ = 500 nm, obtiens une interfrange de 5,0 mm.', (p, t, c) => p.l === 500 && Math.abs(c.i - 5) < .06, { l: 500, b: .2, D: 2 }, 'i = λD / b. Avec D = 2,0 m : b = 500 × 10⁻⁹ × 2,0 / (5,0 × 10⁻³) = 0,20 mm.'],
    ['Place M au milieu d’une frange sombre.', (p, t, c) => Math.abs(Math.abs(c.k % 1) - .5) < .03, { l: 600, b: .2, D: 2, x: 3 }, 'Il faut δ = (k + ½) λ, donc x = i/2 pour la première : ici 6,0 / 2 = 3,0 mm.']]
};
MOD.h10 = {
  t: 'Le passage d’une ambulance', d: 'L’ambulance roule tout droit vers toi, puis s’éloigne. Chaque cercle est un front d’onde, émis toutes les 0,1 s. Déplace l’ambulance.', hyp: 'Vitesse du son : 340 m/s. L’observateur est fixe et tout près de la route. Les fronts sont dessinés à l’échelle.',
  par: [['v', 'Vitesse de l’ambulance', 0, 60, 1, 25, 'm/s'], ['f', 'Fréquence émise', 200, 1000, 50, 600, 'Hz']], dur: () => 6, dt: .05, vit: 1, t0: 1,
  calc(p, t) { const x = (t - 3) * p.v - (p.v ? 0 : 60), ap = x < 0, fr = p.v ? p.f * 340 / (340 + (ap ? -p.v : p.v)) : p.f; return { x, ap, fr, df: fr - p.f }; },
  H: 230, dess(p, t, c) {
    const K = .8, X = x => 170 + x * K; let g = ''; for (let k = 0; k < 9; k++) { const d = k * .1 + t % .1; g += `<circle cx="${X(c.x - p.v * d)}" cy="110" r="${340 * d * K}" fill="none" stroke="var(--clair)" stroke-width="2"/>`; }
    const x = X(c.x); return li2('M0 128H340', 'trait', 6) + g + rc(x - 14, 102, 28, 16, 'encre', 'rx="3"') + rc(x - 4, 98, 8, 4, 'orange') + rond2(x - 8, 119, 4, 'encre') + rond2(x + 8, 119, 4, 'encre') + rond2(170, 140, 6, 'orange') + li2('M170 146v22M170 168l-6 14M170 168l6 14', 'orange', 3) + tx(170, 200, 'tu entends ' + nb(c.fr, 0) + ' Hz', 'middle', 'encre', 'font-size:17px;font-weight:700') + fl(x, 92, p.v, 0, 'bleu', 'v');
  },
  prise: [{ n: 'Ambulance', de: (p, t, c) => p.v ? [170 + c.x * .8, 110] : null, vers: (p, x) => ({ t: 3 + (x - 170) / .8 / p.v }) }],
  lect: (p, t, c) => [['Fréquence émise', p.f + ' Hz'], ['Fréquence reçue', nb(c.fr, 1) + ' Hz'], ['Décalage Δf', nb(c.df, 1) + ' Hz'], ['Vitesse', nb(p.v * 3.6, 0) + ' km/h']],
  lois: (p, t, c) => [!p.v ? R`v=0\;:\quad f_R=f_E` : c.ap ? R`f_R=f_E\,\dfrac{c}{c-v}=${p.f}\times\dfrac{340}{340-${p.v}}\approx${LX(c.fr, 1)}\ \text{Hz}` : R`f_R=f_E\,\dfrac{c}{c+v}=${p.f}\times\dfrac{340}{340+${p.v}}\approx${LX(c.fr, 1)}\ \text{Hz}`],
  dit: (p, t, c) => !p.v ? 'L’ambulance est à l’arrêt : les fronts sont centrés, tu entends la fréquence émise.' : c.ap ? 'Elle approche : les fronts sont resserrés devant elle, le son est plus aigu.' : 'Elle s’éloigne : les fronts sont plus espacés derrière elle, le son est plus grave.',
  defis: [['Sirène à 600 Hz : obtiens un décalage de +50 Hz (à 2 Hz près).', (p, t, c) => p.f === 600 && Math.abs(c.df - 50) <= 2, { v: 26, f: 600, t: 1 }, 'En approche : Δf = f v / (c − v). Donc v = c Δf / (f + Δf) = 340 × 50 / 650 ≈ 26 m/s.'],
    ['Sirène à 500 Hz : trouve la vitesse si tu entends 450 Hz (à 2 Hz près).', (p, t, c) => p.f === 500 && Math.abs(c.fr - 450) <= 2, { v: 38, f: 500, t: 5 }, 'Le son est plus grave : elle s’éloigne. 500 × 340 / (340 + v) = 450 donne v ≈ 38 m/s.']]
};
MOD.h11 = {
  t: 'Arracher des électrons', d: 'Une lumière éclaire une plaque de métal. Change la couleur, l’intensité et le métal, puis lance le temps.', hyp: 'h = 6,63 × 10⁻³⁴ J·s, c = 3,00 × 10⁸ m/s, 1 eV = 1,60 × 10⁻¹⁹ J. Trois métaux fictifs, valeurs choisies pour l’appli. La vitesse des électrons à l’écran est ralentie.',
  ch: [['W', 'Travail d’extraction', [['2.1', '2,1 eV'], ['3', '3,0 eV'], ['4.3', '4,3 eV']], '2.1']], par: [['l', 'Longueur d’onde', 200, 700, 5, 650, 'nm'], ['I', 'Intensité lumineuse', 1, 10, 1, 4, '']], dur: () => 10, vit: 1, t0: 3,
  calc(p) { const E = 6.63e-34 * 3e8 / (p.l * 1e-9) / 1.6e-19, K = E - p.W; return { E, K, v: K > 0 ? Math.sqrt(2 * K * 1.6e-19 / 9.11e-31) : 0, ls: 6.63e-34 * 3e8 / (p.W * 1.6e-19) * 1e9 }; },
  H: 220, dess(p, t, c) {
    const uv = p.l < 400, col = uv ? 'var(--gris)' : `rgb(${coul(p.l)})`; let g = '';
    for (let i = 0; i < p.I; i++) { const u = (t * .5 + i / p.I) % 1, x = 30 + u * 130, y = 20 + (i * 37 % 60) + u * 90; let d = ''; for (let k = 0; k <= 16; k++) d += (k ? 'L' : 'M') + (x - 14 + k * 1.75 + 2.5 * Math.sin(k * 14 * 600 / p.l / 10)).toFixed(1) + ' ' + (y - 10 + k * 1.2 - 2.5 * Math.sin(k * 14 * 600 / p.l / 10)).toFixed(1); g += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2"/>`; }
    if (c.K > 0) for (let i = 0; i < p.I; i++) { const s = 30 + 42 * Math.sqrt(c.K), q = (t * s + i * 170 / p.I) % 170; g += rond2((172 + q * .8).toFixed(1), (110 + (i * 37 % 50) - q * (.25 + (i % 3) * .2)).toFixed(1), 4.5, 'orange'); }
    const y = E => 196 - E * 24; return rc(160, 96, 12, 104, 'encre') + tx(166, 214, 'métal', 'middle') + g + tx(8, 14, uv ? 'ultraviolet, invisible' : 'lumière visible', 'start', 'gris') + li2('M250 196H336') + rc(258, y(c.E), 26, c.E * 24, 'bleu') + rc(300, y(Math.min(c.E, p.W)), 26, Math.min(c.E, p.W) * 24, 'clair') + (c.K > 0 ? rc(300, y(c.E), 26, c.K * 24, 'orange') : '') + li2(`M250 ${y(p.W)}H336`, 'encre', 1.5, 'stroke-dasharray="4 3"') + tx(271, 212, 'photon', 'middle') + tx(313, 212, 'bilan', 'middle');
  },
  lect: (p, t, c) => [['Énergie d’un photon', nb(c.E, 2) + ' eV'], ['Énergie cinétique max.', c.K > 0 ? nb(c.K, 2) + ' eV' : 'aucun électron'], ['Vitesse maximale', c.K > 0 ? nb(c.v / 1e3, 0) + ' km/s' : 'aucun électron'], ['Longueur d’onde seuil', nb(c.ls, 0) + ' nm']],
  lois: (p, t, c) => [R`E=\dfrac{hc}{\lambda}\approx${LX(c.E, 2)}\ \text{eV}`, c.K > 0 ? R`E_{c,\max}=h\nu-W_{\text{ext}}\approx${LX(c.E, 2)}-${LX(p.W, 1)}=${LX(c.K, 2)}\ \text{eV}` : R`h\nu\leqslant W_{\text{ext}}\;:\quad\text{pas d’effet photoélectrique}`],
  dit: (p, t, c) => c.K > 0 ? 'Chaque photon a assez d’énergie. Plus d’intensité donne plus d’électrons, mais pas des électrons plus rapides.' : 'Chaque photon a trop peu d’énergie. Augmenter l’intensité ajoute des photons, mais aucun ne suffit.',
  defis: [['Avec une lumière visible (400 nm ou plus), arrache des électrons.', (p, t, c) => p.l >= 400 && c.K > 0, { W: '2.1', l: 500 }, 'Il faut λ inférieure à la longueur d’onde seuil hc / W. Pour 2,1 eV, elle vaut environ 592 nm.'],
    ['Règle l’énergie cinétique maximale à 1,0 eV (à 0,05 eV près).', (p, t, c) => Math.abs(c.K - 1) <= .05, { W: '2.1', l: 400 }, 'Il faut un photon de 3,1 eV, donc λ ≈ 1 243 / 3,1 ≈ 401 nm.'],
    ['Montre que l’intensité ne suffit pas : intensité 10 et aucun électron.', (p, t, c) => p.I === 10 && c.K <= 0, { W: '4.3', l: 400, I: 10 }, 'Avec 4,3 eV, même une lumière violette intense n’arrache rien : un photon de 400 nm n’apporte que 3,1 eV.']]
};
