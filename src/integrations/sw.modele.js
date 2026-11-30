// Service worker de Curiosa : permet de lire le site sans connexion.
// Fichier produit par src/integrations/hors-ligne.mjs à partir de sw.modele.js : ne pas modifier dist/sw.js.

const VERSION = '__VERSION__';
const BASE = '__BASE__';
const SITE = `curiosa-site-${VERSION}`; // pages, style, polices, une image par œuvre
const IMAGES = 'curiosa-images'; // autres tailles d'image, gardées au fil de la lecture

// Fichiers téléchargés dès l'installation.
const A_GARDER = __A_GARDER__;

// Toutes les images de cette version du site (pour effacer celles qui n'existent plus).
const IMAGES_DU_SITE = new Set(__IMAGES__);

// Au-delà de ce délai, une page déjà gardée s'affiche sans attendre le réseau.
const ATTENTE_MAX = 3000;

// Installation : on télécharge tout ce qu'il faut pour lire le site hors ligne.
self.addEventListener('install', (evenement) => {
  evenement.waitUntil(
    caches
      .open(SITE)
      .then((cache) => Promise.all(A_GARDER.map((adresse) => garder(cache, adresse))))
      .then(() => self.skipWaiting()),
  );
});

// Un fichier de _astro/ déjà gardé par une version précédente est repris tel quel (son nom change
// quand son contenu change) : chaque nuit, seules les nouveautés sont téléchargées.
// Le reste vient toujours du réseau (« reload » : sans passer par le cache ordinaire du navigateur).
async function garder(cache, adresse) {
  const connue = adresse.startsWith(`${BASE}_astro/`) ? await caches.match(adresse) : undefined;
  const reponse = connue ?? (await fetch(adresse, { cache: 'reload' }));
  if (!reponse.ok) throw new Error(`${adresse} : statut ${reponse.status}`);
  await cache.put(adresse, reponse);
}

// Activation : on efface les copies des versions précédentes.
self.addEventListener('activate', (evenement) => {
  evenement.waitUntil(
    (async () => {
      for (const nom of await caches.keys()) {
        if (nom.startsWith('curiosa-site-') && nom !== SITE) await caches.delete(nom);
      }
      const images = await caches.open(IMAGES);
      for (const requete of await images.keys()) {
        if (!IMAGES_DU_SITE.has(new URL(requete.url).pathname)) await images.delete(requete);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (evenement) => {
  const requete = evenement.request;
  const url = new URL(requete.url);
  // Les liens vers d'autres sites (Wikisource, musées…) ne sont pas concernés.
  if (requete.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  if (requete.mode === 'navigate') {
    evenement.respondWith(page(requete));
  } else if (url.pathname.startsWith(`${BASE}_astro/`)) {
    evenement.respondWith(fichierFixe(requete, url));
  } else {
    evenement.respondWith(caches.match(requete).then((copie) => copie ?? fetch(requete)));
  }
});

// Pages : le réseau d'abord, pour avoir l'œuvre du jour ; la copie si le réseau
// ne répond pas, ou tarde trop alors qu'une copie existe.
async function page(requete) {
  const copie = caches.match(requete, { ignoreSearch: true });
  const reseau = fetch(requete).then(async (reponse) => {
    if (reponse.ok) (await caches.open(SITE)).put(requete, reponse.clone());
    return reponse;
  });
  reseau.catch(() => {}); // évite une alerte dans la console quand la copie a suffi
  try {
    const delai = new Promise((_, echec) => setTimeout(echec, ATTENTE_MAX));
    return await Promise.race([reseau, delai.catch(async () => (await copie) ?? reseau)]);
  } catch {
    return (await copie) ?? (await caches.match(`${BASE}404.html`)) ?? Response.error();
  }
}

// Fichiers de _astro/ : leur nom change quand leur contenu change, la copie suffit donc.
async function fichierFixe(requete, url) {
  const copie = await caches.match(requete);
  if (copie) return copie;
  try {
    const reponse = await fetch(requete);
    if (reponse.ok && /\.(avif|webp|jpe?g|png)$/.test(url.pathname)) {
      (await caches.open(IMAGES)).put(requete, reponse.clone());
    }
    return reponse;
  } catch {
    // Hors ligne et cette taille d'image n'a jamais été affichée : on prend une autre
    // taille de la même image (le nom avant le dernier « _ » est commun à toutes).
    const souche = url.pathname.slice(0, url.pathname.lastIndexOf('_') + 1);
    for (const nom of [SITE, IMAGES]) {
      const cache = await caches.open(nom);
      for (const autre of await cache.keys()) {
        if (new URL(autre.url).pathname.startsWith(souche)) return cache.match(autre);
      }
    }
    return Response.error();
  }
}
