// Écoute : traduit le texte et les formules d’une leçon en phrases à lire à voix haute
const parle = (() => {
  const GREC = { alpha: 'alpha', beta: 'bêta', gamma: 'gamma', delta: 'delta', Delta: 'delta', varepsilon: 'epsilon', epsilon: 'epsilon', eta: 'êta', theta: 'thêta', lambda: 'lambda', mu: 'mu', nu: 'nu', pi: 'pi', sigma: 'sigma', tau: 'tau', varphi: 'phi', phi: 'phi', Phi: 'phi', omega: 'oméga', Omega: 'oméga', ell: 'l', infty: 'l’infini', langle: 'moyenne de', rangle: '', emptyset: 'ensemble vide', hbar: 'h barre' };
  const FONC = { cos: 'cosinus', sin: 'sinus', tan: 'tangente', ln: 'logarithme', log: 'logarithme décimal', arg: 'argument', max: 'maximum', min: 'minimum', PGCD: 'PGCD', exp: 'exponentielle' };
  const OPE = { times: 'fois', cdot: 'scalaire', leqslant: 'inférieur ou égal à', leq: 'inférieur ou égal à', geqslant: 'supérieur ou égal à', geq: 'supérieur ou égal à', neq: 'différent de', approx: 'environ égal à', equiv: 'est congru à', in: 'dans', notin: 'hors de', to: 'tend vers', mapsto: '⇒', iff: 'équivaut à', implies: 'entraîne', pm: 'plus ou moins', mid: 'divise', nmid: 'ne divise pas', cap: 'inter', cup: 'union', wedge: 'vectoriel', cdots: 'etc.,', ldots: 'etc.,', dots: 'etc.,', perp: 'orthogonal à', circ: 'rond', subset: 'est inclus dans', rightarrow: 'donne', sim: 'environ', ll: 'très inférieur à', gg: 'très supérieur à', parallel: 'parallèle à', colon: ':' };
  const SIGNE = { '=': 'égale', '+': 'plus', '-': 'moins', '−': 'moins', '<': 'strictement inférieur à', '>': 'strictement supérieur à', '/': 'sur', '!': 'factorielle', '°': 'degrés', '%': 'pour cent', '*': 'fois', '×': 'fois' };
  const UNITE = { kg: 'kilogrammes', g: 'grammes', m: 'mètres', cm: 'centimètres', mm: 'millimètres', km: 'kilomètres', s: 'secondes', ms: 'millisecondes', h: 'heures', min: 'minutes', J: 'joules', kJ: 'kilojoules', W: 'watts', kW: 'kilowatts', Wh: 'wattheures', kWh: 'kilowattheures', Ah: 'ampères-heures', V: 'volts', A: 'ampères', N: 'newtons', Pa: 'pascals', Hz: 'hertz', kHz: 'kilohertz', dB: 'décibels', K: 'kelvins', L: 'litres', C: 'coulombs', T: 'teslas', rad: 'radians', 'm/s': 'mètres par seconde', 'km/h': 'kilomètres par heure', 'rad/s': 'radians par seconde', 'tr/min': 'tours par minute', eV: 'électronvolts', nm: 'nanomètres', '%': 'pour cent' };
  const SAUTE = new Set(['displaystyle', 'textstyle', 'left', 'right', 'Big', 'big', 'bigl', 'bigr', 'Bigl', 'Bigr', 'mathcal', 'mathbb', 'mathbf', 'boldsymbol', 'mathstrut', 'limits', 'nolimits', 'hspace']);
  const F = new Set('fghuvwyzFGHPEVMTXYpsx'.split('')); // lettres suivies d’une parenthèse : « f de x »
  // Découpe : chaque élément est { c: commande ou caractère, a: arguments, i: indice, e: exposant }
  function lit(s) {
    let p = 0;
    const blanc = () => { while (p < s.length && (/\s/.test(s[p]) || (s[p] === '\\' && /[,;:! ]/.test(s[p + 1] || '') && ++p))) p++; };
    const un = () => { blanc(); if (s[p] === '{') { p++; const l = suite('}'); p++; return l; } if (/\d/.test(s[p] || '')) return [{ c: 'nb', t: s[p++] }]; const x = atome(); return x ? [x] : []; };
    const brut = () => { blanc(); if (s[p] !== '{') return s[p++]; let n = 1, d = ++p; while (p < s.length && n) { if (s[p] === '{') n++; if (s[p] === '}') n--; p++; } return s.slice(d, p - 1); };
    function atome() {
      blanc(); if (p >= s.length) return null; const c = s[p];
      if (c === '{') { p++; const l = suite('}'); p++; return { c: 'groupe', a: [l] }; }
      if (c === '\\') {
        const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(p)); p += m[0].length; const k = m[1];
        if (SAUTE.has(k)) return atome();
        if (['dfrac', 'frac', 'tfrac', 'dbinom', 'binom'].includes(k)) return { c: k.includes('binom') ? 'binom' : 'frac', a: [un(), un()] };
        if (k === 'sqrt') { let n = null; blanc(); if (s[p] === '[') { const f = s.indexOf(']', p); n = lit(s.slice(p + 1, f)); p = f + 1; } return { c: 'sqrt', a: [un()], n }; }
        if (['vec', 'overrightarrow', 'overline', 'bar', 'widehat', 'hat', 'dot', 'ddot', 'underline'].includes(k)) return { c: k, a: [un()] };
        if (['text', 'mathrm', 'textbf', 'operatorname', 'textit', 'mathit'].includes(k)) return { c: 'text', t: brut() };
        if (k === 'begin') { const e = brut(), f = s.indexOf('\\end{' + e + '}', p), d = s.slice(p, f); p = f + e.length + 6; return { c: 'tableau', k: e, l: d.split(/\\\\(?:\[[^\]]*\])?/).map(x => x.split('&').map(y => lit(y))) }; }
        return { c: k === '{' || k === '}' ? '' : k === '|' ? '‖' : k === '\\' ? ',' : k, cmd: 1 };
      }
      const n = /^\d[\d\s]*(?:(?:\{,\}|,)\d+)?/.exec(s.slice(p)); if (n) { p += n[0].length; return { c: 'nb', t: n[0].replace(/\s/g, '').replace('{,}', ',') }; }
      p++; return { c };
    }
    function suite(fin) {
      const l = []; for (;;) { blanc(); if (p >= s.length || s[p] === fin) return l;
        if (s[p] === '_' || s[p] === '^') { const k = s[p++] === '_' ? 'i' : 'e', v = un(); if (!l.length) l.push({ c: '' }); l[l.length - 1][k] = v; continue; }
        if (s[p] === '\'') { p++; if (l.length) l[l.length - 1].prime = (l[l.length - 1].prime || 0) + 1; continue; }
        const x = atome(); if (x) l.push(x); }
    }
    return suite();
  }
  const simple = l => l.length === 1 || (l.length === 2 && l[0].c === '-') || (l.length === 2 && l.every(x => x.c.length === 1 || x.c === 'nb' || GREC[x.c]));
  let cplx = false;
  function dit(l) {
    const r = []; let ouvre = 0;
    for (let i = 0; i < l.length; i++) {
      const x = l[i], av = l[i - 1], ap = l[i + 1]; let m = '';
      // Intervalle ou crochet
      if (x.c === '[' || x.c === ']') {
        let j = i + 1, n = 0; while (j < l.length && !((l[j].c === ']' || l[j].c === '[') && !n)) j++;
        const d = l.slice(i + 1, j), k = d.findIndex(y => y.c === ';'), f = l[j] || { c: ']' };
        if (k > 0) { const a = d.slice(0, k), b = d.slice(k + 1), inf = z => z.some(y => y.c === 'infty'), ia = x.c === '[', ib = f.c === ']';
          m = inf(a) && inf(b) ? 'de moins l’infini à plus l’infini' : inf(a) ? 'de moins l’infini à ' + dit(b) + (ib ? ' inclus' : ' exclu') : inf(b) ? 'de ' + dit(a) + (ia ? ' inclus' : ' exclu') + ' à plus l’infini' : 'de ' + dit(a) + ' à ' + dit(b) + (ia && ib ? ', bornes incluses' : !ia && !ib ? ', bornes exclues' : ia ? ', ' + dit(a) + ' inclus, ' + dit(b) + ' exclu' : ', ' + dit(a) + ' exclu, ' + dit(b) + ' inclus'); }
        else if (f.i && f.e) m = 'crochet de ' + dit(d) + ', entre ' + dit(f.i) + ' et ' + dit(f.e) + ',';
        else m = /^(nb|n|m|p|q|2)$/.test((d[0] || {}).c || '') || d.some(y => y.c === 'pi') ? 'modulo ' + dit(d) : dit(d);
        i = j; r.push(m); if (f.e && !f.i) r.push(puis(f.e)); continue;
      }
      if (x.c === '|' || x.c === '‖') { let j = i + 1; while (j < l.length && l[j].c !== x.c) j++; r.push((x.c === '‖' ? 'norme de ' : cplx ? 'module de ' : 'valeur absolue de ') + dit(l.slice(i + 1, j)) + ','); if (l[j] && l[j].e) r.push(puis(l[j].e)); i = j; continue; }
      if (x.c === '(') {
        let j = i + 1, n = 1; while (j < l.length) { if (l[j].c === '(') n++; if (l[j].c === ')' && !--n) break; j++; }
        const d = l.slice(i + 1, j), f = l[j] || {}, dd = dit(d), pv = d.some(y => y.c === ';'), fct = av && (F.has(av.c) || FONC[av.c] || (av.c === 'text' && FONC[av.t]) || GREC[av.c] && ['sigma', 'varphi', 'theta', 'omega', 'Phi'].includes(av.c)) && !/^(moins|plus)/.test(dd) && !(av.c === 'h' && d.length > 1) || av && av.prime;
        const noms = d.every(y => /^[A-Za-z]$/.test(y.c));
        if (pv && av && /^[A-Z]$/.test(av.c) && !FONC[av.c] && !/^[BPVE]$/.test(av.c)) m = 'de coordonnées ' + dd;
        else if (av && av.c === 'text' && FONC[av.t]) m = 'de ' + dd; else if (fct) m = (FONC[av.c] ? '' : 'de ') + dd + (d.length > 1 ? ',' : '');
        else if (pv || noms || (!av && j >= l.length - 1)) m = dd; else m = (r.length && !(av && av.c === 'text' && av.t.length > 1) ? 'facteur de ' : av && av.c === 'text' && av.t.length > 1 ? 'de ' : '') + dd + ',';
        if (m.startsWith('facteur de ') && av && (OPE[av.c] || SIGNE[av.c] || av.c === ',')) m = m.slice(11);
        r.push(m); if (f.prime) r.push('prime'); if (f.i) r.push('indice ' + dit(f.i)); if (f.e) r.push('le tout ' + puis(f.e)); i = j; continue;
      }
      if (x.c === ')') continue;
      if (x.c === 'frac') m = x.a[0].length && simple(x.a[0]) && simple(x.a[1]) ? dit(x.a[0]) + ' sur ' + dit(x.a[1]) : dit(x.a[0]) + (simple(x.a[0]) ? ' sur ' : ', le tout sur ') + dit(x.a[1]) + ',';
      else if (x.c === 'binom') m = dit(x.a[1]) + ' parmi ' + dit(x.a[0]);
      else if (x.c === 'sqrt') m = 'racine ' + (x.n ? 'd’ordre ' + dit(x.n) + ' ' : '') + 'de ' + dit(x.a[0]) + (x.a[0].length > 1 ? ',' : '');
      else if (x.c === 'vec' || x.c === 'overrightarrow') m = 'vecteur ' + dit(x.a[0]);
      else if (x.c === 'overline' || x.c === 'bar') m = dit(x.a[0]) + ' barre';
      else if (x.c === 'widehat' || x.c === 'hat') m = 'angle ' + dit(x.a[0]);
      else if (x.c === 'dot') m = dit(x.a[0]) + ' point'; else if (x.c === 'ddot') m = dit(x.a[0]) + ' deux points'; else if (x.c === 'underline') m = dit(x.a[0]);
      else if (x.c === 'groupe') m = dit(x.a[0]);
      else if (x.c === 'tableau') m = x.k === 'cases' || x.k === 'aligned' ? x.l.map(z => z.map(dit).join(' ')).join(' ; ') : x.l.every(z => z.length === 1) ? 'de coordonnées ' + x.l.map(z => dit(z[0])).join(', ') : 'matrice ' + x.l.map((z, k) => 'ligne ' + (k + 1) + ' : ' + z.map(dit).join(', ')).join(' ; ') + ',';
      else if (x.c === 'nb') m = x.t;
      else if (x.c === 'text') {
        const t = x.t.trim();
        if (t === 'e' && x.e) { r.push('exponentielle de ' + dit(x.e) + (x.e.length > 1 ? ',' : '')); continue; }
        const pre = av && (av.c === 'nb' || av.c === 'text' && UNITE[av.t.trim()]); m = FONC[t] || (pre && UNITE[t]) || (t === 'd' ? 'd' : t.replace(/²/g, ' carré').replace(/\//g, ' sur '));
      }
      else if (x.c === 'e' && x.e) { r.push('exponentielle de ' + dit(x.e) + (x.e.length > 1 ? ',' : '')); continue; }
      else if (x.c === 'lim') { r.push('la limite' + (x.i ? ', quand ' + dit(x.i) : '') + ', de'); continue; }
      else if (x.c === 'int') { r.push('l’intégrale' + (x.i ? ' de ' + dit(x.i) + ' à ' + dit(x.e || []) : '') + ' de'); continue; }
      else if (x.c === 'sum') { r.push('la somme' + (x.i ? ', pour ' + dit(x.i) + (x.e ? ' jusqu’à ' + dit(x.e) : '') + ',' : '') + (ap && ap.c === 'vec' ? ' des' : ' de')); continue; }
      else if (FONC[x.c]) m = FONC[x.c] + (x.prime ? ' prime' : '') + (x.i ? ' de base ' + dit(x.i) : '') + (x.e ? ' ' + puis(x.e) : '') + (ap && !x.prime && !SIGNE[ap.c] && !OPE[ap.c] && ap.c !== ',' ? ' de' : '');
      else if (x.c === 'infty') m = av && (av.c === '+' || av.c === '-') ? 'l’infini' : 'l’infini';
      else if (GREC[x.c] != null) m = GREC[x.c];
      else if (x.c === 'cdot') m = av && (av.c === 'vec' || av.c === 'overrightarrow') ? 'scalaire' : 'fois';
      else if (OPE[x.c]) m = OPE[x.c]; else if (SIGNE[x.c]) m = SIGNE[x.c];
      else if (x.c === ';' || x.c === ',') m = ','; else if (x.c === '.' || x.c === ':') m = x.c; else if (x.c === 'quad' || x.c === 'qquad') m = ',';
      else if (x.cmd && x.c) m = '⟦' + x.c + '⟧'; // commande inconnue, repérée par les contrôles
      else m = x.c;
      if (FONC[x.c]) { r.push(m); continue; }
      if (x.prime) m += x.prime > 1 ? ' seconde' : ' prime';
      if (x.i) { const d = dit(x.i); m += simple(x.i) || x.i.every(y => /^\w$/.test(y.c) || y.c === 'text') ? ' ' + d : ' indice ' + d + ','; }
      if (x.e) m += ' ' + puis(x.e);
      r.push(m);
    }
    return r.filter(Boolean).join(' ').replace(/(\S+) ⇒/g, 'qui à $1 associe').replace(/ +,/g, ',').replace(/,(\s*,)+/g, ',').replace(/\s+/g, ' ').trim();
  }
  const puis = e => { const d = dit(e); return d === '2' ? 'au carré' : d === '3' ? 'au cube' : d === 'rond' ? 'degrés' : d === 'plus' ? 'par valeurs supérieures' : d === 'moins' ? 'par valeurs inférieures' : 'puissance ' + d + (e.length > 1 ? ',' : ''); };
  const lettres = { '₊': ' plus ', '₁': ' 1', '₂': ' 2', '₀': ' 0', 'ₙ': ' n', '²': ' au carré', '³': ' au cube', '∞': 'l’infini', '⩽': ' inférieur ou égal à ', '⩾': ' supérieur ou égal à ', '→': ', puis ', '≡': ' congru à ', '−': 'moins ', '·': ' ', '′': ' prime', '…': '…', '°': ' degrés', '×': ' fois ', '≈': ' environ ', 'ℂ': 'C', 'ℝ': 'R', 'ⁿ': ' puissance n', 'ℓ': 'l' };
  return (s, complexe) => {
    cplx = !!complexe;
    return String(s).replace(/```[\s\S]*?```/g, ' Le programme est affiché dans la leçon. ').replace(/`([^`]*)`/g, (_, c) => c.replace(/_/g, ' ').replace(/\/\//g, ' division entière ').replace(/==/g, ' égale ').replace(/\*\*/g, ' puissance ').replace(/[()[\]{}:"]/g, ' ').replace(/%/g, ' modulo '))
      .replace(/\$([^$]*)\$/g, (_, f) => ' ' + dit(lit(f)) + ' ').replace(/\*\*/g, '').replace(/•\s*/g, '').replace(/ = /g, ' égale ').replace(/ \+ /g, ' plus ').replace(/ [×*] /g, ' fois ').replace(/ < /g, ' inférieur à ').replace(/ > /g, ' supérieur à ').replace(/=/g, ' égale ').replace(/\s\/\s/g, ', ')
      .replace(/[₊₁₂₀ₙ²³∞⩽⩾→≡−·′°×≈ℂℝⁿℓ]/g, c => lettres[c]).replace(/%/g, ' pour cent').replace(/[«»"]/g, '').replace(/ (sur|dans)\s+de (?=\S+( \S+)? (inclus |exclu )?à )/g, ' $1 l’intervalle de ').replace(/\n+/g, '\n').replace(/[ \t\u00a0]+/g, ' ').replace(/ ([,.])/g, '$1').replace(/ -(?=\p{L})/gu, ' ').replace(/ :,/g, ' :').replace(/,\s*([.;:!?])/g, '$1').replace(/,(\s*,)+/g, ',').replace(/,\s*(?=\n|$)/g, '')
      .replace(/\+l’infini/g, 'plus l’infini').replace(/\[batterie/g, 'batterie').replace(/cent\]/g, 'cent').replace(/Variations sur \[([^;\]]*) ; ([^\]]*)\]/, 'Variations sur l’intervalle de $1 à $2').replace(/congru à b \[n\]/, 'congru à b modulo n').replace(/! égale/g, 'point d’exclamation égale').replace(/< égale/g, 'inférieur égale').replace(/> égale/g, 'supérieur égale').replace(/^\s*\/ | \/ (?=\p{L}+er )/gu, ' ')
      .replace(/\bkm\/h\b/g, 'kilomètres par heure').replace(/\bm au (carré|cube)\/s\b/g, 'mètres $1s par seconde').replace(/\bm\/s( au carré)?/g, (_, c) => 'mètres par seconde' + (c || '')).replace(/\brad\/s\b/g, 'radians par seconde').replace(/\btr\/min\b/g, 'tours par minute').replace(/\bV\/m\b/g, 'volts par mètre').replace(/\(N m\)/g, '(newtons mètres)').replace(/newtons \(N\)/g, 'newtons').replace(/\(N\)/g, '(newtons)').replace(/\(Pa\)/g, '(pascals)').replace(/\ben rad\b/g, 'en radians').replace(/\bkHz en Hz\b/g, 'kilohertz en hertz').trim();
  };
})();
