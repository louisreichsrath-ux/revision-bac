// Maths expertes : complexes et trigonométrie
CH.x3 = {
slug: 'exponentielle', court: 'la forme exponentielle', sur: 'sur la forme exponentielle', titre: 'Complexes et trigonométrie', debut: 'Commence la forme exponentielle', src: ['progc', 'nc3'], ess: 3,
note: 'Revois les valeurs remarquables du cosinus et du sinus avant de commencer.',
act: { mr: 1.5, ma: 60 },
ACT: {
  mulz() {
    const u = 45, t = act.ma * Math.PI / 180, z = [1, 0.5], w = [act.mr * (z[0] * Math.cos(t) - z[1] * Math.sin(t)), act.mr * (z[0] * Math.sin(t) + z[1] * Math.cos(t))], P = p => [165 + u * p[0], 110 - u * p[1]], a = P(z), b = P(w);
    return `<h3>Multiplier, c’est tourner et agrandir</h3>` + PLANZ(u, `<path d="M165 110L${a[0]} ${a[1]}" stroke="var(--bleu)" stroke-width="3"/><circle cx="${a[0]}" cy="${a[1]}" r="6" fill="var(--bleu)"/><path d="M165 110L${b[0]} ${b[1]}" stroke="var(--orange)" stroke-width="3"/><circle cx="${b[0]}" cy="${b[1]}" r="6" fill="var(--orange)"/>`, 'Image d’un point par multiplication') + `<label>r = <b>${nb(act.mr, 2)}</b><input type="range" data-i="mr" min="0.5" max="2" step="0.25" value="${act.mr}"></label><label>θ = <b>${act.ma}°</b><input type="range" data-i="ma" min="-180" max="180" step="15" value="${act.ma}"></label><p>En bleu, z. En orange, z multiplié par ${T('$r\\,\\mathrm e^{\\mathrm i\\theta}$')} : la distance à O est multipliée par <b>${nb(act.mr, 2)}</b> et le point a tourné de <b>${act.ma}°</b>.</p>`;
  }
},
COMP: {
  add: ['Formules d’addition et de duplication', 1, 'Récite les quatre formules, puis retrouve la duplication en posant b = a.'],
  exp: ['Forme exponentielle', 2, 'Vérifie toujours que le nombre devant l’exponentielle est strictement positif.'],
  pas: ['Passer d’une forme à l’autre', 2, 'Transforme cinq nombres dans les deux sens, sans calculatrice.'],
  cal: ['Produits, quotients et puissances', 3, 'Choisis la forme exponentielle pour un produit ou une puissance, l’algébrique pour une somme.'],
  moi: ['Formule de Moivre', 4, 'Développe (cos θ + i sin θ)² et retrouve la duplication.'],
  eul: ['Formules d’Euler et linéarisation', 4, 'Linéarise cos²x, puis sin²x, et vérifie en x = 0.']
},
LECONS: [
{ t: 'Les formules d’addition', min: 9, b: [
  ['th', 'Addition', R`Pour tous réels $a$ et $b$ :
• $\cos(a-b)=\cos a\cos b+\sin a\sin b$
• $\cos(a+b)=\cos a\cos b-\sin a\sin b$
• $\sin(a-b)=\sin a\cos b-\cos a\sin b$
• $\sin(a+b)=\sin a\cos b+\cos a\sin b$`],
  ['dem', 'La première formule, avec le produit scalaire', [
    R`Dans un repère orthonormé direct $(O\,;\vec u\,;\vec v)$, soit $A(\cos a\,;\sin a)$ et $B(\cos b\,;\sin b)$ sur le cercle trigonométrique.`,
    R`Avec les coordonnées, $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos a\cos b+\sin a\sin b$.`,
    R`Avec les normes et l’angle, $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos(a-b)$, car l’angle $\left(\overrightarrow{OB}\,;\overrightarrow{OA}\right)$ a pour mesure $a-b$.`,
    R`**Conclusion.** $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Les autres s’en déduisent en remplaçant $b$ par $-b$, puis $a$ par $\dfrac\pi2-a$.`]],
  ['th', 'Duplication', R`Pour tout réel $a$ :
• $\cos(2a)=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a$
• $\sin(2a)=2\sin a\cos a$`],
  ['ex', R`Calculer la valeur exacte de $\cos\dfrac{5\pi}{12}$.`, [
    R`$\dfrac{5\pi}{12}=\dfrac\pi4+\dfrac\pi6$.`,
    R`$\cos\dfrac{5\pi}{12}=\cos\dfrac\pi4\cos\dfrac\pi6-\sin\dfrac\pi4\sin\dfrac\pi6=\dfrac{\sqrt2}2\times\dfrac{\sqrt3}2-\dfrac{\sqrt2}2\times\dfrac12$.`,
    R`**Conclusion.** $\cos\dfrac{5\pi}{12}=\dfrac{\sqrt6-\sqrt2}4$.`]],
  ['piege', R`$\cos(a+b)$ n’est pas $\cos a+\cos b$. Vérifie avec $a=b=0$ : $1$ d’un côté, $2$ de l’autre.`]],
  k: { q: R`$\cos a=\dfrac35$. Que vaut $\cos(2a)$ ?`, o: [R`$-\dfrac7{25}$`, R`$\dfrac65$`, R`$\dfrac9{25}$`], e: R`$2\cos^2a-1=\dfrac{18}{25}-1=-\dfrac7{25}$.` } },
{ t: 'La forme exponentielle', min: 9, b: [
  ['def', 'Exponentielle imaginaire', R`Pour tout réel $\theta$, on pose $\mathrm e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta$. C’est le nombre complexe de module $1$ et d’argument $\theta$.`],
  ['th', 'Relation fonctionnelle', R`Pour tous réels $\theta$ et $\theta'$ : $\mathrm e^{\mathrm i\theta}\times\mathrm e^{\mathrm i\theta'}=\mathrm e^{\mathrm i(\theta+\theta')}$.`],
  ['dem', 'Elle vient des formules d’addition', [
    R`Soit $\theta$ et $\theta'$ deux réels. On développe $(\cos\theta+\mathrm i\sin\theta)(\cos\theta'+\mathrm i\sin\theta')$.`,
    R`La partie réelle est $\cos\theta\cos\theta'-\sin\theta\sin\theta'=\cos(\theta+\theta')$.`,
    R`La partie imaginaire est $\sin\theta\cos\theta'+\cos\theta\sin\theta'=\sin(\theta+\theta')$.`,
    R`**Conclusion.** Le produit est égal à $\mathrm e^{\mathrm i(\theta+\theta')}$.`]],
  ['def', 'Forme exponentielle', R`Tout complexe non nul $z$ de module $r$ et d’argument $\theta$ s’écrit $z=r\,\mathrm e^{\mathrm i\theta}$, avec $r>0$.`],
  ['tab', 'Valeurs à connaître', [[R`$\mathrm e^{\mathrm i\times0}$`, '$1$'], [R`$\mathrm e^{\mathrm i\pi/2}$`, R`$\mathrm i$`], [R`$\mathrm e^{\mathrm i\pi}$`, '$-1$'], [R`$\mathrm e^{-\mathrm i\pi/2}$`, R`$-\mathrm i$`]]],
  ['piege', R`$-2\,\mathrm e^{\mathrm i\pi/3}$ n’est pas une forme exponentielle. Comme $-1=\mathrm e^{\mathrm i\pi}$, on écrit $2\,\mathrm e^{\mathrm i4\pi/3}$.`]],
  k: { q: R`Quel est le conjugué de $\mathrm e^{\mathrm i\theta}$ ?`, o: [R`$\mathrm e^{-\mathrm i\theta}$`, R`$-\mathrm e^{\mathrm i\theta}$`, R`$\mathrm e^{\mathrm i\theta}$`], e: R`$\cos\theta-\mathrm i\sin\theta=\cos(-\theta)+\mathrm i\sin(-\theta)$.` } },
{ t: 'Calculer avec la bonne forme', min: 10, b: [
  ['th', 'Règles de calcul', R`Soit $z=r\,\mathrm e^{\mathrm i\theta}$ et $z'=r'\,\mathrm e^{\mathrm i\theta'}$, avec $r>0$ et $r'>0$. Pour tout entier naturel $n$ :
• $zz'=rr'\,\mathrm e^{\mathrm i(\theta+\theta')}$ ;
• $\dfrac z{z'}=\dfrac r{r'}\,\mathrm e^{\mathrm i(\theta-\theta')}$ ;
• $z^n=r^n\,\mathrm e^{\mathrm in\theta}$.`],
  ['act', 'mulz'],
  ['p', R`**En arguments :** $\arg(zz')=\arg(z)+\arg(z')\ [2\pi]$, et $\arg\left(\dfrac z{z'}\right)=\arg(z)-\arg(z')\ [2\pi]$.`],
  ['ex', R`Calculer $(1+\mathrm i)^{10}$.`, [
    R`$|1+\mathrm i|=\sqrt2$ et un argument est $\dfrac\pi4$, donc $1+\mathrm i=\sqrt2\,\mathrm e^{\mathrm i\pi/4}$.`,
    R`$(1+\mathrm i)^{10}=\left(\sqrt2\right)^{10}\mathrm e^{\mathrm i10\pi/4}=32\,\mathrm e^{\mathrm i5\pi/2}$.`,
    R`$\dfrac{5\pi}2=\dfrac\pi2+2\pi$, donc $\mathrm e^{\mathrm i5\pi/2}=\mathrm i$. **Conclusion.** $(1+\mathrm i)^{10}=32\mathrm i$.`]],
  ['meth', 'choisir la forme', R`Somme ou différence : forme **algébrique**. Produit, quotient ou puissance : forme **exponentielle**.
Pour obtenir une valeur exacte de cosinus, écris le même nombre sous les deux formes et identifie.`],
  ['piege', R`On additionne les arguments, mais on **multiplie** les modules.`]],
  k: { q: R`Quelle est la forme exponentielle de $\dfrac{6\,\mathrm e^{\mathrm i\pi/2}}{2\,\mathrm e^{\mathrm i\pi/6}}$ ?`, o: [R`$3\,\mathrm e^{\mathrm i\pi/3}$`, R`$4\,\mathrm e^{\mathrm i\pi/3}$`, R`$3\,\mathrm e^{3\mathrm i}$`], e: R`$\dfrac62=3$ et $\dfrac\pi2-\dfrac\pi6=\dfrac\pi3$.` } },
{ t: 'Moivre et Euler', min: 11, b: [
  ['th', 'Formule de Moivre', R`Pour tout réel $\theta$ et tout entier naturel $n$ : $(\cos\theta+\mathrm i\sin\theta)^n=\cos(n\theta)+\mathrm i\sin(n\theta)$.`],
  ['th', 'Formules d’Euler', R`Pour tout réel $\theta$ :
$\cos\theta=\dfrac{\mathrm e^{\mathrm i\theta}+\mathrm e^{-\mathrm i\theta}}2$ et $\sin\theta=\dfrac{\mathrm e^{\mathrm i\theta}-\mathrm e^{-\mathrm i\theta}}{2\mathrm i}$.`],
  ['meth', 'linéariser une puissance', R`**1.** Remplace le cosinus ou le sinus par la formule d’Euler.
**2.** Développe avec la formule du binôme.
**3.** Regroupe les exponentielles conjuguées et reviens aux cosinus et aux sinus.`],
  ['ex', R`Linéariser $\cos^3x$ pour tout réel $x$.`, [
    R`$\cos^3x=\left(\dfrac{\mathrm e^{\mathrm ix}+\mathrm e^{-\mathrm ix}}2\right)^3=\dfrac18\left(\mathrm e^{3\mathrm ix}+3\,\mathrm e^{\mathrm ix}+3\,\mathrm e^{-\mathrm ix}+\mathrm e^{-3\mathrm ix}\right)$.`,
    R`Or $\mathrm e^{3\mathrm ix}+\mathrm e^{-3\mathrm ix}=2\cos(3x)$ et $\mathrm e^{\mathrm ix}+\mathrm e^{-\mathrm ix}=2\cos x$.`,
    R`**Conclusion.** Pour tout réel $x$, $\cos^3x=\dfrac{\cos(3x)+3\cos x}4$.`]],
  ['p', R`**À quoi cela sert ?** Une primitive de $\cos^3x$ n’est pas visible. Celle de $\dfrac{\cos(3x)+3\cos x}4$ l’est : $\dfrac{\sin(3x)}{12}+\dfrac{3\sin x}4$.`],
  ['piege', R`Dans la formule du sinus, n’oublie pas le $\mathrm i$ au dénominateur : $(2\mathrm i)^2=-4$ et $(2\mathrm i)^3=-8\mathrm i$.`]],
  k: { q: R`À quoi est égal $\mathrm e^{\mathrm ix}-\mathrm e^{-\mathrm ix}$ ?`, o: [R`$2\mathrm i\sin x$`, R`$2\sin x$`, R`$2\cos x$`], e: R`Les cosinus s’annulent et les termes $\mathrm i\sin x$ s’ajoutent.` } }
],
QUESTIONS: [
['add','cou',R`À quoi est égal $\sin(a+b)$ ?`,[R`$\sin a\cos b+\cos a\sin b$`,R`$\sin a+\sin b$`,R`$\sin a\sin b+\cos a\cos b$`,R`$\sin a\cos b-\cos a\sin b$`],R`Pour le sinus, les fonctions se mélangent et le signe est conservé.`],
['add','cal',R`$\sin a=\dfrac14$. Que vaut $\cos(2a)$ ?`,[R`$\dfrac78$`,R`$\dfrac12$`,R`$-\dfrac78$`,R`$\dfrac{15}{16}$`],R`$1-2\sin^2a=1-\dfrac2{16}=\dfrac78$.`],
['add','cal',R`À quoi est égal $2\sin\dfrac\pi8\cos\dfrac\pi8$ ?`,[R`$\dfrac{\sqrt2}2$`,R`$\dfrac12$`,'$1$',R`$\dfrac{\sqrt3}2$`],R`$\sin(2a)$ avec $2a=\dfrac\pi4$.`],
['exp','cal',R`À quoi est égal $\mathrm e^{\mathrm i\pi}$ ?`,['$-1$','$1$',R`$\mathrm i$`,R`$-\mathrm i$`],R`$\cos\pi+\mathrm i\sin\pi=-1$.`],
['exp','not',R`Laquelle de ces écritures est une forme exponentielle ?`,[R`$4\,\mathrm e^{\mathrm i\pi/7}$`,R`$-4\,\mathrm e^{\mathrm i\pi/7}$`,R`$\mathrm i\,\mathrm e^{\mathrm i\pi/7}$`,R`$4\,\mathrm e^{\pi/7}$`],R`Il faut un réel strictement positif, puis $\mathrm e^{\mathrm i\theta}$ avec $\theta$ réel.`],
['exp','rai',R`Quel est le module de $\mathrm e^{5\mathrm i}$ ?`,['$1$','$5$',R`$\mathrm e^5$`,'$25$'],R`Pour tout réel $\theta$, $\cos^2\theta+\sin^2\theta=1$. Ici, $\theta=5$ radians.`],
['pas','cal',R`Quelle est la forme exponentielle de $3-3\mathrm i$ ?`,[R`$3\sqrt2\,\mathrm e^{-\mathrm i\pi/4}$`,R`$3\sqrt2\,\mathrm e^{\mathrm i\pi/4}$`,R`$3\,\mathrm e^{-\mathrm i\pi/4}$`,R`$6\,\mathrm e^{-\mathrm i\pi/4}$`],R`Le module est $3\sqrt2$ et le point est dans le quart « en bas à droite ».`],
['pas','cal',R`Quelle est la forme algébrique de $2\,\mathrm e^{2\mathrm i\pi/3}$ ?`,[R`$-1+\mathrm i\sqrt3$`,R`$1+\mathrm i\sqrt3$`,R`$-\sqrt3+\mathrm i$`,R`$-1-\mathrm i\sqrt3$`],R`$\cos\dfrac{2\pi}3=-\dfrac12$ et $\sin\dfrac{2\pi}3=\dfrac{\sqrt3}2$.`],
['pas','cal',R`Quelle est la forme exponentielle de $-5$ ?`,[R`$5\,\mathrm e^{\mathrm i\pi}$`,R`$-5\,\mathrm e^{\mathrm i\times0}$`,R`$5\,\mathrm e^{\mathrm i\pi/2}$`,R`$5\,\mathrm e^{-5\mathrm i}$`],R`Son module est $5$ et son argument est $\pi$.`],
['cal','cal',R`$z=2\,\mathrm e^{\mathrm i\pi/5}$. Que vaut $z^5$ ?`,['$-32$','$32$',R`$10\,\mathrm e^{\mathrm i\pi}$`,R`$32\mathrm i$`],R`$2^5\,\mathrm e^{\mathrm i\pi}=32\times(-1)$.`],
['cal','rai',R`Géométriquement, que fait la multiplication par $\mathrm i$ ?`,[R`Une rotation de centre $O$ et d’angle $\dfrac\pi2$`,R`Une symétrie par rapport à l’axe des réels`,R`Une translation`,R`Une rotation de centre $O$ et d’angle $\pi$`],R`$\mathrm i=\mathrm e^{\mathrm i\pi/2}$ : le module ne change pas, l’argument augmente de $\dfrac\pi2$.`],
['cal','cal',R`Pour quels entiers naturels $n$ le nombre $\left(\mathrm e^{\mathrm i\pi/3}\right)^n$ est-il réel ?`,[R`Les multiples de $3$`,R`Les multiples de $6$ seulement`,R`Les nombres pairs`,R`Tous`],R`Il faut $\dfrac{n\pi}3=k\pi$ avec $k$ entier, donc $n=3k$.`],
['cal','rai',R`On veut calculer $(1+\mathrm i\sqrt3)+(2-\mathrm i)$. Quelle forme choisir ?`,[R`La forme algébrique`,R`La forme exponentielle`,R`La forme trigonométrique`,R`Aucune ne convient`],R`Les exponentielles ne s’additionnent pas simplement.`],
['moi','cou',R`$(\cos\theta+\mathrm i\sin\theta)^7=\dots$`,[R`$\cos(7\theta)+\mathrm i\sin(7\theta)$`,R`$\cos^7\theta+\mathrm i\sin^7\theta$`,R`$7\cos\theta+7\mathrm i\sin\theta$`,R`$\cos(\theta^7)+\mathrm i\sin(\theta^7)$`],R`C’est la formule de Moivre avec $n=7$.`],
['moi','rai',R`On développe $(\cos\theta+\mathrm i\sin\theta)^2$. Que donne l’égalité des parties imaginaires ?`,[R`$\sin(2\theta)=2\sin\theta\cos\theta$`,R`$\cos(2\theta)=\cos^2\theta-\sin^2\theta$`,R`$\sin(2\theta)=2\sin\theta$`,R`$\sin^2\theta+\cos^2\theta=1$`],R`Le développement est $\cos^2\theta-\sin^2\theta+2\mathrm i\sin\theta\cos\theta$.`],
['moi','cal',R`Que vaut $\left(\cos\dfrac\pi{12}+\mathrm i\sin\dfrac\pi{12}\right)^6$ ?`,[R`$\mathrm i$`,'$1$','$-1$',R`$\dfrac12+\mathrm i\dfrac{\sqrt3}2$`],R`$6\times\dfrac\pi{12}=\dfrac\pi2$.`],
['eul','cou',R`Quelle est la formule d’Euler pour le sinus ?`,[R`$\dfrac{\mathrm e^{\mathrm i\theta}-\mathrm e^{-\mathrm i\theta}}{2\mathrm i}$`,R`$\dfrac{\mathrm e^{\mathrm i\theta}-\mathrm e^{-\mathrm i\theta}}2$`,R`$\dfrac{\mathrm e^{\mathrm i\theta}+\mathrm e^{-\mathrm i\theta}}{2\mathrm i}$`,R`$\dfrac{\mathrm e^{\mathrm i\theta}+\mathrm e^{-\mathrm i\theta}}2$`],R`La différence vaut $2\mathrm i\sin\theta$.`],
['eul','cal',R`Quelle est la forme linéarisée de $\sin^2x$ ?`,[R`$\dfrac{1-\cos(2x)}2$`,R`$\dfrac{1+\cos(2x)}2$`,R`$\dfrac{\sin(2x)}2$`,R`$1-\cos^2x$`],R`$\left(\dfrac{\mathrm e^{\mathrm ix}-\mathrm e^{-\mathrm ix}}{2\mathrm i}\right)^2=\dfrac{\mathrm e^{2\mathrm ix}-2+\mathrm e^{-2\mathrm ix}}{-4}$. La dernière réponse est vraie, mais elle contient encore un carré.`],
['eul','rai',R`Pourquoi linéarise-t-on $\cos^4x$ avant de l’intégrer ?`,[R`On sait trouver une primitive de chaque $\cos(kx)$.`,R`Parce que $\cos^4x$ n’est pas continue.`,R`Parce que $\dfrac{\cos^5x}5$ est trop long.`,R`Pour obtenir un complexe.`],R`$\dfrac{\cos^5x}5$ n’est pas une primitive de $\cos^4x$. Une somme de cosinus s’intègre terme à terme.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Deux formes pour un même nombre', min: 35, intro: R`On pose $z_1=1+\mathrm i\sqrt3$ et $z_2=1-\mathrm i$.`, q: [
  { s: 'pas', q: R`**1.** Écrire $z_1$ et $z_2$ sous forme exponentielle.`, h: R`Module, puis cosinus et sinus.`, c: [
    R`$|z_1|=\sqrt{1+3}=2$. Soit $\theta_1$ un argument de $z_1$ : $\cos\theta_1=\dfrac12$ et $\sin\theta_1=\dfrac{\sqrt3}2$, donc $\theta_1=\dfrac\pi3\ [2\pi]$.`,
    R`$|z_2|=\sqrt{1+1}=\sqrt2$. Soit $\theta_2$ un argument de $z_2$ : $\cos\theta_2=\dfrac{\sqrt2}2$ et $\sin\theta_2=-\dfrac{\sqrt2}2$, donc $\theta_2=-\dfrac\pi4\ [2\pi]$.`,
    R`**Conclusion.** $z_1=2\,\mathrm e^{\mathrm i\pi/3}$ et $z_2=\sqrt2\,\mathrm e^{-\mathrm i\pi/4}$.`], g: [[2, 'Les deux modules sont justes.', 'cal'], [2, 'Les arguments sont justifiés par cosinus et sinus.', 'rai'], [1, 'Les formes exponentielles sont écrites.', 'con']] },
  { s: 'cal', q: R`**2.** Écrire $z_1z_2$ sous forme algébrique, puis sous forme exponentielle. En déduire les valeurs exactes de $\cos\dfrac\pi{12}$ et de $\sin\dfrac\pi{12}$.`, h: R`$\dfrac\pi3-\dfrac\pi4=\dfrac\pi{12}$.`, c: [
    R`$z_1z_2=(1+\mathrm i\sqrt3)(1-\mathrm i)=1-\mathrm i+\mathrm i\sqrt3+\sqrt3=(1+\sqrt3)+\mathrm i(\sqrt3-1)$.`,
    R`$z_1z_2=2\sqrt2\,\mathrm e^{\mathrm i(\pi/3-\pi/4)}=2\sqrt2\,\mathrm e^{\mathrm i\pi/12}=2\sqrt2\cos\dfrac\pi{12}+2\mathrm i\sqrt2\sin\dfrac\pi{12}$.`,
    R`Deux complexes sont égaux si et seulement si leurs parties réelles et leurs parties imaginaires sont égales. Donc $\cos\dfrac\pi{12}=\dfrac{1+\sqrt3}{2\sqrt2}$ et $\sin\dfrac\pi{12}=\dfrac{\sqrt3-1}{2\sqrt2}$.`,
    R`**Conclusion.** $\cos\dfrac\pi{12}=\dfrac{\sqrt2+\sqrt6}4$ et $\sin\dfrac\pi{12}=\dfrac{\sqrt6-\sqrt2}4$.`], g: [[2, 'La forme algébrique est juste.', 'cal'], [2, 'La forme exponentielle est juste.', 'cal'], [2, 'J’ai identifié parties réelles et imaginaires.', 'rai'], [2, 'Les deux valeurs exactes sont simplifiées.', 'con']] },
  { s: 'cal', q: R`**3.** Calculer $z_1^6$.`, h: R`Utilise la forme exponentielle.`, c: [
    R`$z_1^6=\left(2\,\mathrm e^{\mathrm i\pi/3}\right)^6=2^6\,\mathrm e^{2\mathrm i\pi}$.`, R`**Conclusion.** $z_1^6=64$.`], g: [[2, 'La puissance porte sur le module et multiplie l’argument.', 'rai'], [1, 'Le résultat est 64.', 'cal']] },
  { s: 'eul', q: R`**4.** Linéariser $\cos^2x$, puis calculer $I=\displaystyle\int_0^{\pi/2}\cos^2x\,\mathrm dx$.`, h: R`$\cos^2x=\dfrac{1+\cos(2x)}2$.`, c: [
    R`Pour tout réel $x$, $\cos^2x=\left(\dfrac{\mathrm e^{\mathrm ix}+\mathrm e^{-\mathrm ix}}2\right)^2=\dfrac{\mathrm e^{2\mathrm ix}+2+\mathrm e^{-2\mathrm ix}}4=\dfrac{1+\cos(2x)}2$.`,
    R`La fonction est continue sur $\left[0\,;\dfrac\pi2\right]$. $I=\left[\dfrac x2+\dfrac{\sin(2x)}4\right]_0^{\pi/2}=\dfrac\pi4+0-0$.`,
    R`**Conclusion.** $I=\dfrac\pi4$.`], g: [[2, 'La linéarisation est démontrée avec Euler.', 'rai'], [2, 'La primitive et la valeur sont justes.', 'cal']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Un angle de 20° et un sinus au cube', min: 50, bac: 1, intro: 'Les parties A et B sont indépendantes.', q: [
  { s: 'moi', q: R`**A. 1.** À l’aide de la formule de Moivre, démontrer que, pour tout réel $\theta$, $\cos(3\theta)=4\cos^3\theta-3\cos\theta$.`, h: R`Développe $(\cos\theta+\mathrm i\sin\theta)^3$ et garde la partie réelle.`, c: [
    R`Soit $\theta$ un réel. D’après la formule de Moivre, $\cos(3\theta)+\mathrm i\sin(3\theta)=(\cos\theta+\mathrm i\sin\theta)^3$.`,
    R`D’après la formule du binôme, ce cube est égal à $\cos^3\theta+3\mathrm i\cos^2\theta\sin\theta-3\cos\theta\sin^2\theta-\mathrm i\sin^3\theta$.`,
    R`En égalant les parties réelles, $\cos(3\theta)=\cos^3\theta-3\cos\theta\sin^2\theta$. Or $\sin^2\theta=1-\cos^2\theta$, donc $\cos(3\theta)=\cos^3\theta-3\cos\theta+3\cos^3\theta$.`,
    R`**Conclusion.** Pour tout réel $\theta$, $\cos(3\theta)=4\cos^3\theta-3\cos\theta$.`], g: [[1, 'La formule de Moivre est citée.', 'hyp'], [2, 'Le développement du cube est juste.', 'cal'], [1, 'J’ai égalé les parties réelles.', 'rai'], [1, 'J’ai remplacé sin²θ et conclu.', 'con']] },
  { s: 'moi', q: R`**A. 2.** En déduire que $c=\cos\dfrac\pi9$ est solution de l’équation $8x^3-6x-1=0$.`, h: R`$3\times\dfrac\pi9=\dfrac\pi3$.`, c: [
    R`On applique A. 1 avec $\theta=\dfrac\pi9$ : $\cos\dfrac\pi3=4c^3-3c$.`,
    R`Or $\cos\dfrac\pi3=\dfrac12$, donc $4c^3-3c=\dfrac12$, soit $8c^3-6c-1=0$.`,
    R`**Conclusion.** $c$ est solution de l’équation $8x^3-6x-1=0$.`], g: [[2, 'J’ai choisi θ = π/9.', 'rai'], [1, 'J’ai obtenu l’équation demandée.', 'con']] },
  { s: 'pas', q: R`**A. 3.** Démontrer que $c$ est l’unique solution de cette équation dans $\left[\dfrac12\,;1\right]$.`, h: R`Étudie $f(x)=8x^3-6x-1$ sur $\left[\dfrac12\,;1\right]$.`, c: [
    R`Soit $f$ la fonction définie sur $\left[\dfrac12\,;1\right]$ par $f(x)=8x^3-6x-1$. C’est un polynôme, donc $f$ est dérivable et continue, et $f'(x)=24x^2-6=6(4x^2-1)$.`,
    R`Pour tout $x\in\left]\dfrac12\,;1\right]$, $4x^2>1$, donc $f'(x)>0$. La fonction $f$ est strictement croissante sur $\left[\dfrac12\,;1\right]$.`,
    R`$f\left(\dfrac12\right)=1-3-1=-3$ et $f(1)=1$. $f$ est continue et strictement croissante, et $0\in[-3\,;1]$. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x)=0$ a une unique solution dans $\left[\dfrac12\,;1\right]$.`,
    R`$0\leqslant\dfrac\pi9\leqslant\dfrac\pi3$ et la fonction cosinus est décroissante sur $[0\,;\pi]$, donc $\dfrac12\leqslant c\leqslant1$. **Conclusion.** Cette unique solution est $c$.`], g: [[1, 'La dérivée et son signe sont justifiés.', 'cal'], [2, 'Toutes les hypothèses du théorème sont écrites.', 'hyp'], [1, 'J’ai montré que c est dans l’intervalle.', 'rai']] },
  { s: 'eul', q: R`**B. 1.** Linéariser $\sin^3x$ pour tout réel $x$.`, h: R`$(2\mathrm i)^3=-8\mathrm i$.`, c: [
    R`Soit $x$ un réel. D’après la formule d’Euler, $\sin^3x=\left(\dfrac{\mathrm e^{\mathrm ix}-\mathrm e^{-\mathrm ix}}{2\mathrm i}\right)^3$.`,
    R`D’après la formule du binôme, $\sin^3x=\dfrac{\mathrm e^{3\mathrm ix}-3\,\mathrm e^{\mathrm ix}+3\,\mathrm e^{-\mathrm ix}-\mathrm e^{-3\mathrm ix}}{-8\mathrm i}$.`,
    R`Or $\mathrm e^{3\mathrm ix}-\mathrm e^{-3\mathrm ix}=2\mathrm i\sin(3x)$ et $\mathrm e^{\mathrm ix}-\mathrm e^{-\mathrm ix}=2\mathrm i\sin x$, donc $\sin^3x=\dfrac{2\mathrm i\sin(3x)-6\mathrm i\sin x}{-8\mathrm i}$.`,
    R`**Conclusion.** Pour tout réel $x$, $\sin^3x=\dfrac{3\sin x-\sin(3x)}4$.`], g: [[1, 'La formule d’Euler est écrite avec 2i.', 'cou'], [2, 'Le développement et le dénominateur −8i sont justes.', 'cal'], [2, 'J’ai regroupé les termes et conclu.', 'con']] },
  { s: 'eul', q: R`**B. 2.** Calculer l’aire, en unités d’aire, du domaine compris entre la courbe de la fonction $x\mapsto\sin^3x$ et l’axe des abscisses sur $[0\,;\pi]$.`, h: R`Sur $[0\,;\pi]$, $\sin x\geqslant0$.`, c: [
    R`Pour tout $x\in[0\,;\pi]$, $\sin x\geqslant0$, donc $\sin^3x\geqslant0$. La fonction est continue et positive : l’aire est $\mathcal A=\displaystyle\int_0^\pi\sin^3x\,\mathrm dx$.`,
    R`D’après B. 1, $\mathcal A=\left[\dfrac{-3\cos x}4+\dfrac{\cos(3x)}{12}\right]_0^\pi$.`,
    R`$\mathcal A=\left(\dfrac34-\dfrac1{12}\right)-\left(-\dfrac34+\dfrac1{12}\right)=\dfrac23+\dfrac23$. **Conclusion.** L’aire est $\dfrac43$ unité d’aire.`], g: [[1, 'J’ai justifié que la fonction est continue et positive.', 'hyp'], [1, 'La primitive est juste.', 'cal'], [1, 'L’aire vaut 4/3.', 'con']] }] }
]
};
