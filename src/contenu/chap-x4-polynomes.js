// Maths expertes : équations polynomiales
CH.x4 = {
slug: 'polynomes', court: 'les équations polynomiales', sur: 'sur les équations polynomiales', titre: 'Équations polynomiales', debut: 'Commence les équations polynomiales', src: ['progc', 'npol'], ess: 3,
note: 'Les coefficients des polynômes sont réels, sauf si l’énoncé dit le contraire.',
act: { bq: 2 },
ACT: {
  solutions() {
    const b = act.bq, D = b * b - 16, u = 34, P = D >= 0 ? [[(-b - Math.sqrt(D)) / 2, 0], [(-b + Math.sqrt(D)) / 2, 0]] : [[-b / 2, Math.sqrt(-D) / 2], [-b / 2, -Math.sqrt(-D) / 2]];
    return `<h3>Où vont les solutions ?</h3>` + PLANZ(u, `<circle cx="165" cy="110" r="${2 * u}" fill="none" stroke="var(--clair)" stroke-dasharray="5 4"/>` + P.map(p => `<circle cx="${165 + u * p[0]}" cy="${110 - u * p[1]}" r="7" fill="var(--bleu)"/>`).join(''), 'Solutions de l’équation dans le plan complexe') + `<label>b = <b>${nb(b, 1)}</b><input type="range" data-i="bq" min="-5" max="5" step="0.5" value="${b}"></label><p>${T('$z^2+bz+4=0$')} a pour discriminant <b>${nb(D, 2)}</b>.</p><p>${D > 0 ? 'Deux solutions réelles, sur l’axe.' : D === 0 ? 'Une seule solution, réelle.' : 'Deux solutions conjuguées, symétriques par rapport à l’axe des réels.'}</p>`;
  }
},
COMP: {
  sec: ['Second degré dans ℂ', 1, 'Résous trois équations de discriminant négatif, puis vérifie avec la somme et le produit.'],
  som: ['Somme et produit des racines', 1, 'Contrôle chaque résolution avec z₁ + z₂ = −b/a et z₁z₂ = c/a.'],
  fac: ['Factoriser par z − a', 2, 'Développe toujours ta factorisation pour la vérifier.'],
  tro: ['Équation de degré 3', 3, 'Teste 1, −1, 2 et −2 avant de factoriser.'],
  sub: ['Changement d’inconnue', 3, 'Écris clairement « on pose Z = z² », puis reviens à z.'],
  nom: ['Nombre de racines', 4, 'Explique en trois phrases pourquoi un polynôme de degré n a au plus n racines.']
},
LECONS: [
{ t: 'Le second degré, enfin complet', min: 9, b: [
  ['th', 'Solutions dans ℂ', R`Soit $a$, $b$ et $c$ trois réels, avec $a\neq0$, et $\Delta=b^2-4ac$. L’équation $az^2+bz+c=0$ admet dans $\mathbb C$ :
• si $\Delta>0$, deux solutions réelles $\dfrac{-b\pm\sqrt\Delta}{2a}$ ;
• si $\Delta=0$, une solution réelle $\dfrac{-b}{2a}$ ;
• si $\Delta<0$, deux solutions conjuguées $\dfrac{-b\pm\mathrm i\sqrt{-\Delta}}{2a}$.`],
  ['act', 'solutions'],
  ['ex', R`Résoudre dans $\mathbb C$ l’équation $z^2-2z+5=0$.`, [
    R`$\Delta=(-2)^2-4\times1\times5=-16$. $\Delta<0$, donc l’équation a deux solutions complexes conjuguées.`,
    R`$z_1=\dfrac{2-\mathrm i\sqrt{16}}2=1-2\mathrm i$ et $z_2=\overline{z_1}=1+2\mathrm i$.`,
    R`**Conclusion.** $S=\{1-2\mathrm i\,;1+2\mathrm i\}$.`]],
  ['th', 'Somme et produit', R`Si $z_1$ et $z_2$ sont les solutions (égales si $\Delta=0$), alors $z_1+z_2=-\dfrac ba$ et $z_1z_2=\dfrac ca$.`],
  ['piege', R`On n’écrit **jamais** $\sqrt{-16}$. La racine carrée n’est définie que pour un réel positif : écris $\mathrm i\sqrt{16}$.`]],
  k: { q: R`Quelles sont les solutions de $z^2+9=0$ dans $\mathbb C$ ?`, o: [R`$3\mathrm i$ et $-3\mathrm i$`, R`$3$ et $-3$`, R`Aucune`], e: R`$z^2=-9=(3\mathrm i)^2$.` } },
{ t: 'Factoriser par z − a', min: 10, b: [
  ['th', 'Une identité à connaître', R`Pour tous complexes $z$ et $a$ et tout entier $n\geqslant1$ :
$z^n-a^n=(z-a)\left(z^{n-1}+az^{n-2}+\dots+a^{n-2}z+a^{n-1}\right)$.`],
  ['dem', 'Un développement qui se simplifie', [
    R`On développe le membre de droite. Le produit par $z$ donne $z^n+az^{n-1}+\dots+a^{n-1}z$.`,
    R`Le produit par $-a$ donne $-az^{n-1}-\dots-a^{n-1}z-a^n$.`,
    R`Tous les termes s’annulent deux à deux, sauf $z^n$ et $-a^n$. **Conclusion.** L’identité est démontrée.`]],
  ['th', 'Racine et factorisation', R`Soit $P$ un polynôme de degré $n\geqslant1$ et $a$ un complexe. Si $P(a)=0$, alors il existe un polynôme $Q$ de degré $n-1$ tel que, pour tout complexe $z$, $P(z)=(z-a)\,Q(z)$.`],
  ['dem', 'Pourquoi ?', [
    R`On écrit $P(z)=c_nz^n+\dots+c_1z+c_0$. Comme $P(a)=0$, $P(z)=P(z)-P(a)=c_n(z^n-a^n)+\dots+c_1(z-a)$.`,
    R`D’après l’identité précédente, chaque $z^k-a^k$ se factorise par $z-a$.`,
    R`**Conclusion.** On peut mettre $z-a$ en facteur dans toute la somme. Le terme de plus haut degré de $Q$ est $c_nz^{n-1}$, donc $Q$ est de degré $n-1$.`]],
  ['piege', R`Si $P(-2)=0$, on factorise par $z-(-2)=z+2$, pas par $z-2$.`]],
  k: { q: R`$P(z)=z^3-8$. Par quoi peut-on factoriser $P(z)$ ?`, o: [R`$z-2$`, R`$z+2$`, R`$z-8$`], e: R`$P(2)=0$ et $z^3-2^3=(z-2)(z^2+2z+4)$.` } },
{ t: 'Résoudre une équation de degré 3', min: 11, b: [
  ['meth', 'quand une racine est connue', R`**1.** Vérifie que $P(a)=0$.
**2.** Écris $P(z)=(z-a)(\alpha z^2+\beta z+\gamma)$, développe et identifie les coefficients.
**3.** Un produit est nul si et seulement si l’un de ses facteurs est nul.
**4.** Résous l’équation du second degré et donne toutes les solutions.`],
  ['ex', R`Soit $P(z)=z^3-3z^2+4z-2$. Résoudre $P(z)=0$ dans $\mathbb C$.`, [
    R`$P(1)=1-3+4-2=0$, donc $1$ est une racine de $P$. Il existe trois réels $\alpha$, $\beta$ et $\gamma$ tels que $P(z)=(z-1)(\alpha z^2+\beta z+\gamma)$.`,
    R`En développant, $P(z)=\alpha z^3+(\beta-\alpha)z^2+(\gamma-\beta)z-\gamma$. On identifie : $\alpha=1$, $\beta-\alpha=-3$, $\gamma-\beta=4$ et $-\gamma=-2$. Donc $\alpha=1$, $\beta=-2$ et $\gamma=2$.`,
    R`$P(z)=0$ équivaut à $z-1=0$ ou $z^2-2z+2=0$. Pour la seconde équation, $\Delta=-4<0$ : les solutions sont $1-\mathrm i$ et $1+\mathrm i$.`,
    R`**Conclusion.** $S=\{1\,;1-\mathrm i\,;1+\mathrm i\}$.`]],
  ['p', R`**Changer d’inconnue.** L’équation $z^4+5z^2+4=0$ est du second degré en $Z=z^2$ : $Z^2+5Z+4=0$ donne $Z=-1$ ou $Z=-4$. On revient à $z$ : $z^2=-1$ ou $z^2=-4$, donc $S=\{\mathrm i\,;-\mathrm i\,;2\mathrm i\,;-2\mathrm i\}$.`],
  ['piege', R`L’identification est autorisée car deux polynômes égaux pour tout $z$ ont les **mêmes coefficients**. Cite cette raison.`]],
  k: { q: R`$P(z)=(z-3)(z^2+1)$. Combien l’équation $P(z)=0$ a-t-elle de solutions dans $\mathbb C$ ?`, o: ['$3$', '$1$', '$2$'], e: R`$3$, $\mathrm i$ et $-\mathrm i$. Dans $\mathbb R$, il n’y en aurait qu’une.` } },
{ t: 'Combien de racines ?', min: 8, b: [
  ['th', 'Majoration du nombre de racines', R`Un polynôme non nul de degré $n$ admet **au plus** $n$ racines dans $\mathbb C$.`],
  ['dem', 'Par récurrence', [
    R`Pour tout entier naturel $n$, on note $\mathcal P(n)$ : « tout polynôme de degré $n$ a au plus $n$ racines ».`,
    R`**Initialisation.** Un polynôme de degré $0$ est une constante non nulle : il n’a aucune racine. $\mathcal P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $\mathcal P(n)$ soit vraie, et $P$ un polynôme de degré $n+1$. S’il n’a pas de racine, c’est fini. Sinon, soit $a$ une racine : $P(z)=(z-a)Q(z)$, avec $Q$ de degré $n$.`,
    R`Une racine de $P$ est donc $a$ ou une racine de $Q$. Or $Q$ a au plus $n$ racines, donc $P$ en a au plus $n+1$. $\mathcal P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, la propriété est vraie pour tout entier naturel $n$.`]],
  ['ex', R`Soit $P$ un polynôme de degré au plus $2$ qui s’annule en $0$, $1$ et $5$. Que dire de $P$ ?`, [
    R`Si $P$ n’était pas nul, il aurait au plus $2$ racines. Or il en a au moins $3$ : c’est impossible.`,
    R`**Conclusion.** $P$ est le polynôme nul.`]],
  ['p', R`**Pour les racines complexes d’un polynôme réel :** si $P(z_0)=0$, alors $P(\overline{z_0})=\overline{P(z_0)}=0$. Les racines non réelles vont par paires conjuguées.`],
  ['piege', R`« Au plus $n$ » ne veut pas dire « exactement $n$ ». $z^2-2z+1=(z-1)^2$ a une seule racine.`]],
  k: { q: R`Un polynôme réel de degré $3$ a pour racine $2+\mathrm i$. Laquelle a-t-il aussi ?`, o: [R`$2-\mathrm i$`, R`$-2-\mathrm i$`, R`$-2+\mathrm i$`], e: R`Ses coefficients sont réels, donc le conjugué d’une racine est une racine.` } }
],
QUESTIONS: [
['sec','cal',R`Quelles sont les solutions de $z^2-4z+5=0$ dans $\mathbb C$ ?`,[R`$2+\mathrm i$ et $2-\mathrm i$`,R`$4+2\mathrm i$ et $4-2\mathrm i$`,R`$-2+\mathrm i$ et $-2-\mathrm i$`,R`$1$ et $5$`],R`$\Delta=16-20=-4$, donc $z=\dfrac{4\pm2\mathrm i}2$.`],
['sec','not',R`$\Delta=-12$. Que faut-il écrire dans la formule ?`,[R`$\mathrm i\sqrt{12}$`,R`$\sqrt{-12}$`,R`$-\sqrt{12}$`,R`$12\mathrm i$`],R`La racine carrée ne s’applique qu’à un réel positif.`],
['sec','rai',R`L’équation $az^2+bz+c=0$ a ses coefficients réels, $a\neq0$ et $\Delta<0$. Que peut-on dire de ses solutions ?`,[R`Elles sont conjuguées.`,R`Elles sont opposées.`,R`Elles sont réelles.`,R`Il n’y en a pas dans $\mathbb C$.`],R`Seul le signe devant $\mathrm i\sqrt{-\Delta}$ change.`],
['som','cal',R`Quels nombres ont pour somme $2$ et pour produit $10$ ?`,[R`$1+3\mathrm i$ et $1-3\mathrm i$`,R`$5$ et $-3$`,R`$2+\mathrm i$ et $2-\mathrm i$`,R`Il n’y en a pas.`],R`Ce sont les solutions de $z^2-2z+10=0$, de discriminant $-36$.`],
['som','cal',R`$z_1$ et $z_2$ sont les solutions de $2z^2-6z+7=0$. Que vaut $z_1z_2$ ?`,[R`$\dfrac72$`,'$7$','$3$',R`$-\dfrac72$`],R`$z_1z_2=\dfrac ca$.`],
['som','rai',R`On trouve $3+\mathrm i$ et $3-\mathrm i$ pour $z^2-6z+8=0$. Comment repérer l’erreur sans tout refaire ?`,[R`Le produit vaut $10$, pas $8$.`,R`La somme vaut $3$, pas $6$.`,R`Les solutions doivent être réelles si $c=8$.`,R`Il n’y a pas d’erreur.`],R`$(3+\mathrm i)(3-\mathrm i)=9+1=10$.`],
['fac','rai',R`$P(5)=0$. Par quoi peut-on factoriser $P(z)$ ?`,[R`$z-5$`,R`$z+5$`,R`$5z$`,R`$z^5$`],R`Une racine $a$ donne le facteur $z-a$.`],
['fac','cal',R`Quelle est la factorisation de $z^3+1$ ?`,[R`$(z+1)(z^2-z+1)$`,R`$(z+1)(z^2+z+1)$`,R`$(z-1)(z^2+z+1)$`,R`$(z+1)^3$`],R`$-1$ est racine. En développant : $z^3-z^2+z+z^2-z+1=z^3+1$.`],
['fac','cal',R`$z^4-16=(z-2)\,Q(z)$. Quel est le polynôme $Q(z)$ ?`,[R`$z^3+2z^2+4z+8$`,R`$z^3-2z^2+4z-8$`,R`$z^3+8$`,R`$z^3+2z^2+2z+2$`],R`C’est l’identité avec $a=2$ et $n=4$.`],
['tro','cal',R`Lequel de ces nombres est racine de $z^3-z^2+z-1$ ?`,['$1$','$-1$','$2$','$0$'],R`$1-1+1-1=0$.`],
['tro','cal',R`$P(z)=z^3-2z^2+z-2=(z-2)(z^2+\beta z+1)$. Que vaut $\beta$ ?`,['$0$','$-2$','$2$','$1$'],R`Le coefficient de $z^2$ est $\beta-2$. Il vaut $-2$, donc $\beta=0$.`],
['tro','con',R`On a trouvé $P(z)=(z-4)(z^2+4)$. Quel est l’ensemble des solutions de $P(z)=0$ dans $\mathbb C$ ?`,[R`$\{4\,;2\mathrm i\,;-2\mathrm i\}$`,R`$\{4\}$`,R`$\{4\,;2\,;-2\}$`,R`$\{2\mathrm i\,;-2\mathrm i\}$`],R`N’oublie pas la racine connue dans la conclusion.`],
['sub','cal',R`Combien l’équation $z^4=16$ a-t-elle de solutions dans $\mathbb C$ ?`,['$4$','$2$','$1$','$16$'],R`$z^2=4$ ou $z^2=-4$ : $2$, $-2$, $2\mathrm i$ et $-2\mathrm i$.`],
['sub','rai',R`On pose $Z=z^2$ et on trouve $Z=-9$. Que reste-t-il à faire ?`,[R`Résoudre $z^2=-9$.`,R`Conclure $z=-9$.`,R`Rejeter cette valeur, car un carré est positif.`,R`Calculer $(-9)^2$.`],R`Dans $\mathbb C$, un carré peut être négatif : $z=\pm3\mathrm i$.`],
['sub','cal',R`Quelles sont les solutions de $z^4-3z^2-4=0$ dans $\mathbb C$ ?`,[R`$2$, $-2$, $\mathrm i$ et $-\mathrm i$`,R`$2$ et $-2$`,R`$4$ et $-1$`,R`$2\mathrm i$, $-2\mathrm i$, $1$ et $-1$`],R`$Z=4$ ou $Z=-1$, avec $Z=z^2$.`],
['nom','cou',R`Combien un polynôme de degré $5$ peut-il avoir de racines dans $\mathbb C$, au plus ?`,['$5$','$4$','$10$',R`Une infinité`],R`Le nombre de racines est majoré par le degré.`],
['nom','rai',R`$P$ et $Q$ sont deux polynômes de degré $2$ qui prennent la même valeur en $0$, $1$ et $2$. Que conclure ?`,[R`$P=Q$, car $P-Q$ a trois racines et un degré au plus égal à $2$.`,R`Rien.`,R`$P$ et $Q$ ont les mêmes racines, mais peuvent être différents.`,R`$P=-Q$`],R`Si $P-Q$ n’était pas nul, il aurait au plus deux racines.`],
['nom','rai',R`Un polynôme à coefficients réels de degré $4$ a pour racines $\mathrm i$ et $1+\mathrm i$. Quelles sont les autres ?`,[R`$-\mathrm i$ et $1-\mathrm i$`,R`$-\mathrm i$ et $-1-\mathrm i$`,R`$1$ et $-1$`,R`On ne peut pas savoir.`],R`Les conjugués sont aussi racines, et il y en a au plus quatre.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Quatre équations', min: 35, intro: R`Les équations sont à résoudre dans $\mathbb C$.`, q: [
  { s: 'sec', q: R`**1.** Résoudre $z^2-6z+13=0$.`, h: R`Calcule $\Delta$.`, c: [
    R`$\Delta=(-6)^2-4\times13=36-52=-16<0$. L’équation a deux solutions complexes conjuguées.`,
    R`$z=\dfrac{6\pm\mathrm i\sqrt{16}}2=3\pm2\mathrm i$. **Conclusion.** $S=\{3-2\mathrm i\,;3+2\mathrm i\}$.`], g: [[2, 'Le discriminant et son signe sont écrits.', 'cal'], [2, 'Les deux solutions sont justes.', 'con']] },
  { s: 'tro', q: R`**2.** Soit $P(z)=z^3-4z^2+6z-4$. Calculer $P(2)$, factoriser $P(z)$, puis résoudre $P(z)=0$.`, h: R`$P(z)=(z-2)(\alpha z^2+\beta z+\gamma)$.`, c: [
    R`$P(2)=8-16+12-4=0$. Comme $2$ est une racine, il existe trois réels $\alpha$, $\beta$ et $\gamma$ tels que, pour tout complexe $z$, $P(z)=(z-2)(\alpha z^2+\beta z+\gamma)$.`,
    R`On développe : $P(z)=\alpha z^3+(\beta-2\alpha)z^2+(\gamma-2\beta)z-2\gamma$. Deux polynômes égaux ont les mêmes coefficients, donc $\alpha=1$, $\beta-2=-4$, $\gamma-2\beta=6$ et $-2\gamma=-4$. Ainsi, $\alpha=1$, $\beta=-2$ et $\gamma=2$.`,
    R`$P(z)=0$ équivaut à $z=2$ ou $z^2-2z+2=0$. Pour cette équation, $\Delta=4-8=-4<0$, donc $z=\dfrac{2\pm2\mathrm i}2=1\pm\mathrm i$.`,
    R`**Conclusion.** $P(z)=(z-2)(z^2-2z+2)$ et $S=\{2\,;1-\mathrm i\,;1+\mathrm i\}$.`], g: [[1, 'P(2) = 0 est vérifié.', 'cal'], [3, 'La factorisation est justifiée par identification.', 'rai'], [2, 'L’équation du second degré est résolue.', 'cal'], [2, 'Les trois solutions sont dans la conclusion.', 'con']] },
  { s: 'som', q: R`**3.** Déterminer deux nombres complexes de somme $4$ et de produit $13$.`, h: R`Ils sont solutions de $z^2-4z+13=0$.`, c: [
    R`Si $z_1+z_2=4$ et $z_1z_2=13$, alors, pour tout complexe $z$, $(z-z_1)(z-z_2)=z^2-4z+13$. $z_1$ et $z_2$ sont donc les solutions de $z^2-4z+13=0$.`,
    R`$\Delta=16-52=-36<0$, donc $z=\dfrac{4\pm6\mathrm i}2=2\pm3\mathrm i$. Vérification : $(2+3\mathrm i)+(2-3\mathrm i)=4$ et $(2+3\mathrm i)(2-3\mathrm i)=4+9=13$.`,
    R`**Conclusion.** Les deux nombres sont $2+3\mathrm i$ et $2-3\mathrm i$.`], g: [[2, 'J’ai écrit l’équation à partir de la somme et du produit.', 'rai'], [2, 'Les nombres sont justes et vérifiés.', 'cal']] },
  { s: 'sub', q: R`**4.** Résoudre $z^4+3z^2-4=0$.`, h: R`Pose $Z=z^2$.`, c: [
    R`On pose $Z=z^2$. L’équation devient $Z^2+3Z-4=0$, de discriminant $9+16=25$. Donc $Z=1$ ou $Z=-4$.`,
    R`$z^2=1$ donne $z=1$ ou $z=-1$. $z^2=-4$ donne $z=2\mathrm i$ ou $z=-2\mathrm i$. **Conclusion.** $S=\{-1\,;1\,;-2\mathrm i\,;2\mathrm i\}$.`], g: [[2, 'Le changement d’inconnue est annoncé et résolu.', 'rai'], [2, 'Je suis revenu à z et j’ai les quatre solutions.', 'con']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Un polynôme et un carré', min: 50, bac: 1, intro: R`Pour tout nombre complexe $z$, on pose $P(z)=z^3-8z^2+24z-32$. Le plan est muni d’un repère orthonormé direct d’origine $O$.`, q: [
  { s: 'tro', q: R`**1.** Vérifier que $4$ est une racine de $P$.`, h: R`Calcule $P(4)$.`, c: [R`$P(4)=64-8\times16+24\times4-32=64-128+96-32=0$.`, R`**Conclusion.** $4$ est une racine de $P$.`], g: [[1.5, 'Le calcul est détaillé et conclu.', 'cal']] },
  { s: 'fac', q: R`**2.** Déterminer trois réels $\alpha$, $\beta$ et $\gamma$ tels que, pour tout complexe $z$, $P(z)=(z-4)(\alpha z^2+\beta z+\gamma)$.`, h: R`Développe, puis identifie.`, c: [
    R`Pour tout complexe $z$, $(z-4)(\alpha z^2+\beta z+\gamma)=\alpha z^3+(\beta-4\alpha)z^2+(\gamma-4\beta)z-4\gamma$.`,
    R`Deux polynômes égaux pour tout $z$ ont les mêmes coefficients. Donc $\alpha=1$, $\beta-4\alpha=-8$, $\gamma-4\beta=24$ et $-4\gamma=-32$, d’où $\alpha=1$, $\beta=-4$ et $\gamma=8$.`,
    R`On vérifie : $\gamma-4\beta=8+16=24$. **Conclusion.** $P(z)=(z-4)(z^2-4z+8)$.`], g: [[1.5, 'Le développement est juste.', 'cal'], [1, 'L’identification est justifiée.', 'hyp'], [1, 'Les trois réels sont justes.', 'con']] },
  { s: 'tro', q: R`**3.** Résoudre $P(z)=0$ dans $\mathbb C$.`, h: R`Produit nul.`, c: [
    R`$P(z)=0$ équivaut à $z-4=0$ ou $z^2-4z+8=0$.`,
    R`Pour la seconde équation, $\Delta=16-32=-16<0$, donc $z=\dfrac{4\pm4\mathrm i}2=2\pm2\mathrm i$.`,
    R`**Conclusion.** $S=\{4\,;2+2\mathrm i\,;2-2\mathrm i\}$.`], g: [[1, 'Le produit nul est écrit.', 'rai'], [2, 'Le discriminant et les solutions sont justes.', 'cal'], [1, 'Les trois solutions sont dans la conclusion.', 'con']] },
  { s: 'sec', q: R`**4.** On pose $b=2+2\mathrm i$ et $c=2-2\mathrm i$. Écrire $b$ et $c$ sous forme exponentielle.`, h: R`$c=\overline b$.`, c: [
    R`$|b|=\sqrt{4+4}=2\sqrt2$. Soit $\theta$ un argument de $b$ : $\cos\theta=\dfrac2{2\sqrt2}=\dfrac{\sqrt2}2$ et $\sin\theta=\dfrac{\sqrt2}2$, donc $\theta=\dfrac\pi4\ [2\pi]$.`,
    R`$c=\overline b$ a le même module et l’argument opposé. **Conclusion.** $b=2\sqrt2\,\mathrm e^{\mathrm i\pi/4}$ et $c=2\sqrt2\,\mathrm e^{-\mathrm i\pi/4}$.`], g: [[1, 'Le module est juste.', 'cal'], [1, 'L’argument de b est justifié.', 'rai'], [1, 'c est obtenu par conjugaison.', 'con']] },
  { s: 'som', q: R`**5.** $A$, $B$ et $C$ sont les points d’affixes $a=4$, $b$ et $c$. Démontrer que $OBAC$ est un carré.`, h: R`Parallélogramme, puis diagonales, puis côtés.`, c: [
    R`$\overrightarrow{OB}$ a pour affixe $b=2+2\mathrm i$ et $\overrightarrow{CA}$ a pour affixe $a-c=4-(2-2\mathrm i)=2+2\mathrm i$. Donc $\overrightarrow{OB}=\overrightarrow{CA}$ : $OBAC$ est un parallélogramme.`,
    R`$OA=|4|=4$ et $BC=|c-b|=|-4\mathrm i|=4$. Ses diagonales ont la même longueur : c’est un rectangle.`,
    R`$OB=OC=2\sqrt2$ : ce rectangle a deux côtés consécutifs de même longueur. **Conclusion.** $OBAC$ est un carré.`], g: [[2, 'Le parallélogramme est démontré avec des affixes.', 'rai'], [1.5, 'Les diagonales sont égales.', 'cal'], [1.5, 'Les côtés consécutifs sont égaux et le carré est conclu.', 'con']] },
  { s: 'nom', q: R`**6.** Déterminer les entiers naturels $n$ pour lesquels $b^n$ est un réel.`, h: R`$b^n$ a pour argument $\dfrac{n\pi}4$.`, c: [
    R`Soit $n$ un entier naturel. $b^n=\left(2\sqrt2\right)^n\mathrm e^{\mathrm in\pi/4}$.`,
    R`$b^n$ est non nul, donc il est réel si et seulement si son argument est un multiple de $\pi$ : il existe un entier $k$ tel que $\dfrac{n\pi}4=k\pi$, soit $n=4k$.`,
    R`**Conclusion.** $b^n$ est réel si et seulement si $n$ est un multiple de $4$.`], g: [[1, 'La puissance est écrite sous forme exponentielle.', 'cal'], [2, 'La condition sur l’argument est justifiée et conclue.', 'rai']] }] }
]
};
