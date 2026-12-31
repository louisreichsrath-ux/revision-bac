// Range les enregistrements : node outils-voix/3-range.js <dossier des .mp3 et .json>. Écrit podcasts.json et docs/podcasts/
const fs = require('fs'), path = require('path'), ici = path.join(__dirname, '..'), de = process.argv[2], vers = path.join(ici, 'docs/podcasts'), P = {};
fs.mkdirSync(vers, { recursive: true });
for (const f of fs.readdirSync(de).filter(f => /^[a-z]\d+\.json$/.test(f))) { const k = f.slice(0, -5), x = JSON.parse(fs.readFileSync(path.join(de, f), 'utf8')), n = `${k}-${x.h}.mp3`; P[k] = { h: x.h, n: x.n, d: x.d }; const s = path.join(de, k + '.mp3'); if (!fs.existsSync(path.join(vers, n)) || fs.statSync(path.join(vers, n)).size !== fs.statSync(s).size) fs.copyFileSync(s, path.join(vers, n)); }
const l = new Set(Object.entries(P).map(([k, x]) => `${k}-${x.h}.mp3`)); for (const f of fs.readdirSync(vers)) if (!l.has(f)) fs.rmSync(path.join(vers, f));
fs.writeFileSync(path.join(ici, 'podcasts.json'), JSON.stringify(P)); console.log(Object.keys(P).length + ' podcasts rangés');
