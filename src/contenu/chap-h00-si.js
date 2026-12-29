// SI et physique : sources et sujets officiels de 2026
const SI26 = 'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-sciences-de-l-ingenieur-';
Object.assign(SRC, {
  progh: [PROGRAMMES.h.titre, PROGRAMMES.h.src], progs: [PROGRAMMES.s.titre, PROGRAMMES.s.src]
});
const SUJ = { me1: ['26-SCIPCJ1ME1', 'mardi 16 juin 2026', SI26 + '517616.pdf'], me2: ['26-SCIPCJ2ME1', 'mercredi 17 juin 2026', SI26 + 'jour-2-517835.pdf'], ag1: ['26-SCIPCJ1AG1', 'jour 1', SI26 + 'jour-1-517730.pdf'], ag2: ['26-SCIPCJ2AG1', 'jour 2', SI26 + 'jour-2-517946.pdf'], g1: ['26-SCIPCJ1G11', 'jour 1', SI26 + 'jour-1-517259.pdf'], g2: ['26-SCIPCJ2G11', 'jour 2', SI26 + 'jour-2-517388.pdf'] };
const off = (k, t) => [SUJ[k][0], SUJ[k][1], t, SUJ[k][2]];
