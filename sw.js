// Service worker de Curiosa : permet de lire le site sans connexion.
// Fichier produit par src/integrations/hors-ligne.mjs à partir de sw.modele.js : ne pas modifier dist/sw.js.

const VERSION = '78d57e529b8c';
const BASE = '/Curiosa/';
const SITE = `curiosa-site-${VERSION}`; // pages, style, polices, une image par œuvre
const IMAGES = 'curiosa-images'; // autres tailles d'image, gardées au fil de la lecture

// Fichiers téléchargés dès l'installation.
const A_GARDER = [
  "/Curiosa/404.html",
  "/Curiosa/a-propos/",
  "/Curiosa/archives/auteur/",
  "/Curiosa/archives/film/",
  "/Curiosa/archives/idee/",
  "/Curiosa/archives/",
  "/Curiosa/archives/livre/",
  "/Curiosa/archives/musique/",
  "/Curiosa/archives/papier/",
  "/Curiosa/archives/podcast/",
  "/Curiosa/archives/tableau/",
  "/Curiosa/",
  "/Curiosa/oeuvre/2026-11-18-ada-lovelace/",
  "/Curiosa/oeuvre/2026-11-19-la-grande-vague-de-kanagawa/",
  "/Curiosa/oeuvre/2026-11-20-les-pieds-sur-terre/",
  "/Curiosa/oeuvre/2026-11-21-le-temps-profond/",
  "/Curiosa/oeuvre/2026-11-22-attention-is-all-you-need/",
  "/Curiosa/oeuvre/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte/",
  "/Curiosa/oeuvre/2026-11-24-pensees-pour-moi-meme/",
  "/Curiosa/oeuvre/2026-11-25-variations-goldberg/",
  "/Curiosa/oeuvre/2026-11-26-le-dilemme-du-prisonnier/",
  "/Curiosa/oeuvre/2026-11-27-le-voyage-dans-la-lune/",
  "/Curiosa/oeuvre/2026-11-28-simone-weil/",
  "/Curiosa/oeuvre/2026-11-29-recherches-sur-des-hybrides-vegetaux/",
  "/Curiosa/oeuvre/2026-11-30-essais-de-montaigne/",
  "/Curiosa/oeuvre/2026-12-01-la-methode-scientifique/",
  "/Curiosa/oeuvre/2026-12-02-les-moissonneurs/",
  "/Curiosa/oeuvre/2026-12-03-gymnopedies/",
  "/Curiosa/oeuvre/2026-12-04-le-voile-d-ignorance/",
  "/Curiosa/oeuvre/2026-12-05-l-homme-a-la-camera/",
  "/Curiosa/oeuvre/2026-12-06-ibn-khaldoun/",
  "/Curiosa/oeuvre/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium/",
  "/Curiosa/oeuvre/2026-12-08-tao-te-king/",
  "/Curiosa/oeuvre/2026-12-09-in-our-time/",
  "/Curiosa/oeuvre/2026-12-10-les-dix-plus-grands-n-7/",
  "/Curiosa/oeuvre/2026-12-11-maple-leaf-rag/",
  "/Curiosa/oeuvre/2026-12-12-la-tragedie-des-communs/",
  "/Curiosa/oeuvre/2026-12-13-nosferatu-le-vampire/",
  "/Curiosa/oeuvre/2026-12-14-olympe-de-gouges/",
  "/Curiosa/oeuvre/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement/",
  "/Curiosa/oeuvre/2026-12-16-frankenstein/",
  "/Curiosa/oeuvre/2026-12-17-symphonie-du-nouveau-monde/",
  "/Curiosa/_astro/Base.mxKCw6RE.css",
  "/Curiosa/_astro/instrument-sans-latin-ext-wght-italic.CTF9u33F.woff2",
  "/Curiosa/_astro/instrument-sans-latin-ext-wght-normal.B5bTHO_g.woff2",
  "/Curiosa/_astro/instrument-sans-latin-wght-italic.BlcgWI5J.woff2",
  "/Curiosa/_astro/instrument-sans-latin-wght-normal.BbzFLZTg.woff2",
  "/Curiosa/_astro/newsreader-latin-ext-opsz-italic.CSPGnFdO.woff2",
  "/Curiosa/_astro/newsreader-latin-ext-opsz-normal.BQn1nviT.woff2",
  "/Curiosa/_astro/newsreader-latin-opsz-italic.kJKFiXvB.woff2",
  "/Curiosa/_astro/newsreader-latin-opsz-normal.s-izfB6B.woff2",
  "/Curiosa/_astro/newsreader-vietnamese-opsz-italic.DTr-ymY4.woff2",
  "/Curiosa/_astro/newsreader-vietnamese-opsz-normal.BjhtXyW2.woff2",
  "/Curiosa/apple-touch-icon.png",
  "/Curiosa/favicon.svg",
  "/Curiosa/icone-192.png",
  "/Curiosa/icone-512.png",
  "/Curiosa/icone-masquable-512.png",
  "/Curiosa/manifest.webmanifest",
  "/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_1nLGaL.webp",
  "/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2kH0ng.webp",
  "/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_ZhDbX3.webp",
  "/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_1Sy5qM.webp",
  "/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_2jLatz.webp",
  "/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_2w6qfF.webp",
  "/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z8daxi.webp",
  "/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_VnC5p.webp",
  "/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_ZLHnVf.webp",
  "/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Zmllac.webp",
  "/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Zlt2Dd.webp",
  "/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z16mAOm.webp",
  "/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Z18dtw1.webp",
  "/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_1R3c4e.webp",
  "/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z6i1oR.webp",
  "/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_1rpfrM.webp",
  "/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_ZuX8k2.webp",
  "/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_1USkFv.webp",
  "/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_FJmrq.webp",
  "/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_Z19lXvc.webp",
  "/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1VmtGA.webp",
  "/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_ZjtvE6.webp",
  "/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1EtiBT.webp"
];

