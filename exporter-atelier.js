// Fabrique un atelier autonome avec les seuls modèles à manipuler, pour les faire retravailler ailleurs : node exporter-atelier.js sortie.html
const fs = require('fs'), path = require('path'), L = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const phy = L('modeles.js'), si = L('modeles-si.js'), i1 = phy.indexOf('MOD.h1 = {'), i2 = si.indexOf('// ---------- Moteur commun'), app = L('app.js');
const prend = (d, f) => { const i = app.indexOf(d), j = app.indexOf(f, i); if (i < 0 || j < 0) throw Error(d); return app.slice(i, j + f.length); };
const C = new Function(L('contenu/programme.js') + ';return CHAPITRES.filter(c=>"hs".includes(c.mat)).map(c=>[c.id,c.nom])')();
const html = `<!DOCTYPE html>
<html lang="fr" data-t="clair">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atelier des modèles à manipuler</title>
<!-- KaTeX sert seulement à afficher les formules. Sans connexion, le texte LaTeX brut s'affiche. -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<style>
/* ===== STYLE DE L'APPLI : NE PAS MODIFIER ===== */
${L('style.css')}
/* ===== FIN DU STYLE DE L'APPLI ===== */
.barre{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px;background:var(--marine)}.barre select,.barre button{min-height:44px;padding:0 12px;border-radius:6px;border:1px solid #fff;background:#fff;color:#10242E}#rapport{color:#fff;flex-basis:100%;white-space:pre-line}#rapport:empty{display:none}
</style>
<style id="style-modeles">
/* ===== STYLE AJOUTÉ POUR LES MODÈLES : À COMPLÉTER SI BESOIN, sélecteurs commençant par #mdes ===== */
/* ===== FIN DU STYLE AJOUTÉ ===== */
</style>
</head>
<body>
<div class="barre"><select id="choix" aria-label="Modèle"></select><button type="button" id="theme">Clair ou sombre</button><button type="button" id="verif">Vérifier les 22 modèles</button><div id="rapport" role="status"></div></div>
<div id="app"></div>
<script>
/* ===== 1. SOCLE DE L'APPLI : NE PAS MODIFIER ===== */
const R = String.raw, $ = i => document.getElementById(i);
${prend('const esc = s =>', '\n')}if (!window.katex) window.katex = { renderToString: s => esc(s) };
${prend('const T = s =>', "'$1$2');\n")}${prend('const nb = (x', '\n')}${prend('const pl = (n', '\n')}${prend('const lien = (r', '\n')}${prend('const bt = (a', '\n')}${prend('const puce = (a', '\n')}
const obj = x => x && typeof x === 'object' ? x : {}, S = { mod: {} }, U = {}, sauver = () => {}, effort = () => {}, sonne = () => {};
const PROGRAMMES = { h: { nom: 'Physique (SI)' }, s: { nom: 'SI' } }, PRETS = ${JSON.stringify(C)}.map(([id, nom]) => ({ id, nom, mat: id[0], slug: id, src: [] }));
const tete = (t, d) => '<header class="tete"><div><div><h1 tabindex="-1">' + t + '</h1><p>' + d + '</p></div></div></header>', sources = (l, s) => '<p class="petit gris">' + s + '</p>';
/* ===== FIN DU SOCLE ===== */

/* ===== 2. OUTILS DE DESSIN : ajouts permis à la fin, ne pas changer les fonctions existantes ===== */
${phy.slice(0, i1).trim()}
/* ===== FIN DES OUTILS DE DESSIN ===== */

/* ===== 3. MODÈLES DE PHYSIQUE : retravailler les fonctions dess ===== */
${phy.slice(i1).trim()}
/* ===== FIN DES MODÈLES DE PHYSIQUE ===== */

/* ===== 4. MODÈLES DE SI : retravailler les fonctions dess ===== */
${si.slice(0, i2).trim()}
/* ===== FIN DES MODÈLES DE SI ===== */

/* ===== 5. MOTEUR : NE PAS MODIFIER ===== */
${si.slice(i2).trim()}
/* ===== FIN DU MOTEUR ===== */

/* ===== 6. ATELIER : choix du modèle et vérification automatique ===== */
const montre = () => { MO.id = ''; $('app').innerHTML = VM.modele(PRETS.find(K => K.id === $('choix').value)); };
$('choix').innerHTML = PRETS.map(K => '<option value="' + K.id + '">' + K.id + ' : ' + esc(MOD[K.id].t) + '</option>').join(''); if (MOD[location.hash.slice(1)]) $('choix').value = location.hash.slice(1); $('choix').onchange = montre; montre();
document.addEventListener('click', e => { const a = e.target.closest('a.lien'); if (a) e.preventDefault(); const b = e.target.closest('[data-a]'); if (b && AM[b.dataset.a] && AM[b.dataset.a](b.dataset.v) !== true) $('app').innerHTML = VM.modele(PRETS.find(K => K.id === MO.id)); });
$('theme').onclick = () => { const d = document.documentElement.dataset; d.t = d.t === 'sombre' ? 'clair' : 'sombre'; };
function verifie() {
  const F = [], r = hasard(3), COUL = ['carte', 'fin', 'marine', 'plein', 'vide', 'fond', 'encre', 'bleu', 'clair', 'pale', 'trait', 'gris', 'orange', 'opale', 'vert', 'vpale', 'titre'];
  for (const [id, m] of Object.entries(MOD)) {
    const f = new Set(), D = q => m.dur ? m.dur(q) : 0; let max = 0, ms = 0;
    const voir = (q, t) => {
      const c = m.calc(q, t), av = JSON.stringify([q, c]), h = performance.now(), z = m.dess(q, t, c); ms = Math.max(ms, performance.now() - h); max = Math.max(max, z.length);
      if (JSON.stringify([q, c]) !== av) f.add('dess modifie p ou c'); if (z !== m.dess(q, t, c)) f.add('dessin différent pour les mêmes réglages (hasard ou horloge)');
      if (/NaN|undefined|Infinity|\\bnull\\b/.test(z)) f.add('valeur absurde dans le dessin : ' + JSON.stringify(q)); if (/<(script|image|foreignObject|animate|animateTransform|animateMotion|set|style)\\b|\\son\\w+=|https?:/i.test(z)) f.add('élément interdit');
      (z.match(/var\\(--[\\w-]+/g) || []).forEach(v => { if (!COUL.includes(v.slice(6))) f.add('couleur inconnue ' + v.slice(4)); }); (z.match(/\\sid="([^"]+)"/g) || []).forEach(v => { if (!v.includes('"' + id + '-')) f.add('identifiant sans préfixe ' + id + '- :' + v); });
      const x = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + z.replace(/&nbsp;/g, ' ') + '</svg>', 'image/svg+xml'); if (x.querySelector('parsererror')) f.add('SVG mal fermé'); return c;
    };
    const q0 = mdep(m); m.defis.forEach(([, ok, sol], i) => { const q = { ...q0, ...sol }, t = Math.min(sol.t ?? m.t0 ?? 0, D(q)); if (!ok(q, t, voir(q, t))) f.add('la solution du défi ' + (i + 1) + ' ne marche plus'); });
    for (let k = 0; k < 40; k++) { const q = mdep(m); (m.par || []).forEach(x => { const u = r(); q[x[0]] = u < .25 ? x[2] : u < .5 ? x[3] : mval(x, x[2] + r() * (x[3] - x[2])); }); (m.ch || []).forEach(x => { q[x[0]] = x[2][Math.floor(r() * x[2].length)][0]; }); voir(q, [0, 1, r()][k % 3] * D(q)); }
    if (max > 40000) f.add('dessin trop lourd : ' + max + ' caractères'); f.forEach(x => F.push(id + ' : ' + x));
  }
  return F;
}
$('verif').onclick = () => { const f = verifie(); $('rapport').textContent = f.length ? f.length + ' point(s) à corriger\\n' + f.join('\\n') : 'Tout est bon : 22 modèles vérifiés.'; };
</script>
</body>
</html>
`;
fs.writeFileSync(process.argv[2], html); console.log(process.argv[2], Math.round(html.length / 1024) + ' Ko');
