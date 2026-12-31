// Analyse des démonstrations : copies justes de styles variés (aucune fausse alerte), copies fausses (faute repérée), écran et question pour une IA
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
// [démonstration, copie, nombre d’égalités fausses attendu]
const T = [
['conjproduit',`Soit z = a+ib et z' = a'+ib' avec a, b, a' et b' réels.
zz' = (a+ib)(a'+ib') = aa' + iab' + ia'b + i²bb' = (aa'-bb') + i(ab'+a'b)
donc barre(zz') = (aa'-bb') - i(ab'+a'b).
D'autre part, z\u0304 × z\u0304' = (a-ib)(a'-ib') = aa' - bb' - i(ab'+a'b)
Donc barre(zz') = z\u0304z\u0304'.`,0],
['conjproduit',`On pose z=x+iy et z'=x'+iy'
On a zz' = xx' + yy' + i(xy'+x'y)
Donc c'est vrai`,1],
['conjproduit',`Soit z = r e^(iθ) et z' = r' e^(iθ').
zz' = rr' e^(i(θ+θ')) donc barre(zz') = rr' e^(-i(θ+θ')) = r e^(-iθ) × r' e^(-iθ') = z\u0304 z\u0304'`,0],
['conjinverse',`Soit z = a+ib non nul. (1)/(z) = (a-ib)/(a²+b²)
barre((1)/(z)) = (a+ib)/(a²+b²) = (1)/(a-ib) = (1)/(z\u0304)
1/z z\u0304 = 1`,1],
['conjpuissance',`Initialisation : pour n = 0, barre(z⁰) = 1 et (z\u0304)⁰ = 1. P(0) vraie
Hérédité : on suppose que barre(zⁿ) = (z\u0304)ⁿ
barre(zⁿ⁺¹) = barre(zⁿ × z) = barre(zⁿ) × z\u0304 = (z\u0304)ⁿ z\u0304 = (z\u0304)ⁿ⁺¹
barre(z^(n+1)) = (z\u0304)^(n+2)`,1],
['binome',`P(n) : « (a+b)ⁿ = Σ(k=0 ; n) binom(n ; k) aⁿ⁻ᵏ bᵏ »
(a+b)ⁿ⁺¹ = (a+b)(a+b)ⁿ = a(a+b)ⁿ + b(a+b)ⁿ
binom(n ; k) + binom(n ; k-1) = binom(n+1 ; k)
(a+b)ⁿ⁺¹ = Σ(k=0 ; n+1) binom(n+1 ; k) aⁿ⁺¹⁻ᵏ bᵏ`,0],
['modulecarre',`|z| = √(a²+b²) avec z = a + ib
zz\u0304 = (a+ib)(a-ib) = a² - i²b² = a²+b² = |z|²
zz\u0304 = a² - b²`,1],
['moduleproduit',`|zz'|² = zz' barre(zz') = zz' z\u0304 z\u0304' = zz\u0304 z'z\u0304' = |z|²|z'|² = (|z||z'|)²
|z+z'| = |z| + |z'|`,1],
['modulepuissance',`|zⁿ⁺¹| = |zⁿ × z| = |zⁿ| × |z| = |z|ⁿ|z| = |z|ⁿ⁺¹`,0],
['stabilite',`|zz'| = |z||z'| = 1 × 1 = 1 donc zz' ∈ 𝕌
zz\u0304 = |z|² = 1 donc 1/z = z\u0304`,0],
['addition',`vec(OA) · vec(OB) = cos a cos b + sin a sin b
OA = OB = 1
cos(a-b) = cos(a)cos(b) + sin(a)sin(b)
cos(a-b) = cosa cosb - sina sinb`,1],
['expproduit',`e^(iθ) = cosθ + i sinθ
e^(iθ) × e^(iθ') = (cosθ + isinθ)(cosθ' + isinθ') = cosθcosθ' - sinθsinθ' + i(sinθcosθ' + cosθsinθ') = cos(θ+θ') + i sin(θ+θ') = e^(i(θ+θ'))`,0],
['zna',`(z-a)(zⁿ⁻¹ + azⁿ⁻² + … + aⁿ⁻¹) = zⁿ - aⁿ
zⁿ - aⁿ = (z-a) Σ(k=0 ; n-1) aᵏ zⁿ⁻¹⁻ᵏ
zⁿ⁺¹ - aⁿ⁺¹ = z(zⁿ - aⁿ) + aⁿ(z-a)`,0],
['un',`zⁿ = 1 donc |z|ⁿ = 1 donc |z| = 1. z = e^(iθ)
zⁿ = 1 ⇔ e^(inθ) = 1 ⇔ nθ = 2kπ
θ = 2kπ/n
z = e^((2ikπ)/(n))`,0],
['sommeun',`On pose S = 1 + ω + … + ωⁿ⁻¹. ωS = S car ωⁿ = 1
S(1-ω) = 1 - ωⁿ = 0 donc S = 0`,0],
['combinaison',`a divise b donc il existe k tel que b = ka. De même c = k'a.
ub + vc = uka + vk'a = a(uk + vk')`,0],
['combinaison',`b = ka et c = ka
ub+vc = a(uk+vk)`,2],
['congproduit',`a - b = kn et c - d = k'n
ac = (b+kn)(d+k'n) = bd + bk'n + dkn + kk'n² = bd + n(bk' + dk + kk'n)
ac ≡ bd [n]
ac - bd = c(a-b) + b(c-d)
a + c ≡ bd [n]`,1],
['gauss',`D'après Bézout il existe u et v tels que au + bv = 1
acu + bcv = c. Or bc = ka donc c = acu + kav = a(cu+kv)`,0],
['euclide',`a = bq + r donc r = a - bq
PGCD(a ; b) = PGCD(b ; r)`,0],
['fermat',`(p-1)! aᵖ⁻¹ ≡ (p-1)! [p]
a^(p-1) ≡ 1 [p]`,0],
['inversible',`[a ; b | c ; d][d ; -b | -c ; a] = [ad-bc ; 0 | 0 ; ad-bc] = (ad-bc)I₂
A⁻¹ = (1)/(ad-bc) [d ; -b | -c ; a]
Si ad - bc = 0 alors A = 0, impossible`,0],
['puissancemat',`Aⁿ⁺¹ = Aⁿ A = P Dⁿ P⁻¹ P D P⁻¹ = P Dⁿ D P⁻¹ = PDⁿ⁺¹P⁻¹
Aⁿ = Dⁿ`,1],
['suitemat',`Vₙ₊₁ = Uₙ₊₁ - X = AUₙ + C - (AX + C) = AUₙ - AX = A(Uₙ - X) = AVₙ`,0],
['markov',`πₙ₊₁ = πₙP = π₀PⁿP = π₀Pⁿ⁺¹
πₙ₊₁ = Pπₙ`,0],
['angle',`arg((c-a)/(b-a)) = arg(c-a) - arg(b-a) [2π]`,0],
['conjinverse',`z × (1)/(z) = 1 donc barre(z × (1)/(z)) = 1
z\u0304 × barre((1)/(z)) = 1. Comme z\u0304 ≠ 0, barre((1)/(z)) = 1/z\u0304`,0],
['modulecarre',`Soit z un complexe. On a z = |z|e^(iθ) et z\u0304 = |z|e^(-iθ).
zz\u0304 = |z|e^(iθ)|z|e^(-iθ) = |z|²e^0 = |z|²`,0],
];
const JUSTES = [
['conjproduit',"Soient z = x + iy et z' = x' + iy' deux complexes, avec x, y, x' et y' réels.\nOn a zz' = xx' + ixy' + iyx' - yy' = (xx' - yy') + i(xy' + yx').\nD'où barre(zz') = (xx' - yy') - i(xy' + yx').\nOr z̄ z̄' = (x - iy)(x' - iy') = xx' - ixy' - iyx' - yy', c'est la même chose. CQFD"],
['conjproduit',"z = a+bi, z' = c+di\nzz' = ac + adi + bci + bdi² = (ac-bd) + (ad+bc)i\nz̄ × z̄' = (a-bi)(c-di) = ac - adi - bci + bdi² = (ac-bd)-(ad+bc)i"],
['conjinverse',"Je pose w = 1/z. Alors zw = 1 et barre(zw) = barre(1) = 1.\nz̄ w̄ = 1 donc w̄ = 1/z̄ car z̄ ≠ 0"],
['conjinverse',"z≠0 donc |z|²≠0 et 1/z = z̄/|z|². Ainsi barre(1/z) = z/|z|² = z/(zz̄) = 1/z̄."],
['conjpuissance',"Soit z = re^(iθ). zⁿ = rⁿe^(inθ) donc barre(zⁿ) = rⁿe^(-inθ) = (re^(-iθ))ⁿ = (z̄)ⁿ"],
['conjpuissance',"Initialisation : n=0. z^0=1, son conjugué vaut 1 et z̄^0=1.\nHérédité : soit k un entier naturel tel que barre(z^k) = z̄^k. barre(z^(k+1)) = barre(z^k z) = barre(z^k) z̄ = z̄^k z̄ = z̄^(k+1)."],
['modulecarre',"z = a + ib, avec a,b réels. |z| = √(a²+b²) donc |z|² = a²+b².\nzz̄ = (a+ib)(a−ib) = a²+b²."],
['moduleproduit',"z=a+ib, z'=c+id. |zz'|² = (ac-bd)² + (ad+bc)² = a²c² - 2abcd + b²d² + a²d² + 2abcd + b²c² = (a²+b²)(c²+d²) = |z|²|z'|²"],
['moduleproduit',"zz' = |z|e^(iθ) × |z'|e^(iθ') = |z||z'| e^(i(θ+θ')). Donc |zz'| = |z||z'| car |e^(i(θ+θ'))| = 1"],
['modulepuissance',"|zⁿ|² = zⁿ barre(zⁿ) = zⁿ(z̄)ⁿ = (zz̄)ⁿ = (|z|²)ⁿ = (|z|ⁿ)²"],
['stabilite',"z = e^(iθ) et z' = e^(iθ'). zz' = e^(i(θ+θ')) donc |zz'| = 1.\n1/z = e^(-iθ) = z̄"],
['addition',"AB² = (cos b - cos a)² + (sin b - sin a)² = 2 - 2(cos a cos b + sin a sin b)\nPar Al-Kashi, AB² = 1 + 1 - 2cos(a-b) = 2 - 2cos(a-b)\nDonc cos(a-b) = cos a cos b + sin a sin b"],
['addition',"On a cos²a + sin²a = 1 et cos²b + sin²b = 1."],
['zna',"Si z = a : 0 = 0. Sinon, q = z/a. Récurrence : P(1) : z - a = z - a.\nzⁿ⁺¹ - aⁿ⁺¹ = zⁿ⁺¹ - azⁿ + azⁿ - aⁿ⁺¹ = zⁿ(z-a) + a(zⁿ-aⁿ)"],
['binome',"Pour n = 1, (a+b)¹ = a+b.\n(a+b)ⁿ⁺¹ = (a+b) Σ(k=0 ; n) binom(n ; k) aⁿ⁻ᵏbᵏ = Σ(k=0 ; n) binom(n ; k) aⁿ⁺¹⁻ᵏbᵏ + Σ(k=0 ; n) binom(n ; k) aⁿ⁻ᵏbᵏ⁺¹\nbinom(n ; 0) = binom(n ; n) = 1"],
['un',"z = re^(iθ) avec r > 0. zⁿ = rⁿe^(inθ) = 1. Donc rⁿ = 1 et r = 1. nθ = 2kπ donc θ = 2kπ/n"],
['un',"Soit ωₖ = e^((2ikπ)/(n)). ωₖⁿ = e^(2ikπ) = 1"],
['sommeun',"S = Σ(k=0 ; n-1) ωᵏ = (1-ωⁿ)/(1-ω) = 0"],
['combinaison',"b = aq et c = aq' donc ub + vc = a(uq + vq')"],
['congproduit',"a = b + nk et c = d + nk'. ac = bd + n(bk' + dk + nkk'), donc ac ≡ bd [n]"],
['congproduit',"ac ≡ bc [n] et bc ≡ bd [n] donc ac ≡ bd [n]"],
['gauss',"bc = ka. au + bv = 1 donc c = c(au+bv) = acu + bcv = acu + kav = a(cu + kv)"],
['euclide',"Si d divise a et b, a = dk et b = dk', donc r = a - bq = d(k - qk')"],
['inversemod',"au ≡ 1 [n] ⇔ au - 1 = nk ⇔ au + n(-k) = 1"],
['bezout',"m = au + bv. a = mq + r donc r = a - mq = a - (au+bv)q = a(1-uq) + b(-vq)"],
['fermat',"a × 2a × 3a × … × (p-1)a = (p-1)! aᵖ⁻¹\ndonc (p-1)! aᵖ⁻¹ ≡ (p-1)! [p]"],
['inversible',"Soit B = [d ; -b | -c ; a]. AB = (ad-bc)I₂ = BA.\nSi ad-bc ≠ 0, A⁻¹ = 1/(ad-bc) B"],
['puissancemat',"A² = PDP⁻¹PDP⁻¹ = PD²P⁻¹\nA⁰ = I et PD⁰P⁻¹ = PP⁻¹ = I"],
['suitemat',"AVₙ = A(Uₙ - X) = AUₙ - AX = Uₙ₊₁ - C - (X - C) = Uₙ₊₁ - X = Vₙ₊₁"],
['angle',"arg((c-a)/(b-a)) = arg(c-a) - arg(b-a) = (vec(u) ; vec(AC)) - (vec(u) ; vec(AB)) [2π]"],
['expproduit',"e^(iθ)e^(iθ') = cos θ cos θ' - sin θ sin θ' + i(sin θ cos θ' + cos θ sin θ')"]];
(async () => {
  const R = new Function(fs.readFileSync(path.join(__dirname, 'src/verif.js'), 'utf8') + ';return { verifie }')(); let n = 0, nt = 0;
  for (const [id, t, k] of [...T, ...JUSTES.map(x => [...x, 0])]) { const r = R.verifie(id, t), f = r.filter(o => o.e === 'ko'); n += r.length; nt += r.filter(o => o.e === 'nt').length; ok(f.length === k, id + ' ' + f.length + ' au lieu de ' + k + ' : ' + f.map(o => o.src).join(' / ')); }
  // une faute de signe glissée dans des copies justes doit être vue
  const F = [['conjproduit', 'z = a+ib et z\' = c+id. zz\' = (ac+bd) + i(ad+bc)'], ['modulepuissance', '|zⁿ⁺¹| = |zⁿ| + |z|'], ['addition', 'cos(a-b) = cos(a) - cos(b)'], ['zna', 'zⁿ - aⁿ = (z-a)ⁿ'], ['euclide', 'r = bq - a'], ['gauss', 'acu + bcv = 1'], ['fermat', 'aᵖ ≡ 1 [p]'], ['puissancemat', 'Aⁿ = PⁿDⁿ'], ['markov', 'πₙ = π₀P'], ['suitemat', 'Vₙ₊₁ = AVₙ + C'], ['conjinverse', '1/z = z̄'], ['expproduit', 'e^(iθ)e^(iθ\') = e^(iθθ\')']];
  for (const [id, t] of F) ok(R.verifie(id, t).some(o => o.e === 'ko'), 'faute non vue ' + id);
  for (const t of ['', '=', '((((=', 'a = = b', '|z| = |', '[a ; b = 3', 'Σ(k= = 2', '^^=^', '√=√', 'z/0 = 1', '\u0304=1', 'P(n) = 2'.repeat(300)]) try { R.verifie('zna', t); R.verifie('inversible', t); } catch (e) { ok(0, 'plantage ' + t.slice(0, 20) + ' ' + e.message); }
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), cx = await b.newContext({ viewport: { width: 360, height: 800 } }), p = await cx.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  const F2 = path.join(out, 'essai-v.html'); fs.writeFileSync(F2, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  await p.goto('file://' + F2); await p.waitForTimeout(300); const go = r => p.evaluate(r => { location.hash = r; }, r).then(() => p.waitForTimeout(50)), txt = () => p.innerText('#app');
  await go('demo-moduleproduit'); await p.click('[data-a=dcor]'); ok(/Recopie-la dans l’appli/.test(await txt()), 'copie vide'); ok(await p.locator('main summary', { hasText: 'Autre méthode juste' }).count() === 1, 'autre méthode'); await p.click('[data-a=dret]');
  await p.fill('#demx', "Soit z = a+ib et z' = c+id.\n|zz'|² = (ac+bd)² + (ad+bc)²\n|z|² = a²+b²"); await p.click('[data-a=dcor]'); ok(/1 égalité est fausse/.test(await txt()) && /à gauche .* à droite/.test(await txt()), 'faute affichée ' + (await txt()).slice(900, 1400)); ok(await p.locator('[data-a=daut]').count() === 0, 'pas d’enregistrement avec une faute'); await p.screenshot({ path: out + '/v-faute.png', fullPage: true });
  await p.click('[data-a=dret]'); await p.fill('#demx', "Soit z = a+ib et z' = c+id.\n|zz'|² = (ac-bd)² + (ad+bc)² = (a²+b²)(c²+d²) = |z|²|z'|²\nLes modules sont positifs, donc |zz'| = |z||z'|"); await p.click('[data-a=dcor]'); ok(/Aucune égalité fausse/.test(await txt()), 'juste');
  await p.click('[data-a=dcop]'); await p.waitForTimeout(80); ok(/copié|bloquée/.test(await txt()), 'copie'); const q = await p.evaluate(() => questionIA(DEM.moduleproduit)); ok(/JUSTE, À COMPLÉTER ou FAUSSE/.test(q) && q.includes("c+id") && !/undefined|\$\{/.test(q), 'question'); ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360, 'largeur'); await p.screenshot({ path: out + '/v-juste.png', fullPage: true });
  await p.click('[data-a=daut]'); ok(/enregistrée comme juste/.test(await txt()), 'enregistrée'); const e = await p.evaluate(() => S.dem.moduleproduit); ok(e.et === 1 && e.n === 1 && e.m === 3, 'état ' + JSON.stringify(e));
  await go('demo-infinite'); await p.fill('#demx', 'Supposons qu’il y en ait un nombre fini.'); await p.click('[data-a=dcor]'); ok(/repose sur des phrases/.test(await txt()), 'phrases');
  const ms = await p.evaluate(t => { const a = performance.now(); verifie('conjproduit', t); return performance.now() - a; }, T[0][1].repeat(12)); ok(ms < 600, 'lenteur ' + ms);
  ok(!err.length, err.join(' | ')); await b.close(); console.log(ko ? ko + ' échec(s)' : 'Analyse des démonstrations : ' + n + ' égalités, ' + nt + ' non testables, tout passe'); process.exit(ko ? 1 : 0);
})();
