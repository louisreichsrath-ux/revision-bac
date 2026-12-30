// Modèles à manipuler, sciences de l’ingénieur
const MATS = { pla: ['plastique PLA', 3e9, 1250, 25], bois: ['contreplaqué', 8e9, 600, 4], alu: ['aluminium', 7e10, 2700, 8] }; // E en Pa, kg/m³, €/kg
MOD.s1 = {
  t: 'Prototyper une étagère', d: 'Cahier des charges : porter 3 kg au bout d’une planche fixée au mur, avec une avancée d’au moins 200 mm, une flèche de 2 mm au plus, 320 g au plus et 8 € au plus. Change le prototype jusqu’à tout respecter.', hyp: 'Planche encastrée dans le mur, charge au bout, poids propre négligé. Formule de la flèche donnée (hors programme). Propriétés des matériaux arrondies et prix inventés pour l’exercice.',
  ch: [['M', 'Matériau', [['pla', 'Plastique PLA'], ['bois', 'Contreplaqué'], ['alu', 'Aluminium']], 'pla']],
  par: [['e', 'Épaisseur', 2, 30, 1, 6, 'mm'], ['b', 'Largeur', 40, 200, 10, 100, 'mm'], ['L', 'Avancée', 100, 400, 10, 250, 'mm']],
  calc(p) { const [, E, ro, pr] = MATS[p.M], I = p.b / 1e3 * (p.e / 1e3) ** 3 / 12, F = 3 * 9.81, L = p.L / 1e3, f = F * L ** 3 / (3 * E * I) * 1e3, m = L * p.b / 1e3 * p.e / 1e3 * ro * 1e3, eu = m / 1e3 * pr; return { f, m, eu, ok: [p.L >= 200, f <= 2, m <= 320.0001, eu <= 8] }; },
  H: 210, dess(p, t, c) {
    const L = p.L * .62, f = Math.min(c.f * 4, 80), h = Math.max(3, p.e * .8), y = x => 70 + f * (3 * (x / L) ** 2 - (x / L) ** 3) / 2; let a = '', b = ''; for (let i = 0; i <= 20; i++) { const x = L * i / 20; a += (i ? 'L' : 'M') + (40 + x).toFixed(1) + ' ' + y(x).toFixed(1); b = 'L' + (40 + x).toFixed(1) + ' ' + (y(x) + h).toFixed(1) + b; }
    return rc(26, 10, 14, 150, 'gris') + li2(`M40 70H${40 + L}`, 'gris', 1, 'stroke-dasharray="4 4"') + `<path d="${a}${b}z" fill="var(--${p.M === 'bois' ? 'orange' : p.M === 'alu' ? 'clair' : 'bleu'})"/>` + rc(26 + L, y(L) - 24, 24, 24, 'encre', 'rx="3"') + tx(38 + L, y(L) - 28, '3 kg', 'middle') + (c.f > .3 ? li2(`M${58 + L} 70v${f}`, c.ok[1] ? 'vert' : 'orange', 2) : '') + tx(330, 154, 'flèche agrandie', 'end', 'gris')
      + ['avancée', 'flèche', 'masse', 'prix'].map((n, i) => rond2(44 + i * 80, 184, 9, c.ok[i] ? 'vert' : 'orange') + tx(44 + i * 80, 189, c.ok[i] ? '✓' : '✗', 'middle', 'carte', 'font-weight:700') + tx(44 + i * 80, 208, n, 'middle')).join('');
  },
  prise: [{ n: 'Avancée de la planche', de: (p, t, c) => [38 + p.L * .62, 70 + Math.min(c.f * 4, 80) - 12], vers: (p, x) => ({ L: (x - 38) / .62 }) }],
  lect: (p, t, c) => [['Flèche', nb(c.f, 2) + ' mm (2 au plus)'], ['Masse', nb(c.m, 0) + ' g (320 au plus)'], ['Prix', nb(c.eu, 2) + ' € (8 au plus)'], ['Avancée', p.L + ' mm (200 au moins)']],
  lois: (p, t, c) => [R`f=\dfrac{4FL^3}{E\,b\,e^3}\approx${LX(c.f, 2)}\ \text{mm}`, R`m=\rho\,L\,b\,e\approx${LX(c.m, 0)}\ \text g`],
  dit: (p, t, c) => c.ok.every(Boolean) ? 'Tous les critères sont respectés : ce prototype répond au besoin.' : 'Critères non respectés : ' + ['avancée', 'flèche', 'masse', 'prix'].filter((_, i) => !c.ok[i]).join(', ') + '. Modifie une chose à la fois, puis compare : c’est une itération.',
  defis: [['Respecte tout le cahier des charges avec du plastique PLA.', (p, t, c) => p.M === 'pla' && c.ok.every(Boolean), { M: 'pla', e: 12, b: 100, L: 200 }, 'La flèche varie comme L³ et comme 1/e³. Réduis l’avancée à 200 mm, puis augmente l’épaisseur : à 12 mm, la flèche est de 1,8 mm pour 300 g.'],
    ['Respecte-le avec moins de 120 g.', (p, t, c) => c.m < 120 && c.ok.every(Boolean), { M: 'bois', e: 9, b: 100, L: 200 }, 'Le contreplaqué est plus rigide que le PLA et deux fois plus léger. Avec 9 mm d’épaisseur : 1,6 mm de flèche et 108 g.']]
};
MOD.s2 = {
  t: 'Un store qui décide seul', d: 'Le store sort quand il y a du soleil et rentre quand le vent est trop fort. Change la météo, puis laisse passer le temps.', hyp: 'Seuils choisis pour l’exemple : 30 klx et 40 km/h. Le mouvement complet dure 15 s. À t = 0, le store est dans la position opposée à l’ordre reçu.',
  par: [['l', 'Luminosité', 0, 100, 5, 20, 'klx'], ['w', 'Vent', 0, 80, 5, 10, 'km/h']], dur: () => 20, vit: 3, t0: 20,
  calc(p, t) { const so = p.l > 30 && p.w <= 40, a = Math.min(1, t / 15); return { so, x: so ? a : 1 - a, et: a < 1 ? (so ? 'Sortie' : 'Rentrée') : so ? 'Sorti' : 'Rentré', bouge: a < 1 }; },
  H: 270, dess(p, t, c) {
    const w = 20 + c.x * 80, E = [['Rentré', 60, 176], ['Sortie', 200, 176], ['Sorti', 200, 246], ['Rentrée', 60, 246]];
    return rc(8, 20, 70, 110, 'fin') + rc(22, 74, 30, 56, 'clair') + li2('M4 130H336', 'encre', 2) + `<path d="M78 44L${78 + w} ${44 + w * .32}v8L78 56z" fill="var(--orange)"/>` + rond2(220, 36, 8 + p.l * .1, p.l > 30 ? 'orange' : 'clair') + tx(220, 70, p.l + ' klx', 'middle') + [0, 1, 2].map(i => li2(`M${270} ${22 + i * 12}h${6 + p.w * .7}`, p.w > 40 ? 'orange' : 'gris', 3)).join('') + tx(294, 70, p.w + ' km/h', 'middle') + tx(78, 122, '', 'start')
      + tx(210, 104, c.bouge ? 'moteur en marche' : 'moteur arrêté', 'middle', c.bouge ? 'bleu' : 'gris') + li2('M105 176H155M200 191V231M155 246H105M60 231V191', 'gris', 2) + [[155, 176, '-9 -5v10z'], [200, 231, '-5 -9h10z'], [105, 246, '9 -5v10z'], [60, 191, '-5 9h10z']].map(([x, y, d]) => `<path d="M${x} ${y}l${d}" fill="var(--gris)"/>`).join('') + E.map(([n, x, y]) => rc(x - 45, y - 15, 90, 30, n === c.et ? 'bleu' : 'fin', 'rx="15"') + tx(x, y + 5, n, 'middle', n === c.et ? 'carte' : 'encre', n === c.et ? 'font-weight:700' : '')).join('') + tx(254, 214, '[fin de course]', 'start', 'gris', 'font-size:11px');
  },
  lect: (p, t, c) => [['État actif', c.et], ['Soleil > 30 klx', p.l > 30 ? 'vrai' : 'faux'], ['Vent > 40 km/h', p.w > 40 ? 'vrai' : 'faux'], ['Ouverture', nb(c.x * 100, 0) + ' %']],
  lois: p => [R`\text{sortir}=\text{soleil}\;\text{ET}\;(\text{NON vent fort})=${+(p.l > 30)}\;\text{ET}\;${+(p.w <= 40)}=${+(p.l > 30 && p.w <= 40)}`],
  dit: (p, t, c) => (p.w > 40 ? 'Vent fort : la sécurité passe avant le confort, l’ordre est de rentrer.' : p.l > 30 ? 'Soleil et vent acceptable : l’ordre est de sortir.' : 'Pas assez de soleil : l’ordre est de rentrer.') + (c.bouge ? ' Le moteur tourne jusqu’au capteur de fin de course.' : ' La transition est franchie, le moteur est arrêté.'),
  defis: [['Amène le système dans l’état « Sorti ».', (p, t, c) => c.et === 'Sorti', { l: 60, w: 10, t: 20 }, 'Il faut plus de 30 klx et au plus 40 km/h de vent, puis attendre la fin de course (15 s).'],
    ['En plein soleil, montre l’état où la sécurité garde le store rentré.', (p, t, c) => p.l > 30 && c.et === 'Rentré', { l: 80, w: 55, t: 20 }, 'Le vent dépasse 40 km/h : la condition « NON vent fort » est fausse, donc l’ordre de sortir aussi.']]
};
MOD.s3 = {
  t: 'L’autonomie d’une trottinette', d: 'Règle la vitesse, la charge et la pente. La largeur des flux montre où part la puissance de la batterie.', hyp: 'Résistance au roulement 0,015 ; air : 0,6 m² de surface efficace et 1,2 kg/m³ ; rendements choisis : variateur 0,95, moteur 0,82, transmission 0,95. Vitesse constante.',
  par: [['v', 'Vitesse', 5, 25, 1, 20, 'km/h'], ['m', 'Masse totale', 50, 120, 5, 90, 'kg'], ['a', 'Pente', 0, 8, .5, 0, '%'], ['W', 'Énergie de la batterie', 200, 600, 20, 360, 'Wh']],
  calc(p) { const v = p.v / 3.6, th = Math.atan(p.a / 100), Fr = .015 * p.m * 9.81 * Math.cos(th), Fa = .36 * v * v, Fp = p.m * 9.81 * Math.sin(th), F = Fr + Fa + Fp, Pu = F * v, eta = .95 * .82 * .95, Pb = Pu / eta; return { v, Fr, Fa, Fp, F, Pu, eta, Pb, h: p.W / Pb, d: p.W / Pb * p.v }; },
  H: 210, dess(p, t, c) {
    const k = 70 / Math.max(c.Pb, 1), P = [c.Pb, c.Pb * .95, c.Pb * .95 * .82, c.Pu], N = ['Batterie', 'Variateur', 'Moteur', 'Roue'], X = [8, 92, 176, 260]; let g = '';
    const inc = `<g transform="rotate(${-Math.atan(p.a / 100) / RAD} 60 200)">` + li2('M0 200H340', 'encre', 2) + rond2(130, 192, 8, 'encre') + rond2(170, 192, 8, 'encre') + li2('M130 184H168L160 150M154 150h12', 'bleu', 4) + rond2(144, 132, 6, 'orange') + li2('M144 138V164M144 146L160 151M144 164l-4 18M144 164l6 18', 'orange', 3) + fl(178, 176, borne(c.F * .5, 4, 60), 0, 'vert', 'F') + '</g>';
    N.forEach((n, i) => { const h = P[i] * k; g += rc(X[i], 28, 72, 62, 'carte', 'stroke="var(--encre)" rx="4"') + tx(X[i] + 36, 20, n, 'middle') + rc(X[i], 59 - h / 2 * .8, 72, h * .8, 'pale') + tx(X[i] + 36, 64, nb(P[i], 0) + ' W', 'middle', 'encre', 'font-weight:700'); if (i) { const d = (P[i - 1] - P[i]) * k; g += rc(X[i] - 12, 59 - h * .4, 12, h * .8, 'bleu') + fl(X[i] - 6, 62 + h * .4, 0, 20 + d * .6, 'orange'); } });
    return g + tx(300, 112, 'pertes en orange', 'end', 'orange') + inc;
  },
  lect: (p, t, c) => [['Puissance à la roue', nb(c.Pu, 0) + ' W'], ['Puissance batterie', nb(c.Pb, 0) + ' W'], ['Durée', hd(Math.round(c.h * 60))], ['Autonomie', nb(c.d, 0) + ' km']],
  lois: (p, t, c) => [R`P_u=F\times v\approx${LX(c.F, 1)}\times${LX(c.v, 2)}\approx${LX(c.Pu, 0)}\ \text W`, R`\eta=0{,}95\times0{,}82\times0{,}95\approx0{,}74\;,\quad P_{bat}=\dfrac{P_u}{\eta}\approx${LX(c.Pb, 0)}\ \text W`, R`\Delta t=\dfrac{E}{P_{bat}}=\dfrac{${p.W}}{${LX(c.Pb, 0)}}\approx${LX(c.h, 2)}\ \text h`],
  dit: (p, t, c) => c.Fp > c.Fa + c.Fr ? 'Dans la montée, le poids domine : c’est lui qui vide la batterie.' : c.Fa > c.Fr ? 'À cette vitesse, l’air freine plus que le roulement. Ralentir augmente l’autonomie.' : 'À cette vitesse, le roulement freine plus que l’air.',
  defis: [['Sur le plat, avec 90 kg et 400 Wh au plus, dépasse 50 km d’autonomie.', (p, t, c) => !p.a && p.m === 90 && p.W <= 400 && c.d > 50, { v: 10, m: 90, a: 0, W: 360 }, 'La force de l’air varie comme v². À 10 km/h, il ne faut plus que 60 W à la batterie environ : l’autonomie dépasse 50 km.'],
    ['Trouve une montée qui demande 500 W à la batterie (à 15 W près).', (p, t, c) => p.a > 0 && Math.abs(c.Pb - 500) <= 15, { v: 20, m: 90, a: 5, W: 360 }, 'À la roue : 500 × 0,74 = 370 W, soit F ≈ 67 N à 5,56 m/s. Une fois l’air et le roulement retirés, il reste environ 42 N pour le poids : la pente est proche de 5 %.']]
};
MOD.s4 = {
  t: 'Un circuit à deux mailles', d: 'Change la tension et les résistances, ouvre l’interrupteur. Les charges se déplacent d’autant plus vite que l’intensité est grande.', hyp: 'Source de tension parfaite, fils et interrupteur sans résistance. Sens conventionnel du courant.',
  ch: [['K', 'Interrupteur', [['1', 'Fermé'], ['0', 'Ouvert']], '1'], ['m', 'Loi à visualiser', [['n', 'Nœud A'], ['1', 'Maille 1'], ['2', 'Maille 2']], 'n']],
  par: [['E', 'Tension de la source', 0, 24, 1, 12, 'V'], ['r1', 'Résistance R₁', 20, 200, 10, 50, 'Ω'], ['r2', 'Résistance R₂', 20, 200, 10, 100, 'Ω'], ['r3', 'Résistance R₃', 20, 200, 10, 200, 'Ω']], dur: () => 20, vit: 1, t0: 0, cache: 1,
  calc(p) { const f = p.K === '1', rp = f ? p.r2 * p.r3 / (p.r2 + p.r3) : p.r2, i1 = p.E / (p.r1 + rp), u2 = i1 * rp; return { f, rp, i1, i2: u2 / p.r2, i3: f ? u2 / p.r3 : 0, u1: i1 * p.r1, u2, u3: f ? u2 : 0 }; },
  H: 244, dess(p, t, c) { // dessin proposé par Gemini
    const seg = function (pts, i, d0) {
      let g = '', L = 0;
      const l = pts.slice(1).map((q, k) => { const a = pts[k], n = Math.hypot(q[0] - a[0], q[1] - a[1]); L += n; return [a, q, n]; });
      if (i < 1e-6) return '';
      const offset = d0 || 0;
      for (let s = (t * i * 220 + offset) % 22; s < L; s += 22) { let r = s; for (const [a, q, n] of l) { if (r <= n) { g += rond2((a[0] + (q[0] - a[0]) * r / n).toFixed(1), (a[1] + (q[1] - a[1]) * r / n).toFixed(1), 3.8, 'bleu'); break; } r -= n; } }
      return g;
    };
    const res = function (x, y, v, n) {
      return rc(x - (v ? 12 : 27), y - (v ? 27 : 12), v ? 24 : 54, v ? 54 : 24, 'carte', 'stroke="var(--encre)" stroke-width="2.2" rx="3"')
        + tx(x, y + 5, n, 'middle', 'encre', 'font-weight:700');
    };
    const M = function (d, on) { return on ? `<path d="${d}" fill="var(--opale)" opacity="0.72"/>` : ''; };
    const fil = c.f ? 'M190 50H40V210H300V50H190V210' : 'M190 50H40V210H300V170M300 145V50H190V210';
    return M('M40 50H190V210H40z', p.m === '1') + M('M190 50H300V210H190z', p.m === '2') + li2(fil, 'encre', 2.4)
      + seg([[190, 210], [40, 210], [40, 50], [190, 50]], c.i1, 0) + seg([[190, 50], [190, 210]], c.i2, 7) + seg([[190, 50], [300, 50], [300, 210], [190, 210]], c.i3, 14)
      + `<circle cx="40" cy="130" r="18" fill="var(--carte)" stroke="var(--encre)" stroke-width="2.2"/>` + li2('M32 123h16M40 115v16M33 139h14', 'encre', 1.8)
      + tx(14, 135, 'E', 'middle', 'encre', 'font-weight:700') + res(115, 50, 0, 'R₁') + res(190, 130, 1, 'R₂') + res(300, 102, 1, 'R₃')
      + (c.f ? rond2(300, 170, 3.8, 'encre') + rond2(300, 145, 3.8, 'encre') + li2('M300 170V145', 'encre', 2.6) : rond2(300, 170, 3.8, 'encre') + rond2(300, 145, 3.8, 'encre') + li2('M300 170L319 148', 'encre', 2.8))
      + tx(324, 176, 'K', 'start', 'encre', 'font-size:12px') + (p.m === 'n' ? `<circle cx="190" cy="50" r="16" fill="none" stroke="var(--orange)" stroke-width="3"/>` : '')
      + rond2(190, 50, 5, 'encre') + rond2(190, 210, 5, 'encre') + tx(190, 28, 'A', 'middle', 'encre', 'font-weight:700') + tx(190, 232, 'B', 'middle', 'encre', 'font-weight:700')
      + tx(160, 82, 'I₁ = ' + nb(c.i1 * 1e3, 0) + ' mA', 'end', 'bleu', 'font-size:12px') + tx(180, 194, 'I₂ = ' + nb(c.i2 * 1e3, 0) + ' mA', 'end', 'bleu', 'font-size:12px') + tx(290, 74, c.f ? 'I₃ = ' + nb(c.i3 * 1e3, 0) + ' mA' : 'I₃ = 0', 'end', 'bleu', 'font-size:12px')
      + fl(142, 22, -54, 0, 'orange') + tx(115, 14, 'U₁ = ' + nb(c.u1, 1) + ' V', 'middle', 'orange', 'font-size:12px') + fl(66, 160, 0, -60, 'orange') + tx(73, 134, nb(p.E, 1) + ' V', 'start', 'orange', 'font-size:12px')
      + fl(213, 160, 0, -60, 'orange') + tx(220, 134, nb(c.u2, 1) + ' V', 'start', 'orange', 'font-size:12px');
  },
  lect: (p, t, c) => [['Tension U₁', nb(c.u1, 2) + ' V'], ['Tension U₂', nb(c.u2, 2) + ' V'], ['Résistance équivalente', nb(p.r1 + c.rp, 1) + ' Ω'], ['Puissance fournie', nb(p.E * c.i1, 2) + ' W']],
  lois: (p, t, c) => [p.m === 'n' ? R`\text{Nœud }A\;:\quad I_1=I_2+I_3\;:\quad ${LX(c.i1 * 1e3, 1)}\approx${LX(c.i2 * 1e3, 1)}+${LX(c.i3 * 1e3, 1)}\ \text{mA}` : p.m === '1' ? R`\text{Maille 1}\;:\quad E-U_1-U_2=0\;:\quad ${p.E}-${LX(c.u1, 2)}-${LX(c.u2, 2)}\approx0` : c.f ? R`\text{Maille 2}\;:\quad U_2-U_3=0\;:\quad ${LX(c.u2, 2)}-${LX(c.u3, 2)}=0` : R`\text{Maille 2}\;:\quad U_2-U_3-U_K=0\;:\quad ${LX(c.u2, 2)}-0-${LX(c.u2, 2)}=0`, R`\text{Loi d’Ohm}\;:\quad U_1=R_1I_1=${p.r1}\times${LX(c.i1, 3)}\approx${LX(c.u1, 2)}\ \text V`, c.f ? R`R_{23}=\dfrac{R_2R_3}{R_2+R_3}\approx${LX(c.rp, 1)}\ \Omega` : R`U_2=E\times\dfrac{R_2}{R_1+R_2}\approx${LX(c.u2, 2)}\ \text V`],
  dit: (p, t, c) => !p.E ? 'Source à 0 V : aucun courant ne circule.' : !c.f ? 'Interrupteur ouvert : aucun courant dans R₃. R₁ et R₂ sont en série, c’est un pont diviseur. Toute la tension U₂ se retrouve aux bornes de K.' : 'R₂ et R₃ sont en parallèle : elles ont la même tension. Le courant est le plus grand dans la plus petite résistance.',
  defis: [['Interrupteur fermé, obtiens un courant deux fois plus grand dans R₃ que dans R₂.', (p, t, c) => c.f && p.E > 0 && Math.abs(c.i3 - 2 * c.i2) < 1e-6, { K: '1', r2: 100, r3: 50 }, 'Les tensions sont égales : R₂I₂ = R₃I₃. Il faut donc R₃ = R₂ / 2.'],
    ['Interrupteur ouvert, obtiens la moitié de E aux bornes de R₂.', (p, t, c) => !c.f && p.E > 0 && p.r1 === p.r2, { K: '0', r1: 100, r2: 100 }, 'Pont diviseur : U₂ = E R₂ / (R₁ + R₂). Il faut R₁ = R₂.'],
    ['Interrupteur fermé et R₁ = 50 Ω, règle I₁ à 100 mA (à 2 mA près).', (p, t, c) => c.f && p.r1 === 50 && Math.abs(c.i1 - .1) <= .002, { K: '1', E: 10, r1: 50, r2: 100, r3: 100 }, 'Il faut E = I₁ (R₁ + R₂₃). Avec R₂ = R₃ = 100 Ω, R₂₃ = 50 Ω et E = 0,100 × 100 = 10 V.']]
};
MOD.s5 = {
  t: 'Bielle et manivelle', d: 'La manivelle tourne, la bielle pousse le piston. Fais tourner la manivelle avec ton doigt.', hyp: 'Solides indéformables, liaisons parfaites, vitesse de rotation constante.',
  par: [['r', 'Rayon de la manivelle r', 10, 40, 1, 30, 'mm'], ['L', 'Longueur de la bielle L', 90, 150, 5, 110, 'mm'], ['N', 'Vitesse de rotation', 10, 120, 1, 30, 'tr/min']], dur: p => 60 / p.N * 2, vit: .5, dt: .01, t0: .25,
  X: (p, a) => p.r * Math.cos(a) + Math.sqrt(p.L ** 2 - (p.r * Math.sin(a)) ** 2),
  calc(p, t) { const w = 2 * Math.PI * p.N / 60, a = w * t, x = this.X(p, a), v = (this.X(p, a + 1e-4) - this.X(p, a - 1e-4)) / 2e-4 * w; return { w, a, x, v, vm: p.r * w }; }, // mm et mm/s
  H: 270, dess(p, t, c) {
    const k = 1.25, ox = 70, oy = 74, A = [ox + p.r * k * Math.cos(c.a), oy - p.r * k * Math.sin(c.a)], B = [ox + c.x * k, oy], T = 120 / p.N;
    return li2(`M${ox + 60 * k} ${oy - 20}H332M${ox + 60 * k} ${oy + 20}H332`, 'gris', 3) + `<circle cx="${ox}" cy="${oy}" r="${p.r * k}" fill="none" stroke="var(--clair)" stroke-dasharray="4 4" stroke-width="1.5"/>` + rc(B[0] - 10, oy - 18, 30, 36, 'clair', 'stroke="var(--encre)"') + li2(`M${ox} ${oy}L${A}`, 'orange', 8, 'stroke-linecap="round"') + li2(`M${A}L${B}`, 'bleu', 6, 'stroke-linecap="round"') + rond2(ox, oy, 6, 'encre') + rond2(...A, 5, 'encre') + rond2(...B, 5, 'encre') + tx(ox - 14, oy + 20, 'O', 'middle') + tx(A[0] - 17, A[1] - 6, 'A', 'middle') + tx(B[0] + 5, oy - 24, 'B', 'middle') + fl(A[0], A[1], -Math.sin(c.a) * c.vm * .16, -Math.cos(c.a) * c.vm * .16, 'vert', 'v')
      + graphe({ x: 40, y: 166, w: 280, h: 80 }, [0, T], [p.L - p.r, p.L + p.r], [[t => this.X(p, c.w * t), 'bleu']], { t, ny: 'position de B (mm)', nx: '2 tours', my: p.L + p.r });
  },
  prise: [{ n: 'Manivelle', de: (p, t, c) => [70 + p.r * 1.25 * Math.cos(c.a), 74 - p.r * 1.25 * Math.sin(c.a)], vers(p, x, y, t, c) { const T = 60 / p.N; let a = Math.atan2(74 - y, x - 70); if (a < 0) a += 2 * Math.PI; const tours = Math.round((t / T) - a / 2 / Math.PI); return { t: borne((tours + a / 2 / Math.PI) * T, 0, 2 * T) }; } }],
  lect: (p, t, c) => [['Course du piston', 2 * p.r + ' mm'], ['Position OB', nb(c.x, 1) + ' mm'], ['Vitesse du point A', nb(c.vm / 1e3, 3) + ' m/s'], ['Vitesse du piston', nb(Math.abs(c.v) / 1e3, 3) + ' m/s']],
  lois: (p, t, c) => [R`\omega=\dfrac{2\pi N}{60}\approx${LX(c.w, 2)}\ \text{rad/s}`, R`v_A=r\,\omega\approx${LX(p.r / 1e3, 3)}\times${LX(c.w, 2)}\approx${LX(c.vm / 1e3, 3)}\ \text{m/s}`, R`OB=r\cos\theta+\sqrt{L^2-r^2\sin^2\theta}\approx${LX(c.x, 1)}\ \text{mm}`],
  dit: (p, t, c) => 'Liaisons pivot en O, A et B, glissière entre le piston et le bâti. ' + (Math.abs(c.v) < c.vm * .06 ? 'Ici le piston est presque arrêté : il change de sens, c’est un point mort.' : 'La rotation continue devient une translation alternative.'),
  defis: [['Règle le mécanisme pour une course de 50 mm.', p => p.r === 25, { r: 25 }, 'Le piston avance et recule entre L − r et L + r. La course vaut 2r, donc r = 25 mm. La longueur de la bielle ne change pas la course.'],
    ['Donne au point A une vitesse de 0,20 m/s (à 0,005 près).', (p, t, c) => Math.abs(c.vm - 200) <= 5, { r: 25, N: 76, t: .1 }, 'v = r ω. Avec r = 25 mm, ω = 0,20 / 0,025 = 8 rad/s, soit N = 60 × 8 / (2π) ≈ 76 tr/min.'],
    ['Amène le piston à un point mort.', (p, t, c) => Math.abs(Math.sin(c.a)) < .06, { r: 30, N: 30, t: 1 }, 'O, A et B sont alignés : θ = 0° ou 180°. La vitesse du piston s’annule alors que la manivelle tourne toujours.']]
};
MOD.s6 = {
  t: 'Une personne sur la passerelle', d: 'Une planche de 6 m repose sur deux appuis A et B. Déplace la personne et l’appui B, et regarde les réactions changer.', hyp: 'Problème plan, appuis sans frottement qui ne peuvent que pousser vers le haut. Le poids de la planche s’applique en son milieu.',
  par: [['F', 'Poids de la personne', 100, 1500, 50, 800, 'N'], ['a', 'Position de la personne', 0, 6, .1, 2, 'm'], ['b', 'Position de l’appui B', 3.2, 6, .1, 6, 'm'], ['G', 'Poids de la planche', 0, 1000, 50, 500, 'N']],
  calc(p) { const RB = (p.F * p.a + 3 * p.G) / p.b, RA = p.F + p.G - RB; return { RA, RB, bas: RA < -1e-9, m: Math.max(p.F, p.G, Math.abs(RA), RB) }; },
  H: 240, X: x => 34 + x * 46, dess(p, t, c) {
    const X = this.X, k = 56 / c.m, an = c.bas ? 9 : 0, bx = X(p.b);
    return li2('M4 190H336', 'encre', 2) + `<path d="M${X(0)} 134l-13 56h26z" fill="var(--gris)"/><path d="M${bx} 134l-13 56h26z" fill="var(--gris)"/>` + `<g transform="rotate(${an} ${bx} 130)">` + rc(X(0) - 6, 122, 6 * 46 + 12, 11, 'clair', 'stroke="var(--encre)"') + rond2(X(p.a), 76, 7, 'orange') + li2(`M${X(p.a)} 83V104M${X(p.a)} 104l-6 17M${X(p.a)} 104l6 17M${X(p.a) - 8} 92h16`, 'orange', 3) + '</g>' + (c.bas ? tx(170, 24, 'La planche bascule autour de B', 'middle', 'orange', 'font-weight:700') : '')
      + fl(X(p.a) + 14, 60, 0, p.F * k, 'orange', 'F', 5, -8) + (p.G ? fl(X(3), 137, 0, p.G * k * .8, 'gris', 'G', 6, 0) : '') + (c.bas ? '' : fl(X(0) - 18, 128, 0, -c.RA * k, 'vert', '') + tx(8, 52, 'R_A'.replace('_A', '<tspan baseline-shift="sub" font-size="10">A</tspan>'), 'start', 'vert')) + fl(bx + 18 > 330 ? 326 : bx + 18, 128, 0, -c.RB * k, 'vert') + tx(Math.min(bx + 14, 316), 52, 'R<tspan baseline-shift="sub" font-size="10">B</tspan>', 'start', 'vert') + tx(X(0), 208, 'A', 'middle', 'encre', 'font-weight:700') + tx(bx, 208, 'B', 'middle', 'encre', 'font-weight:700') + [1, 2, 3, 4, 5].map(i => li2(`M${X(i)} 214v6`, 'gris')).join('') + li2(`M${X(0)} 217H${X(6)}M${X(0)} 212v10M${X(6)} 212v10`, 'gris') + tx(X(6), 236, '6 m', 'middle', 'gris');
  },
  prise: [{ n: 'Personne', de(p) { return [this.X(p.a), 90]; }, vers: (p, x) => ({ a: (x - 34) / 46 }) }, { n: 'Appui B', de(p) { return [this.X(p.b), 170]; }, vers: (p, x) => ({ b: (x - 34) / 46 }) }],
  lect: (p, t, c) => [['Réaction en A', c.bas ? 'contact perdu' : nb(c.RA, 0) + ' N'], ['Réaction en B', c.bas ? 'plus d’équilibre' : nb(c.RB, 0) + ' N'], ['Moment de F en A', nb(p.F * p.a, 0) + ' N·m'], ['Moment de G en A', nb(p.G * 3, 0) + ' N·m']],
  lois: (p, t, c) => [R`\sum M_A=0\;:\quad R_B\times${LX(p.b)}=${p.F}\times${LX(p.a)}+${p.G}\times3`, R`R_B\approx${LX(c.RB, 0)}\ \text N`, R`\sum\vec F=\vec0\;:\quad R_A=F+G-R_B\approx${LX(c.RA, 0)}\ \text N`],
  dit: (p, t, c) => c.bas ? 'Le calcul donne une réaction négative en A : l’appui devrait tirer, c’est impossible. L’équilibre est rompu.' : 'Écrire les moments en A élimine la réaction en A, qui est inconnue. Plus la personne approche d’un appui, plus il est chargé.',
  defis: [['Avec une personne de 800 N, rends les deux réactions égales.', (p, t, c) => p.F === 800 && Math.abs(c.RA - c.RB) < 1, { F: 800, a: 3, b: 6, G: 500 }, 'Avec les appuis aux deux bouts, la symétrie impose de se placer au milieu, à 3 m.'],
    ['Fais basculer la planche.', (p, t, c) => c.bas, { F: 800, a: 6, b: 3.5, G: 500 }, 'Rapproche B du milieu et place la personne au bout. En B, le moment de F (800 × 2,5) dépasse celui de G (500 × 0,5).'],
    ['Appui B à 6 m, F = 800 N et G = 500 N : obtiens 1 000 N en B (à 20 N près).', (p, t, c) => p.b === 6 && p.F === 800 && p.G === 500 && Math.abs(c.RB - 1000) <= 20, { F: 800, a: 5.6, b: 6, G: 500 }, '800 a + 1 500 = 6 × 1 000, donc a = 4 500 / 800 ≈ 5,6 m.']]
};
MOD.s7 = {
  t: 'Un ascenseur qui démarre', d: 'La cabine monte de 12 m : elle accélère, va à vitesse constante, puis freine. Déplace-la et surveille la tension du câble.', hyp: 'Câble sans masse, pas de contrepoids ni de frottement, tambour de 0,25 m de rayon, g = 9,81 m/s². Accélération et freinage de même valeur.',
  par: [['m', 'Masse de la cabine chargée', 200, 1000, 50, 500, 'kg'], ['a', 'Accélération', .2, 2, .1, .5, 'm/s²'], ['V', 'Vitesse maximale', .5, 2, .1, 1, 'm/s']],
  loi(p) { const v = Math.min(p.V, Math.sqrt(12 * p.a)), t1 = v / p.a, tc = (12 - v * t1) / v, T = 2 * t1 + tc; return { v, t1, tc, T, vit: t => t < t1 ? p.a * t : t < t1 + tc ? v : Math.max(0, p.a * (T - t)), h: t => t < t1 ? p.a * t * t / 2 : t < t1 + tc ? v * t1 / 2 + v * (t - t1) : 12 - p.a * Math.max(0, T - t) ** 2 / 2 }; },
  dur(p) { return this.loi(p).T; }, vit: 1.5, t0: 1, calc(p, t) { const q = this.loi(p), a = t >= q.T - 1e-6 ? 0 : t < q.t1 ? p.a : t < q.t1 + q.tc ? 0 : -p.a, F = p.m * (9.81 + a), v = q.vit(t); return { q, a, F, v, h: q.h(t), P: F * v, Pm: p.m * (9.81 + p.a) * q.v }; },
  H: 250, dess(p, t, c) {
    const y = 186 - c.h * 10.5, k = .006 * 500 / p.m * 1.1; return rc(24, 20, 92, 222, 'fin') + rond2(70, 22, 12, 'gris') + rond2(70, 22, 4, 'carte') + li2(`M70 34V${y}`, 'encre', 2) + rc(50, y, 40, 30, 'clair', 'stroke="var(--encre)" stroke-width="2"') + fl(70, y, 0, -c.F * k, 'vert', 'T', 8, 12) + fl(70, y + 15, 0, p.m * 9.81 * k, 'orange', 'P', 8, 2) + (c.a ? fl(104, y + 15, 0, -c.a * 18, 'bleu', 'a', -4, c.a > 0 ? -6 : 14) : '')
      + graphe({ x: 160, y: 30, w: 168, h: 76 }, [0, c.q.T], [0, 2], [[c.q.vit, 'bleu']], { t, ny: 'vitesse (m/s)', nx: nb(c.q.T, 1) + ' s', my: '2', mx: '0' }) + graphe({ x: 160, y: 150, w: 168, h: 76 }, [0, c.q.T], [p.m * 7.5, p.m * 12], [[t => p.m * (9.81 + (t < c.q.t1 ? p.a : t < c.q.t1 + c.q.tc ? 0 : -p.a)), 'vert']], { t, ny: 'tension du câble', nx: nb(c.q.T, 1) + ' s', mx: '0' });
  },
  prise: [{ n: 'Cabine', de: (p, t, c) => [70, 201 - c.h * 10.5], vers(p, x, y, t, c) { const H = (201 - y) / 10.5; let a = 0, b = c.q.T; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (c.q.h(m) < H) a = m; else b = m; } return { t: a }; } }],
  lect: (p, t, c) => [['Tension du câble', nb(c.F, 0) + ' N'], ['Couple au tambour', nb(c.F * .25, 0) + ' N·m'], ['Puissance', nb(c.P / 1e3, 2) + ' kW'], ['Puissance maximale', nb(c.Pm / 1e3, 2) + ' kW']],
  lois: (p, t, c) => [R`T-mg=ma\;:\quad T=${p.m}\times(9{,}81${c.a < 0 ? '' : '+'}${LX(c.a, 1)})\approx${LX(c.F, 0)}\ \text N`, R`P=T\times v\approx${LX(c.F, 0)}\times${LX(c.v, 2)}\approx${LX(c.P / 1e3, 2)}\ \text{kW}`],
  dit: (p, t, c) => c.a > 0 ? 'Démarrage vers le haut : la tension dépasse le poids. C’est ici que le moteur est le plus sollicité.' : c.a < 0 ? 'Freinage en montée : la tension est plus petite que le poids.' : c.v ? 'Vitesse constante : l’accélération est nulle, la tension compense exactement le poids.' : 'La cabine est arrivée : la tension compense le poids.',
  defis: [['Place la cabine en mouvement, avec une tension égale au poids.', (p, t, c) => !c.a && c.v > 0, { m: 500, a: .5, V: 1, t: 6 }, 'T = m (g + a). La tension est égale au poids quand a = 0 : c’est la phase à vitesse constante.'],
    ['Avec 500 kg, monte en moins de 10 s sans dépasser 8 kW.', (p, t, c) => p.m === 500 && c.q.T < 10 && c.Pm <= 8000, { m: 500, a: 1, V: 1.4 }, 'Durée : 12 / V + V / a = 8,6 + 1,4 ≈ 10,0 s, juste en dessous de 10. Puissance maximale : 500 × 10,81 × 1,4 ≈ 7,6 kW, à la fin du démarrage.']]
};
MOD.s8 = {
  t: 'Un régulateur de vitesse', d: 'La voiture roule à 20 m/s. À t = 0, tu demandes une autre vitesse, et une côte peut commencer. Compare avec et sans boucle.', hyp: 'Voiture de 1 200 kg, frottement 60 N par m/s, moteur sans limite de force. Sans boucle, la force est calculée pour une route plate.',
  ch: [['B', 'Commande', [['1', 'Avec boucle'], ['0', 'Sans boucle']], '1']],
  par: [['c', 'Consigne', 10, 35, 1, 25, 'm/s'], ['K', 'Gain proportionnel K', 100, 3000, 100, 500, 'N/(m/s)'], ['i', 'Action intégrale', 0, 300, 10, 0, 'N/m'], ['a', 'Pente de la route', 0, 8, 1, 0, '%']], dur: () => 60, vit: 6, t0: 60,
  calc(p, t) { const s = garde1('s8', [p.B, p.c, p.K, p.i, p.a], () => { let v = 20, I = 0; const V = [], U = [], d = 1200 * 9.81 * Math.sin(Math.atan(p.a / 100)), h = .05; for (let k = 0; k <= 1200; k++) { const e = p.c - v, F = p.B === '1' ? p.K * e + p.i * I : 60 * p.c; V.push(v); U.push(F); I += e * h; v += (F - 60 * v - d) / 1200 * h; } return { V, U }; }), n = Math.min(1200, Math.round(t * 20)); return { V: s.V, v: s.V[n], F: s.U[n], e: p.c - s.V[n], fin: p.c - s.V[1200], max: Math.max(...s.V), min: Math.min(...s.V) }; },
  H: 250, dess(p, t, c) {
    return `<g transform="rotate(${-Math.atan(p.a / 100) / RAD * 1.6} 170 66)">` + li2('M-20 66H360', 'encre', 2) + `<path d="M140 58v-12h12l8-12h24l8 12h10v12z" fill="var(--bleu)"/>` + rond2(152, 60, 6, 'encre') + rond2(190, 60, 6, 'encre') + fl(204, 50, borne(c.F * .012, -60, 90), 0, 'vert', 'F') + '</g>' + tx(8, 18, nb(c.v, 1) + ' m/s', 'start', 'encre', 'font-size:20px;font-weight:700')
      + graphe({ x: 36, y: 110, w: 290, h: 116 }, [0, 60], [0, 45], [[x => c.V[Math.min(1200, Math.round(x * 20))], 'bleu'], [() => p.c, 'orange', 'stroke-dasharray="6 4"']], { t, ny: 'vitesse (m/s)', nx: '60 s', my: '45', mx: '0' }) + tx(326, 226 - p.c * 116 / 45 - 6, 'consigne', 'end', 'orange');
  },
  lect: (p, t, c) => [['Vitesse', nb(c.v, 2) + ' m/s'], ['Écart à la consigne', nb(c.e, 2) + ' m/s'], ['Force du moteur', nb(c.F, 0) + ' N'], ['Écart à 60 s', nb(c.fin, 2) + ' m/s']],
  lois: (p, t, c) => { const d = 1200 * 9.81 * Math.sin(Math.atan(p.a / 100)); return p.B === '0' ? [R`F=60\times v_c=${60 * p.c}\ \text N\quad\text{(aucune mesure)}`, R`\varepsilon_\infty=\dfrac{mg\sin\alpha}{60}\approx${LX(d / 60, 2)}\ \text{m/s}`] : p.i ? [R`F=K\varepsilon+K_i\int\varepsilon\,\mathrm dt\approx${LX(c.F, 0)}\ \text N`, R`\varepsilon_\infty=0\quad\text{grâce à l’action intégrale}`] : [R`F=K\,\varepsilon\approx${p.K}\times${LX(c.e, 2)}`, R`\varepsilon_\infty=\dfrac{60\,v_c+mg\sin\alpha}{60+K}=\dfrac{${LX(60 * p.c + d, 0)}}{${60 + p.K}}\approx${LX((60 * p.c + d) / (60 + p.K), 2)}\ \text{m/s}`]; },
  dit: p => p.B === '0' ? (p.a ? 'Sans boucle, la côte fait chuter la vitesse et rien ne la corrige.' : 'Sans boucle, la vitesse est juste seulement parce que la route est plate, et la réponse est lente.') : p.i ? 'L’action intégrale accumule l’écart et finit par l’annuler. Trop forte, elle provoque des oscillations.' : 'Avec un correcteur proportionnel seul, il reste une erreur statique : sans écart, il n’y aurait aucune force.',
  defis: [['Pente de 5 %, sans action intégrale : garde un écart final sous 1 m/s.', (p, t, c) => p.B === '1' && p.a === 5 && !p.i && p.c >= 25 && Math.abs(c.fin) < 1, { B: '1', c: 25, K: 2200, i: 0, a: 5 }, 'ε = (60 × 25 + 588) / (60 + K) < 1 donne K > 2 028. Augmenter K réduit l’erreur, sans l’annuler. (Consigne de 25 m/s ou plus.)'],
    ['Annule l’écart final dans une pente de 5 %, sans dépasser la consigne de plus de 1 m/s.', (p, t, c) => p.B === '1' && p.a === 5 && Math.abs(c.fin) < .05 && c.max - p.c < 1, { B: '1', c: 25, K: 1500, i: 150, a: 5 }, 'Il faut une action intégrale pour annuler l’erreur, et un gain K assez grand pour éviter le dépassement.']]
};
MOD.s9 = {
  t: 'Envoyer un octet', d: 'Un capteur envoie un nombre, bit après bit. Choisis le nombre, puis abîme un ou deux bits de données pendant le trajet.', hyp: 'Liaison série simplifiée : 1 bit de départ à 0, 8 bits de données (poids faible d’abord), 1 bit de parité paire, 1 bit de fin à 1.',
  ch: [['d', 'Débit', [['9600', '9 600 bit/s'], ['19200', '19 200 bit/s'], ['115200', '115 200 bit/s']], '9600']],
  par: [['n', 'Nombre à envoyer', 0, 255, 1, 37, ''], ['e', 'Premier bit abîmé (0 : aucun)', 0, 8, 1, 0, ''], ['f', 'Second bit abîmé (0 : aucun)', 0, 8, 1, 0, '']], dur: () => 11, ut: 'bits', dt: 1, vit: 2, t0: 11,
  calc(p, t) { const b = Array.from({ length: 8 }, (_, i) => p.n >> i & 1), q = b.reduce((a, x) => a + x, 0) % 2, r = b.slice(); [p.e, p.f].forEach(k => { if (k) r[k - 1] ^= 1; }); const val = r.reduce((a, x, i) => a + x * 2 ** i, 0), un = r.reduce((a, x) => a + x, 0) + q, ok = un % 2 === 0; return { T: [0, ...b, q, 1], Rr: [0, ...r, q, 1], val, un, ok, q, k: Math.floor(t + 1e-9) }; },
  H: 220, dess(p, t, c) {
    const w = 29, X = i => 12 + i * w, lig = (B, y, col, fin) => { let d = ''; B.forEach((b, i) => { if (i < fin) d += (i ? 'L' : 'M') + X(i) + ' ' + (y - b * 34) + 'H' + X(i + 1); }); return d ? li2(d, col, 3) : ''; };
    const noms = ['dép.', 1, 2, 3, 4, 5, 6, 7, 8, 'par.', 'fin'];
    return tx(12, 14, 'émis') + lig(c.T, 62, 'bleu', 11) + noms.map((n, i) => li2(`M${X(i)} 24V190`, 'fin', 1) + tx(X(i) + w / 2, 104, n, 'middle', 'gris', 'font-size:12px') + tx(X(i) + w / 2, 82, c.T[i], 'middle', 'encre', 'font-weight:700')).join('') + tx(12, 124, 'reçu') + lig(c.Rr, 168, 'vert', c.k) + c.Rr.map((b, i) => i < c.k ? (b !== c.T[i] ? rc(X(i) + 2, 128, w - 4, 62, 'opale') : '') + tx(X(i) + w / 2, 186, b, 'middle', b !== c.T[i] ? 'orange' : 'encre', 'font-weight:700') : '').join('') + lig(c.Rr, 168, 'vert', c.k) + (c.k >= 11 ? tx(170, 214, 'nombre lu : ' + c.val + (c.ok ? ', parité correcte' : ', parité fausse'), 'middle', c.ok ? 'vert' : 'orange', 'font-weight:700') : tx(170, 214, 'transmission en cours', 'middle', 'gris'));
  },
  lect: (p, t, c) => [['Nombre envoyé', p.n + ''], ['En binaire', p.n.toString(2).padStart(8, '0')], ['Nombre reçu', c.k >= 11 ? c.val + '' : 'en cours'], ['Durée de la trame', nb(11 / +p.d * 1e6, 0) + ' µs']],
  lois: (p, t, c) => [R`t=\dfrac{11\ \text{bits}}{${p.d}\ \text{bit/s}}\approx${LX(11 / +p.d * 1e6, 0)}\ \mu\text s`, R`\text{débit utile}=\dfrac{8}{11}\times${p.d}\approx${LX(8 / 11 * +p.d, 0)}\ \text{bit/s}`, R`\text{nombre de 1 reçus (données et parité)}=${c.un}\;:\;\text{${c.un % 2 ? 'impair' : 'pair'}}`],
  dit: (p, t, c) => c.k < 11 ? 'Les bits arrivent un par un, le poids faible en premier.' : c.val === p.n ? 'Aucune erreur : le nombre reçu est celui qui a été envoyé.' : c.ok ? 'Deux bits ont changé : la parité est redevenue correcte et l’erreur passe inaperçue.' : 'Un bit a changé : le nombre de 1 est impair, le récepteur détecte l’erreur, mais il ne sait pas où elle est.',
  defis: [['Envoie sans erreur le code de la lettre A (65), jusqu’au dernier bit.', (p, t, c) => p.n === 65 && c.k >= 11 && c.val === 65, { n: 65, e: 0, f: 0, t: 11 }, '65 = 64 + 1, soit 01000001. Les données partent dans l’ordre 1, 0, 0, 0, 0, 0, 1, 0.'],
    ['Crée une erreur que la parité ne détecte pas.', (p, t, c) => c.k >= 11 && c.ok && c.val !== p.n, { n: 37, e: 2, f: 5, t: 11 }, 'Il faut abîmer deux bits différents : le nombre de 1 garde la même parité.']]
};
MOD.s10 = {
  t: 'Le programme d’un thermostat', d: 'Chaque minute, le programme lit la température et décide d’allumer ou non le radiateur. La ligne exécutée est surlignée.', hyp: 'Modèle simple : le radiateur ajoute 0,30 °C par minute, la pièce perd 1 % de l’écart avec l’extérieur par minute. Départ à 16 °C.',
  par: [['c', 'Consigne', 17, 23, .5, 20, '°C'], ['h', 'Marge autour de la consigne', 0, 2, .1, .2, '°C'], ['Te', 'Température dehors', -5, 15, 1, 5, '°C']], dur: () => 240, ut: 'min', dt: 1, vit: 12, t0: 10,
  calc(p, t) { const s = garde1('s10', p, () => { let T = 16, on = false; const V = [], O = [], B = []; let n = 0; for (let k = 0; k <= 240; k++) { const av = on; let b = 0; if (T < p.c - p.h) { on = true; b = 1; } else if (T > p.c + p.h) { on = false; b = 2; } if (on !== av) n++; V.push(T); O.push(on); B.push(b); T += (on ? .3 : 0) - .01 * (T - p.Te); } return { V, O, B, n }; }), k = Math.min(240, Math.round(t)); return { ...s, T: s.V[k], on: s.O[k], b: s.B[k], k }; },
  H: 190, dess(p, t, c) {
    let g = ''; for (let k = 0; k < 240; k++) if (c.O[k]) g += rc((36 + k * 290 / 240).toFixed(1), 156, 1.4, 10, 'orange'); const Y = v => 20 + (25 - v) / 12 * 120;
    return rc(36, Y(p.c + p.h), 290, Math.max(1.5, 2 * p.h * 10), 'opale') + g + tx(32, 166, 'on', 'end', 'orange') + graphe({ x: 36, y: 20, w: 290, h: 120 }, [0, 240], [13, 25], [[x => c.V[Math.round(x)], 'bleu'], [() => p.c, 'orange', 'stroke-dasharray="5 4"']], { t: c.k, ny: 'température (°C)', nx: '', my: '25' }) + tx(326, 184, '4 h', 'end', 'gris') + tx(36, 184, 'radiateur', 'start', 'gris');
  },
  apres: (p, t, c) => { const l = (s, on) => on ? `<mark>${s}</mark>` : s; return `<pre>while True:\n    ${l('temp = lire()', 1)}\n    ${l('if temp &lt; ' + nb(p.c - p.h, 1).replace(',', '.') + ':', 1)}\n        ${l('allumer()', c.b === 1)}\n    ${l('elif temp &gt; ' + nb(p.c + p.h, 1).replace(',', '.') + ':', c.b !== 1)}\n        ${l('eteindre()', c.b === 2)}\n    sleep(60)</pre>`; },
  lect: (p, t, c) => [['Température lue', nb(c.T, 1) + ' °C'], ['Radiateur', c.on ? 'allumé' : 'éteint'], ['Seuils', nb(p.c - p.h, 1) + ' et ' + nb(p.c + p.h, 1) + ' °C'], ['Changements en 4 h', c.n + '']],
  lois: (p, t, c) => [R`${LX(c.T, 1)}<${LX(p.c - p.h, 1)}\;?\ \text{${c.b === 1 ? 'vrai' : 'faux'}}\quad ${LX(c.T, 1)}>${LX(p.c + p.h, 1)}\;?\ \text{${c.b === 2 ? 'vrai' : 'faux'}}`],
  dit: (p, t, c) => c.b === 1 ? 'Première condition vraie : le radiateur est allumé, la seconde condition n’est pas testée.' : c.b === 2 ? 'La première condition est fausse, la seconde est vraie : le radiateur s’éteint.' : 'Entre les deux seuils, aucune condition n’est vraie : le radiateur garde son état. C’est ce qui évite les changements trop fréquents.',
  defis: [['Consigne 20 °C et 5 °C dehors : au plus 20 changements en 4 h.', (p, t, c) => p.c === 20 && p.Te === 5 && c.n <= 20, { c: 20, h: 1, Te: 5 }, 'Augmente la marge : la température met plus de temps à passer d’un seuil à l’autre. Le confort, lui, diminue.'],
    ['Montre un instant où aucune des deux conditions n’est vraie.', (p, t, c) => c.b === 0, { c: 20, h: 1, Te: 5, t: 30 }, 'Il faut une température comprise entre les deux seuils. Avec une marge de 1 °C, c’est le cas à t = 30 min.']]
};
const RESS = [[0, .03], [1, .29], [2, .46], [3, .8], [4, .97], [5, 1.28], [6, 1.49], [7, 1.71], [8, 2.05], [9, 2.21], [10, 2.54]]; // cm, N : mesures inventées
MOD.s11 = {
  t: 'Accorder un modèle aux mesures', d: 'Tu as étiré un ressort et mesuré la force. Règle la droite du modèle pour qu’elle colle aux points, puis sers-t’en pour prévoir.', hyp: 'Mesures inventées pour l’exercice. Le modèle est F = k x + b, où b traduit un capteur mal réglé.',
  par: [['k', 'Raideur k', 10, 40, .5, 16, 'N/m'], ['b', 'Décalage b', -.5, .5, .05, .3, 'N', 2], ['x', 'Allongement à prévoir', 0, 15, .5, 6, 'cm']],
  calc(p) { const F = x => p.k * x / 100 + p.b, r = RESS.map(([x, f]) => F(x) - f), q = Math.sqrt(r.reduce((a, e) => a + e * e, 0) / r.length), rel = RESS.slice(1).reduce((a, [x, f]) => a + Math.abs(F(x) - f) / f, 0) / 10; return { F, r, q, rel, y: F(p.x) }; },
  H: 260, X: x => 40 + x * 19, Y: f => 226 - f * 38, dess(p, t, c) {
    const { X, Y } = this; return li2(`M40 10V226M40 226H330`, 'gris', 1) + [0, 5, 10, 15].map(x => tx(X(x), 242, x, 'middle', 'gris')).join('') + [1, 2, 3, 4, 5].map(f => tx(34, Y(f) + 4, f, 'end', 'gris') + li2(`M40 ${Y(f)}H330`, 'fin', 1)).join('') + tx(46, 14, 'force (N)') + tx(330, 257, 'allongement (cm)', 'end', 'gris') + RESS.map(([x, f]) => li2(`M${X(x)} ${Y(f)}V${Y(c.F(x))}`, 'orange', 2)).join('') + li2(`M${X(0)} ${Y(c.F(0))}L${X(10)} ${Y(c.F(10))}`, 'bleu', 2.5) + li2(`M${X(10)} ${Y(c.F(10))}L${X(15)} ${Y(c.F(15))}`, 'bleu', 2.5, 'stroke-dasharray="5 4"') + RESS.map(([x, f]) => rond2(X(x), Y(f), 4, 'encre')).join('') + li2(`M${X(p.x)} 226V${Y(c.y)}H40`, 'vert', 1.5, 'stroke-dasharray="3 3"') + rond2(X(p.x), Y(c.y), 5, 'vert');
  },
  prise: [{ n: 'Pente de la droite', de(p, t, c) { return [this.X(10), this.Y(c.F(10))]; }, vers: (p, x, y) => ({ k: ((226 - y) / 38 - p.b) / .1 }) }, { n: 'Départ de la droite', de(p, t, c) { return [40, this.Y(p.b)]; }, vers: (p, x, y) => ({ b: (226 - y) / 38 }) }],
  lect: (p, t, c) => [['Écart quadratique moyen', nb(c.q, 3) + ' N'], ['Écart relatif moyen', nb(c.rel * 100, 1) + ' %'], ['Force prévue', nb(c.y, 2) + ' N'], ['Zone', p.x > 10 ? 'hors des mesures' : 'dans les mesures']],
  lois: (p, t, c) => [R`F=k\,x+b\approx${LX(p.k, 1)}\times${LX(p.x / 100, 3)}${p.b < 0 ? '' : '+'}${LX(p.b, 2)}\approx${LX(c.y, 2)}\ \text N`, R`\text{écart relatif}=\dfrac{F_{\text{modèle}}-F_{\text{mesure}}}{F_{\text{mesure}}}`],
  dit: (p, t, c) => (c.q < .06 ? 'Le modèle passe au plus près des mesures.' : 'Les traits orange montrent les écarts : réduis-les.') + (p.x > 10 ? ' Attention, tu prévois hors de la zone mesurée : le modèle n’y a pas été validé.' : ''),
  defis: [['Descends l’écart quadratique moyen sous 0,05 N.', (p, t, c) => c.q < .05, { k: 25, b: 0 }, 'La force augmente de 2,5 N pour 10 cm, soit k ≈ 25 N/m, et le décalage est proche de zéro.'],
    ['Avec un capteur bien réglé (b = 0) et un modèle à moins de 5 % d’écart, prévois la force pour 8 cm.', (p, t, c) => p.b === 0 && c.rel < .05 && p.x === 8, { k: 25, b: 0, x: 8 }, 'F = 25 × 0,080 = 2,0 N. La mesure donne 2,05 N : le modèle est validé dans cette zone.']]
};