// Toutes les images de cette version du site (pour effacer celles qui n'existent plus).
const IMAGES_DU_SITE = new Set(["/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_1fkPYJ.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_1nLGaL.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_221HOf.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_281eLC.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_4ySAr.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Ltnvd.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_XE4wm.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z1IIRnT.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z1g3u5f.jpg","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z1kx3e9.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z1owNk0.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z1qRT0e.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z2rt2Mf.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_Z2vJs7B.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_ZEuJB8.avif","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_ZODGrY.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_ZqrRie.webp","/Curiosa/_astro/2026-11-18-ada-lovelace.CDwaeepo_tGveQ.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_18aG0d.jpg","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_199FWz.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_1FJw38.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_1WK1Mo.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2gfBfR.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2ikhix.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2kH0ng.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2oLSso.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_2qQyv4.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_Z2etLDC.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_Z2fTJj0.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_Z2h1TeB.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_Zje1kO.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_ZliGnu.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_ZxW4pk.webp","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_ZyU8QH.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_eFbX7.avif","/Curiosa/_astro/2026-11-19-la-grande-vague-de-kanagawa.DE3G4yfc_oT72x.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_14KelN.avif","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_1nDFTD.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_2tcHzk.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_Z1VehPM.avif","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_Z1tKlAd.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_Z2cAG3t.avif","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_ZRmXXt.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_ZcF11a.jpg","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_ZhDbX3.webp","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_ZiYbS6.avif","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_gxNsi.avif","/Curiosa/_astro/2026-11-21-le-temps-profond.Ba_qbXWk_hnx6q.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_1Sy5qM.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_1WQU4U.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_1sg8m5.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_2jvw0q.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_2kV3qF.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_34KtI.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_XCEBq.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z15ggey.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z1Wt81T.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z1uIVGW.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z1x5YRs.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z2oztLt.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z620L4.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_Z6jJe5.avif","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_ZNoIpi.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_ZmVXLn.jpg","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_ZmimEI.webp","/Curiosa/_astro/2026-11-23-un-dimanche-apres-midi-a-l-ile-de-la-grande-jatte.DfMFdGi3_y9Y92.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_22dXRc.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_2exQwp.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_2jLatz.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_2r7JA7.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_2rHMqk.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_FNzwB.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Taa0E.jpg","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z106NgQ.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z1z31So.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z26YdYk.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z2gX2sC.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z2j2Hvi.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z2o0FBB.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_Z6UiKy.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_ZU5xyg.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_ZlF3UO.avif","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_ZuTIy0.webp","/Curiosa/_astro/2026-11-24-pensees-pour-moi-meme.GvvhjMEx_teGsT.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_1C1eMy.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_1UCrNa.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_1fylKr.jpg","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_1mr5Nw.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_2oFacX.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_2w6qfF.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_QN0bz.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_Z1KHJ9h.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_Z1hF1Jt.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_Z2n57Bm.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_ZGoujb.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_ZYeaJR.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_ZYqHjT.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_Zp4s6F.avif","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_cFG8V.webp","/Curiosa/_astro/2026-11-25-variations-goldberg.BHnpllZA_u0Ilr.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_16o50y.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_1rxsWN.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_2j1AmG.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_2l6gpm.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_2uPye5.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z175Ce5.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z1ByuQ9.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z1CVItt.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z1F1ow9.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z1nP8wI.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z1wEDKO.avif","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Z8daxi.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_Zd71CC.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_jow9N.webp","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_keBsl.jpg","/Curiosa/_astro/2026-11-27-le-voyage-dans-la-lune.BZvqueT1_ltcct.avif","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_1fHY7p.avif","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_2cu8rt.webp","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_VnC5p.webp","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_Z17fw4T.avif","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_Z2bPJDm.webp","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_Z2nm2qX.avif","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_Z2v6Rcw.avif","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_ZerJVy.jpg","/Curiosa/_astro/2026-11-28-simone-weil.C_-XthRq_ZuIua9.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_17hX7S.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_1FpKTx.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_1IhNf7.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_1MT3vo.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_1iSIut.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_M34mP.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_Z16WhGi.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_Z1JWFtw.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_Z25DwG5.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_Z3TvNq.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_ZLHnVf.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_ZqOPgd.avif","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_p9X1N.webp","/Curiosa/_astro/2026-11-29-recherches-sur-des-hybrides-vegetaux.Sx4Y5sCB_v28F3.jpg","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_1GqkbM.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_1cSLLr.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_23Xs5v.jpg","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_27MWnI.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_58Nck.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_DMnI1.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Z13zKwj.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Z1gqwCj.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Z1vUeDL.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Z2ePfpI.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Z84hMh.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_ZPYiye.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_ZfhMJ6.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_Zmllac.webp","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_ZvzVir.avif","/Curiosa/_astro/2026-11-30-essais-de-montaigne.DUSGeqzZ_iNAjk.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_1q9T5I.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_2dN9WO.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_2r3H9m.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_3MHRI.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_FBdQN.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_L9cFd.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z164NMB.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z1C3GF0.jpg","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z1GHa4h.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z1SI4EH.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z1dP7F1.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Z1kb8NA.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_ZCsnFu.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_ZINoO4.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_ZVPLCJ.avif","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_ZY9Wni.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Zlt2Dd.webp","/Curiosa/_astro/2026-12-02-les-moissonneurs.DA7TXUxp_Zwz16N.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_1LgfQW.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_1uJ1dD.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_58UsM.webp","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z16mAOm.webp","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z1IQz6o.webp","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z299Rav.jpg","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z2j6hzt.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_Z4XrDw.webp","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_ZUzsgy.webp","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_ZdpHIw.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_ZvdNvJ.avif","/Curiosa/_astro/2026-12-03-gymnopedies.HBz2whvi_mW1g0.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_12jYcH.avif","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_19lRqA.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_1k41qr.avif","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_2fk02v.avif","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_2qLsqe.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Z18dtw1.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Z1K9xRs.avif","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Z1uDqGq.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Z2lFD9X.webp","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_ZEacE1.jpg","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_Zf5ALV.avif","/Curiosa/_astro/2026-12-05-l-homme-a-la-camera.DVLmr3rl_ZpUPMs.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_18plGk.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_1B58h2.avif","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_1R3c4e.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_1joA7O.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_2smjza.avif","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_J9RDJ.avif","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_WX18j.avif","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_Z1HJDiQ.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_Z1gB2Tn.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_Z25x4B8.avif","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_Z2mlL8S.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_Zf9zer.webp","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_qy85q.jpg","/Curiosa/_astro/2026-12-06-ibn-khaldoun.DMgvOqke_zCEB6.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_1DP98u.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_1UTDBH.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_1h78Hi.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_2kPnqi.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_2rp60o.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_NYfXj.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z1FrPXB.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z1GU0EV.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z1W2K0D.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z1jz5ga.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z1pPvbI.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z25JDFI.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_Z6i1oR.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_ZDYJf0.jpg","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_ZHktyy.avif","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_ZJT86M.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_oQSJl.webp","/Curiosa/_astro/2026-12-07-sur-l-action-antibacterienne-des-cultures-d-un-penicillium.CXhTT8HO_rWsIx.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_15ftvt.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_1C2cY4.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_1rpfrM.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_2CcM7.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_2t6wSn.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_AaIup.jpg","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_NoXBk.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_QJMJT.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z11PrkF.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z1Fj2Fi.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z1M7QyP.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z1c43Ix.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z1csoQW.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z1yCaNg.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_Z2gFLEO.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_ZBOlfs.webp","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_ZJPSp5.avif","/Curiosa/_astro/2026-12-08-tao-te-king.CkBERtEO_d2eBN.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_1BO2O0.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_1KfTU5.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_1OQja7.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_1VCTb9.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_1gEKmw.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_2k2BIm.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_EyGXF.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_Z1sfWbu.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_Z22bfzw.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_Z24MYl7.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_Z2b7opR.jpg","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_Z2ioX64.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_ZMIM8D.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_ZoS5OE.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_ZuX8k2.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_lNqGy.avif","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_qWIdI.webp","/Curiosa/_astro/2026-12-10-les-dix-plus-grands-n-7.B6WyzR_C_yrbsa.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_1USkFv.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_1h1yKu.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_1utraA.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Bv9ih.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Z13P4cC.avif","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Z19hd7c.avif","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Z1gCQNK.jpg","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Z1nQjPR.avif","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Z9JRJv.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Zfc1E5.webp","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_Zhz29P.avif","/Curiosa/_astro/2026-12-11-maple-leaf-rag.CttW_FaJ_mVnOz.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_18qUTO.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_1oKqaO.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_2a5wBP.jpg","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_2lj6QM.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_2txXv.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_FJmrq.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_R20aG.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z122NVW.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z1LlSvt.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z1RSIJs.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z2ksFTE.avif","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z2ojG9g.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_Z9b0iu.webp","/Curiosa/_astro/2026-12-13-nosferatu-le-vampire.DKE-Z7Ya_ZdjYk6.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_15Jwpl.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_1LzBhm.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_1grdQ.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_2e3xwV.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_2fIXvu.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_2lzDKG.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_2pXeul.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_QhuhX.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_Z15Oqdu.avif","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_Z19lXvc.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_Z28eK3I.webp","/Curiosa/_astro/2026-12-14-olympe-de-gouges.CI_n0Ho5_ZPW0Jw.jpg","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1ByQqX.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1HXBeh.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1Jqbq3.jpg","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1VmtGA.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1oGr9G.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_1pD2Mq.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_KOHrV.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_R2QCA.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_Z2qyD4b.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_Z6tRQN.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZFHfTt.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZH1Vqe.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZHXx3X.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZQ0RFb.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZWe1PP.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZiSDPw.avif","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_ZlHJFt.webp","/Curiosa/_astro/2026-12-15-sur-l-electrodynamique-des-corps-en-mouvement.Cdwm1pPP_diJnO.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_15Lnm.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_1BXGXS.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_1WBc95.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_1aYrrF.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_1ikGQ3.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_254CnA.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_27LGQN.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_2rpfRy.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_DsBQu.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_Z1AXIjz.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_Z1RW7B6.jpg","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_Z1UBIrp.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_Z1dyGA1.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_Z1rgWhn.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_ZfBy4q.avif","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_ZjtvE6.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_ZxbLls.webp","/Curiosa/_astro/2026-12-16-frankenstein.C04hGz_V_gwYlk.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_2keNVm.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_2pa912.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_2ruLt6.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_2tuuvq.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_2u93aS.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_LjVuR.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_QlqID.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z16M5jI.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z18IqYT.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1EtiBT.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1VJ9Xn.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1XIS0H.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1Y8YpG.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z1l3Gn9.jpg","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_Z214vsL.webp","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_ZllmXr.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_ZvfBcX.avif","/Curiosa/_astro/2026-12-17-symphonie-du-nouveau-monde.CQRpD7nR_f7uQA.avif"]);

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
