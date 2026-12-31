// ---------- Fiche de la veille : l’essentiel d’un chapitre sur une page A4 ----------
// Chaque élément : [leçon, priorité (1 = gardé en premier), texte]. La page est mesurée avec les dimensions du papier, pas celles de l’écran.
const VEL = 680, VEH = 940; // largeur et hauteur utiles en pixels, avec une marge de sécurité pour l’imprimante
function elemsV(K) {
  const l = []; K.LECONS.forEach((L, i) => L.b.forEach(b => { const [k, x, y] = b, n = i + 1, un = s => (/^(•|\*{0,2}1\.)/.test(s) ? '\n' : '') + s.replace(/\n+/g, '\n'), fin = s => /[?!.]$/.test(s) ? s : s + '.';
    if (k === 'def') l.push([n, 1, `**${fin(x)}** ${un(y)}`]); if (k === 'th') l.push([n, 1, `**${fin(x)}** ${un(y)}`, 'f']); if (k === 'aut') l.push([n, 1, `**${fin(b[2])}** ${b[4]}${b[6] ? ' « ' + b[6] + ' »' : ''}`, 'f']);
    if (k === 'tab' && !(K.mat === 'p' && /en une ligne/.test(x))) l.push([n, 2, `**${fin(x)}** ` + fin(y.map(r => r[0] + ' : ' + r[1]).join(' ; '))]); if (k === 'piege') l.push([n, 3, '**Attention.** ' + x]); if (k === 'meth') l.push([n, 4, `**Méthode : ${fin(x)}** ${un(y)}`]); }));
  if (K.mat === 'p') REPERES.forEach(r => { if (r[3].includes(+K.id.slice(1))) l.push([0, 5, `**${r[0]}.** ` + r[1].map(d => d[0] + ' : ' + d[1]).join(' ')]); });
  return l;
}
const pageV = (l, K, t) => `<div class="a4" style="font-size:${t}px;--tv:${t}px">${[...K.LECONS.map((L, i) => [i + 1, L.t]), [0, 'Repères liés']].map(([n, h]) => { const e = l.filter(x => x[0] === n); return e.length ? `<section><h3>${n ? n + '. ' : ''}${h}</h3>${e.map(x => `<p${x[3] ? ' class="f"' : ''}>${T(x[2])}</p>`).join('')}</section>` : ''; }).join('')}</div>`;
const MEMV = {};
function composeV(K, sans) {
  const cle = K.id + sans.join() + (document.fonts ? document.fonts.status : ''); if (MEMV[cle]) return MEMV[cle];
  const tout = elemsV(K).filter(x => !sans.includes(x[0])), z = document.createElement('div'); z.className = 'mesv'; z.style.cssText = `position:absolute;left:-9999px;top:0;width:${VEL}px;visibility:hidden`; document.body.append(z);
  const tient = (l, t) => { z.innerHTML = pageV(l, K, t); const a = z.firstChild; return a.scrollHeight <= VEH && a.scrollWidth <= VEL + 1; };
  // D’abord l’essentiel, à la plus grande taille possible. Les méthodes et les repères remplissent ensuite la place qui reste
  const base = tout.filter(x => x[1] < 4), plein = pris => tout.filter(x => pris.has(x)); let t = [15, 14, 13, 12.5, 12, 11.5, 11].find(t => tient(base, t)), pris = new Set(base), n = 0, p = 0;
  if (!t) { t = 11; pris = new Set(); [...base].sort((a, b) => a[1] - b[1]).forEach(x => { pris.add(x); if (!tient(plein(pris), t)) { pris.delete(x); n++; if (x[1] === 1) p++; } }); }
  else if (pris.size < tout.length) { t = Math.min(t, 13); [...tout].filter(x => x[1] > 3).sort((a, b) => a[1] - b[1]).forEach(x => { pris.add(x); if (!tient(plein(pris), t)) pris.delete(x); }); t = [15, 14, 13].find(u => u > t && tient(plein(pris), u)) || t; }
  const r = { l: plein(pris), t, n, p };
  z.remove(); return MEMV[cle] = r;
}
const VQ = {
  veilles() { return choixCh('veille', 'Fiche de la veille', 'L’essentiel d’un chapitre, sur une page à imprimer', K => pl(K.LECONS.length, 'leçon') + ' sur une page'); },
  veille(K) {
    const sans = U.vsans || [], c = composeV(K, sans);
    return `<style>@page{size:A4 portrait;margin:12mm}</style>` + tete('Fiche de la veille', K.nom, K.slug) + `<main class="veille"><div class="lecture"><section class="carte pasprint"><p>Définitions, propriétés et formules, sur une seule page A4. Relis-la la veille, puis dors : elle ne remplace pas les exercices.</p>${c.n ? `<p>${pl(c.n, 'élément')} ne ${c.n > 1 ? 'tiennent' : 'tient'} pas sur la page${c.p ? ', dont ' + pl(c.p, 'définition ou propriété', 'définitions ou propriétés') : ''}. Décoche les leçons que tu connais bien pour faire de la place.</p>` : ''}<details${U.hvl ? ' open' : ''} data-d="vl"><summary>Choisir les leçons</summary><div>${K.LECONS.map((L, i) => `<label class="coche"><input type="checkbox" data-c="vles" data-v="${i + 1}"${sans.includes(i + 1) ? '' : ' checked'}><span>${i + 1}. ${L.t}</span></label>`).join('')}</div></details><div class="rang">${bt('impr', 'Imprimer la fiche')}<a class="bt b2" href="#${K.slug}-fiches">Me tester avant</a></div></section><article class="feuille"><header><h2>${K.nom}</h2><span>${PROGRAMMES[K.mat].nom}, terminale</span></header>${pageV(c.l, K, c.t)}</article>${sources(K.src, 'Fiche tirée des leçons de l’appli.')}</div></main>`;
  }
};
const CQ = { vles(v, on) { const s = new Set(U.vsans || []); on ? s.delete(+v) : s.add(+v); const K = ici(); if (s.size >= K.LECONS.length) s.delete(+v); U.vsans = [...s].sort(); } };