// ---------- Moteur commun ----------
const MO = { id: '', p: {}, t: 0, joue: 0, sol: null, tou: 0, maj: 0 };
const mdep = m => { const p = {}; (m.par || []).forEach(q => p[q[0]] = q[5]); (m.ch || []).forEach(q => p[q[0]] = q[3]); return p; };
const mdur = m => m.dur ? m.dur(MO.p) : 0, mfait = id => (S.mod[id] || []).length, mpas = m => m.dt || mdur(m) / 400;
function mdebut(id, p, t) { const m = MOD[id]; Object.assign(MO, { id, p: { ...mdep(m), ...p }, joue: 0, sol: null, tou: 0 }); MO.t = borne(t ?? m.t0 ?? 0, 0, mdur(m)); }
const mval = (q, v) => +borne(q[2] + Math.round((v - q[2]) / q[4]) * q[4], q[2], q[3]).toFixed(4), mtxt = (q, v) => nb(v, q[7] || 1) + (q[6] ? ' ' + q[6] : '');
const mtemps = (m, t) => (m.ut === 'h' ? hd(Math.round(t * 60)) : nb(t, m.dt === 1 ? 0 : 2) + ' ' + (m.ut || 's')), mlois = (m, c) => m.lois(MO.p, MO.t, c).map(x => `<div>${T('$' + x + '$')}</div>`).join('');
const mdefis = m => m.defis.map(([q, , , ex], i) => { const ok = (S.mod[MO.id] || []).includes(i); return `<div class="defi${ok ? ' ok' : ''}"><p><b>${ok ? '✓ Réussi. ' : ''}${q}</b></p>${MO.sol === i ? `<p>${ex}</p><p class="petit gris">Le modèle est réglé sur cette solution.</p>` : `<div>${bt('msol', ok ? 'Revoir l’explication' : 'Voir la solution', i, 'b2')}</div>`}</div>`; }).join('');
// Met à jour le dessin et les valeurs sans toucher aux curseurs, pour ne pas interrompre un glissement
function mpeint(vite) {
  const m = MOD[MO.id], g = $('mdes'); if (!g) { MO.joue = 0; return; } const p = MO.p, D = mdur(m); MO.t = borne(MO.t, 0, D); const c = m.calc(p, MO.t);
  g.innerHTML = m.dess(p, MO.t, c); (m.prise || []).forEach((q, i) => { const e = $('mp' + i), z = q.de.call(m, p, MO.t, c); e.style.display = z ? '' : 'none'; if (z) { e.setAttribute('cx', borne(z[0], 8, 332).toFixed(1)); e.setAttribute('cy', borne(z[1], 8, m.H - 8).toFixed(1)); } });
  m.lect(p, MO.t, c).forEach(([, v], i) => { const e = $('mv' + i); if (e.innerHTML !== v) e.innerHTML = v; });
  (m.par || []).forEach(q => { const s = mtxt(q, p[q[0]]), r = $('mr-' + q[0]); $('mb-' + q[0]).textContent = s; if (+r.value !== p[q[0]]) r.value = p[q[0]]; r.setAttribute('aria-valuetext', s); });
  if (D && !m.cache) { const r = $('mr-t'), s = mtemps(m, MO.t); r.max = D; r.step = mpas(m); r.value = MO.t; r.setAttribute('aria-valuetext', s); $('mb-t').textContent = s; }
  const x = $('mdit'), s = m.dit(p, MO.t, c); if (x.textContent !== s) x.textContent = s; if (m.apres) $('mapr').innerHTML = m.apres(p, MO.t, c);
  if (!vite || performance.now() - MO.maj > 150) { MO.maj = performance.now(); $('mloi').innerHTML = mlois(m, c); }
}
function mverif() { // défi réussi : seulement par un réglage de l’élève, une fois le geste terminé
  const m = MOD[MO.id]; if (!MO.tou || MO.joue || !$('mdef')) return; const c = m.calc(MO.p, MO.t), l = S.mod[MO.id] || [], n = m.defis.map((d, i) => i).filter(i => !l.includes(i) && m.defis[i][1](MO.p, MO.t, c));
  if (n.length) { S.mod[MO.id] = [...l, ...n]; n.forEach(i => effort('mod-' + MO.id + '-' + i, 3)); sauver(); sonne('juste'); $('mdef').innerHTML = mdefis(m); $('mbra').textContent = 'Bravo, défi réussi !'; }
}
const mtouche = () => { MO.tou = 1; if (MO.sol != null) { MO.sol = null; $('mdef').innerHTML = mdefis(MOD[MO.id]); } $('mbra').textContent = ''; };
const mbouton = () => { const b = $('mjoue'); if (b) b.textContent = MO.joue ? 'Pause' : MOD[MO.id].cache ? 'Animer' : 'Lancer le temps'; };
function mboucle(av) {
  const n = ++MO.joue, m = MOD[MO.id]; mbouton(); $('mdit').setAttribute('aria-live', 'off');
  const f = h => { if (MO.joue !== n || !$('mdes')) return; const D = mdur(m); MO.t += Math.min(.1, (h - av) / 1000) * (m.reel ? D / m.reel : m.vit || 1); av = h; if (MO.t >= D) { if (m.cache) MO.t -= D; else { MO.t = D; mstop(); return; } } mpeint(1); requestAnimationFrame(f); };
  requestAnimationFrame(h => { av = h; f(h); });
}
function mstop() { MO.joue = 0; if (!$('mdes')) return; $('mdit').setAttribute('aria-live', 'polite'); mbouton(); mpeint(); mverif(); }
const lienMod = K => MOD[K.id] ? `<section class="carte liste">${lien(K.slug + '-modele', 'Modèle à manipuler', MOD[K.id].t + (mfait(K.id) ? ', ' + pl(mfait(K.id), 'défi réussi', 'défis réussis') + ' sur ' + MOD[K.id].defis.length : ''))}</section>` : '';
const VM = {
  modeles() {
    const o = ['s', 'h'].includes(U.mat) ? U.mat : 'h', l = PRETS.filter(K => K.mat === o && MOD[K.id]), n = l.reduce((a, K) => a + mfait(K.id), 0), d = l.reduce((a, K) => a + MOD[K.id].defis.length, 0);
    return tete('Modèles à manipuler', 'Bouge, observe, puis relie à la loi du cours', 'reviser') + `<main><div class="rang">${['h', 's'].map(k => puce('mat', k, PROGRAMMES[k].nom, k === o)).join('')}</div><p>${pl(n, 'défi réussi', 'défis réussis')} sur ${d}.</p><section class="carte liste">${l.map(K => lien(K.slug + '-modele', MOD[K.id].t, K.nom + (mfait(K.id) ? ', ' + mfait(K.id) + ' sur ' + MOD[K.id].defis.length + ' ✓' : ''))).join('')}</section></main>`;
  },
  modele(K) {
    const m = MOD[K.id]; if (MO.id !== K.id) mdebut(K.id); MO.joue = 0; const p = MO.p, c = m.calc(p, MO.t), D = mdur(m);
    setTimeout(() => { if ($('mdes') && MO.id === K.id) { mpeint(); if (m.cache && !matchMedia('(prefers-reduced-motion: reduce)').matches) mboucle(performance.now()); } });
    return tete(m.t, K.nom, K.slug) + `<main class="mod"><p>${m.d}</p><div class="deux"><div class="pile mfig"><section class="carte"><svg id="msvg" viewBox="0 0 340 ${m.H}" role="group" aria-label="${esc(m.t)}"><g id="mdes" aria-hidden="true">${m.dess(p, MO.t, c)}</g>${(m.prise || []).map((q, i) => `<circle id="mp${i}" data-p="${i}" r="15" class="prise"><title>${q.n}</title></circle>`).join('')}</svg>
${D ? `<div class="mtps"><button type="button" class="bt" id="mjoue" data-a="mjouer">${m.cache ? 'Animer' : 'Lancer le temps'}</button>${m.cache ? '' : `<label>Temps : <b id="mb-t">${mtemps(m, MO.t)}</b><input type="range" id="mr-t" data-m="t" min="0" max="${D}" step="${mpas(m)}" value="${MO.t}"></label>`}</div>` : ''}</section></div>
<div class="pile"><section class="carte"><h2>Réglages</h2>${(m.ch || []).map(([k, n, l]) => `<div><b>${n}</b><div class="rang" style="padding-top:6px">${l.map(([v, t]) => puce('mch', k + ',' + v, t, p[k] === v)).join('')}</div></div>`).join('')}${(m.par || []).map(q => `<label>${q[1]} : <b id="mb-${q[0]}">${mtxt(q, p[q[0]])}</b><input type="range" id="mr-${q[0]}" data-m="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${p[q[0]]}"></label>`).join('')}<div class="rang">${m.btn ? bt('mbtn', m.btn[1]) : ''}${bt('mreset', 'Remettre au départ', '', 'b2')}</div></section></div></div>
<div class="deux"><section class="carte"><h2>Ce que tu observes</h2><p id="mdit" aria-live="polite">${m.dit(p, MO.t, c)}</p><dl class="mes">${m.lect(p, MO.t, c).map(([n, v], i) => `<div><dt>${n}</dt><dd id="mv${i}">${v}</dd></div>`).join('')}</dl>${m.apres ? `<div id="mapr">${m.apres(p, MO.t, c)}</div>` : ''}<h3>Les lois, avec tes valeurs</h3><div id="mloi" class="mloi" tabindex="0" role="group" aria-label="Lois du cours">${mlois(m, c)}</div></section>
<section class="carte"><h2>Défis</h2><p id="mbra" class="vert" role="status" style="font-weight:700"></p><div id="mdef" class="pile">${mdefis(m)}</div></section></div>
<section class="carte liste"><h2>À approfondir</h2>${lien(K.slug, 'Reprendre le cours', K.nom)}${lien(K.slug + '-exos', 'S’entraîner', 'Exercices corrigés')}</section>${sources(K.src, m.hyp + ' Exemple construit pour l’appli.')}</main>`;
  }
};
const AM = {
  mjouer() { mtouche(); if (MO.joue) mstop(); else { if (MO.t >= mdur(MOD[MO.id]) - 1e-6) MO.t = 0; mboucle(performance.now()); } return true; },
  mch(v) { const [k, x] = v.split(','), j = MO.joue; mtouche(); MO.p[k] = x; document.querySelectorAll('[data-a=mch]').forEach(b => { const [a, y] = b.dataset.v.split(','); if (a === k) b.setAttribute('aria-pressed', y === x); }); mpeint(); MO.joue = 0; mverif(); MO.joue = j; return true; },
  mbtn() { mtouche(); const k = MOD[MO.id].btn[0]; MO.p[k] = (MO.p[k] || 0) + 1; mpeint(); mverif(); return true; },
  mreset() { mdebut(MO.id); }, msol(v) { mdebut(MO.id, { ...MOD[MO.id].defis[v][2] }, MOD[MO.id].defis[v][2].t); delete MO.p.t; MO.sol = +v; }
};
document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.m; if (!k) return; mtouche(); if (k === 't') { if (MO.joue) { MO.joue = 0; mbouton(); } MO.t = +e.target.value; } else MO.p[k] = mval(MOD[MO.id].par.find(q => q[0] === k), +e.target.value); mpeint(); });
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.m) { const j = MO.joue; MO.joue = 0; mverif(); MO.joue = j; } });
document.addEventListener('pointerdown', e => {
  const h = e.target.dataset && e.target.dataset.p; if (h == null || !$('msvg')) return; e.preventDefault(); const s = $('msvg'), m = MOD[MO.id], q = m.prise[+h]; if (MO.joue) { MO.joue = 0; mbouton(); } mtouche(); try { s.setPointerCapture(e.pointerId); } catch (x) { }
  const pos = e => { const P = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [P.x, P.y]; }, z = e.target, d0 = pos(e), dx = +z.getAttribute('cx') - d0[0], dy = +z.getAttribute('cy') - d0[1];
  const bouge = e => { const [x, y] = pos(e), r = q.vers.call(m, MO.p, x + dx, y + dy, MO.t, m.calc(MO.p, MO.t)); Object.entries(r).forEach(([k, v]) => { if (!isFinite(v)) return; if (k === 't') MO.t = borne(v, 0, mdur(m)); else MO.p[k] = mval(m.par.find(q => q[0] === k), v); }); mpeint(1); };
  const fin = () => { s.removeEventListener('pointermove', bouge); s.removeEventListener('pointerup', fin); s.removeEventListener('pointercancel', fin); mpeint(); mverif(); };
  s.addEventListener('pointermove', bouge); s.addEventListener('pointerup', fin); s.addEventListener('pointercancel', fin);
});
function propreMod(o, n) { Object.entries(obj(o.mod)).forEach(([k, l]) => { if (Object.hasOwn(MOD, k) && Array.isArray(l)) n.mod[k] = [...new Set(l)].filter(i => Number.isInteger(i) && MOD[k].defis[i]); }); }
