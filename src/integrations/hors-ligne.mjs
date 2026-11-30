// Mode hors ligne : après chaque « npm run build », écrit dist/sw.js (le service worker)
// et dist/manifest.webmanifest (pour installer Curiosa sur l'écran d'accueil).
//
// Le service worker garde une copie du site dans le navigateur dès la première visite :
// - toutes les pages, la feuille de style, les polices et les icônes ;
// - une version de chaque image (environ 1400 px de large), pour que toutes les œuvres
//   restent visibles sans connexion ;
// - les autres tailles d'image au fur et à mesure qu'elles sont affichées.
//
// Les images en toutes tailles (plusieurs dizaines de Mo) ne sont donc pas toutes
// téléchargées d'un coup.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Largeur visée pour la copie hors ligne de chaque image.
const LARGEUR_HORS_LIGNE = 1400;

// Liste récursive des fichiers d'un dossier.
async function fichiers(dossier) {
  const entrees = await readdir(dossier, { withFileTypes: true });
  const listes = await Promise.all(
    entrees.map((e) => (e.isDirectory() ? fichiers(join(dossier, e.name)) : [join(dossier, e.name)])),
  );
  return listes.flat();
}

// Les images produites par Astro s'appellent « nom.empreinte_variante.ext » :
// tout ce qui précède le dernier « _ » désigne la même image source.
const souche = (nom) => nom.slice(0, nom.lastIndexOf('_'));
const estImage = (nom) => /\.(avif|webp|jpe?g|png)$/.test(nom);

export default function horsLigne() {
  let base = '/';
  return {
    name: 'curiosa-hors-ligne',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : `${config.base}/`;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const racine = fileURLToPath(dir);
        const tous = (await fichiers(racine)).map((f) => relative(racine, f).split(sep).join('/'));

        // 1. Pages : « oeuvre/x/index.html » est demandé sous l'adresse « oeuvre/x/ ».
        const pages = tous
          .filter((f) => f.endsWith('.html'))
          .map((f) => (f === 'index.html' ? '' : f.replace(/(^|\/)index\.html$/, '$1')));

        // 2. Style, polices, icônes.
        const statiques = tous.filter(
          (f) => (/\.(css|js|woff2)$/.test(f) && f !== 'sw.js') || (/\.(svg|png)$/.test(f) && !f.includes('/')),
        );

        // 3. Une image par œuvre : la variante WebP la plus proche de LARGEUR_HORS_LIGNE.
        const images = tous.filter((f) => f.startsWith('_astro/') && estImage(f));
        const meilleures = new Map(); // souche -> { fichier, ecart }
        for (const f of images.filter((f) => f.endsWith('.webp'))) {
          const { width = 0 } = await sharp(join(racine, f)).metadata();
          const ecart = Math.abs(width - LARGEUR_HORS_LIGNE);
          const actuelle = meilleures.get(souche(f));
          if (!actuelle || ecart < actuelle.ecart) meilleures.set(souche(f), { fichier: f, ecart });
        }
        const imagesHorsLigne = [...meilleures.values()].map((m) => m.fichier);

        const aGarder = [...pages, ...statiques, 'manifest.webmanifest', ...imagesHorsLigne].map((f) => base + f);

        // Numéro de version : change dès qu'une page ou un fichier change, ce qui pousse
        // le navigateur à mettre sa copie à jour (par exemple chaque nuit, avec l'œuvre du jour).
        const empreinte = createHash('sha256');
        for (const f of tous.filter((f) => !estImage(f) || imagesHorsLigne.includes(f)).sort()) {
          empreinte.update(f);
          empreinte.update(await readFile(join(racine, f)));
        }
        const version = empreinte.digest('hex').slice(0, 12);

        const modele = await readFile(new URL('./sw.modele.js', import.meta.url), 'utf8');
        const sw = modele
          .replace('__VERSION__', version)
          .replace('__BASE__', base)
          .replace('__A_GARDER__', JSON.stringify(aGarder, null, 2))
          .replace('__IMAGES__', JSON.stringify(images.map((f) => base + f)));
        await writeFile(join(racine, 'sw.js'), sw);

        await writeFile(join(racine, 'manifest.webmanifest'), JSON.stringify(manifeste(base), null, 2));

        const taille = (await Promise.all(imagesHorsLigne.map((f) => readFile(join(racine, f)))))
          .reduce((t, b) => t + b.length, 0);
        logger.info(
          `sw.js ${version} : ${pages.length} pages, ${imagesHorsLigne.length} images (${(taille / 1e6).toFixed(1)} Mo) gardées hors ligne`,
        );
      },
    },
  };
}

// Fiche d'identité de l'application installée (nom, icônes, couleurs).
function manifeste(base) {
  return {
    name: 'Curiosa',
    short_name: 'Curiosa',
    description: 'Une œuvre par jour pour s’enrichir l’esprit.',
    lang: 'fr',
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: '#151a18',
    theme_color: '#151a18',
    icons: [
      { src: `${base}icone-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${base}icone-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${base}icone-masquable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: `${base}favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
