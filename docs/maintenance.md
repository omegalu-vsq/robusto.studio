# Maintenance du portfolio

Consignes de développement, de mise à jour des contenus et de déploiement de robusto.studio.

## Organisation et choix visuels

Le portfolio utilise du beige clair chaud, du sauge et du
vert profond, avec une seule famille à empattement, Fraunces : graisse 300 pour
le sous-titre du logo et les grands titres, 400 pour le titre « Projets » et la
navigation, et 700 pour les titres des projets. DM Sans est utilisée pour les
textes et les lettrages des projets sans logo restent monospace. Les polices
sont servies localement.

Les projets sont regroupés dans `src/data/projects.js`. Chaque projet
dispose de son nom, sa description, sa date, ses technologies et son domaine.
Le site commence directement par les projets. Les projets principaux sont
suivis de quatre « Projets divers », introduits par un bandeau vert profond et
présentés dans un bloc ivoire sur fond sauge. Le nom, la présentation et le CV
sont regroupés dans la section « À propos », après les projets.
Les logos EPITA et IMAGE sont placés côte à côte en exposant du nom, avec un
agrandissement centré au survol. Ils ouvrent respectivement le site de l’EPITA
et la page de la majeure IMAGE dans un nouvel onglet.
Les logos sont placés à gauche sur ordinateur et centrés en haut sur mobile.
Leurs couleurs sont préservées et les logos sont affichés directement sur le
fond de leur section. `tone` adapte la couleur de toute la section au contraste
du logo (`cream`, `sage` ou `dark`). Les projets sans logo partagent un lettrage
monospace. Le logo IVoK Editor est limité à 200 px de large.
Les filtres et les aperçus de médias sont fonctionnels au clavier.
Une petite bulle EN/FR, placée à gauche du menu en haut à droite, bascule la
langue du site. Son fond prolonge le même contour SVG que le menu, avec un
raccord tangent recalculé au redimensionnement et au scroll. Le français reste la langue par défaut ; le choix est mémorisé
localement. La bascule conserve les ancres, le filtre actif, la position du
carrousel et les lecteurs vidéo. Les textes français restent dans leurs sources
actuelles ; leurs traductions anglaises sont dans `src/i18n/translations.js`.
Pour un nouveau projet, ajouter aussi son entrée dans `englishProjects`, en
conservant le même `id`. Les catégories gardent leurs identifiants français
pour filtrer les mêmes projets dans les deux langues. Les descriptions YouTube
anglaises sont conservées dans `public/youtube/en/` et se mettent à jour
manuellement après une modification de leur version française. Les PDF et les
vidéos restent dans leur langue d’origine.
Les filtres utilisent deux blobs SVG mobiles : vert profond pour la sélection,
sauge pour le survol ou le focus au clavier. Quatre grandes courbes arrondies
se déforment continuellement, même lorsque le pointeur reste immobile.
Les libellés utilisent Fraunces Variable, servie localement par
`@fontsource-variable/fraunces/wght.css`, avec une graisse 300 au repos.
Un seul texte reste visible : sa graisse s’interpole jusqu’à 700, sa taille
augmente et il s’incline progressivement de 10° à la sélection, en devenant beige.
L’inclinaison vient de `skewX` : les dessins romain et italique de Fraunces sont
distincts et ne proposent pas de transition continue entre eux.
Les boutons réservent la largeur du libellé agrandi pour éviter de déplacer
les autres catégories. Les contours changent
immédiatement à chaque catégorie, tandis que leur position glisse. Leur léger
mouvement s’arrête hors écran et respecte la réduction des animations.
À l’entrée du survol, le blob clair apparaît directement à sa nouvelle position ;
il glisse uniquement lorsqu’il est déjà visible sur une autre catégorie.
Les titres des projets utilisent Fraunces en graisse 700, avec des traits plus
solides et une taille légèrement augmentée, adaptée à l’écran.

Chaque projet est accessible directement avec une ancre, par exemple
`https://robusto.studio/#cataractor`. Le positionnement initial attend le rendu
des projets et le chargement des polices, avec l’espace prévu sous le header.
Si un changement d’ancre vise un projet masqué par le filtre actuel, le filtre
revient sur « Tous » avant le défilement. Les ancres reprennent les `id` des
projets dans `src/data/projects.js` ; les conserver pour les liens utilisés
dans le CV.

Les fonds des projets et les grands blocs sont reliés par des courbes SVG
asymétriques, fixes et sans animation. Trois contours alternent pour garder des
séparations souples. Une ligne courbe discrète sépare les cartes de même couleur,
et un liseré vert clair souligne l’entrée des « Projets divers ». Les couleurs
des transitions suivent les projets visibles lorsque les filtres changent.

Les liens de code GitHub vérifient l’accès public via `GET /repos/{owner}/{repo}`,
sans authentification. Le bouton reste visible et désactivé pendant la
vérification, puis s’active pour un dépôt public. Un 404/410 affiche « Indisponible
pour le moment » en rouge désaturé ; une erreur réseau, un délai dépassé ou une limite de
requêtes affiche « Vérification indisponible ».
Les résultats sont conservés quinze minutes dans la session du navigateur et
les requêtes simultanées sont partagées, notamment avec React Strict Mode et les
filtres. Les erreurs ne sont mises en cache qu’une minute, en mémoire.
GitHub ne distingue pas publiquement un dépôt privé d’un dépôt introuvable :
voir la [documentation GitHub](https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api).

Le header est composé de deux formes arrondies ancrées aux coins supérieurs de
l’écran : la marque à gauche et la navigation à droite. Les deux surfaces sauge
rejoignent les bords haut et latéraux ; seule leur courbe intérieure forme
une frontière avec la page. Les contours SVG utilisent des courbes de Bézier
avec une tangente commune : une vague large sous la marque et une courbe en S
sur le côté de la navigation, qui évoluent au scroll,
même une fois le header compact. Les coins restent fixes. Le logo et le sous-titre
apparaissent de part et d’autre d’un axe invisible commun.
Le header se resserre progressivement en descendant (88 → 68 px sur ordinateur,
96 → 76 px sur mobile) et se déploie en remontant. Les trois liens de navigation
sont disposés verticalement à droite, sur ordinateur et mobile. Sa hauteur initiale reste réservée
pour éviter de déplacer le contenu pendant le scroll. Les espaces entre les
formes laissent passer les clics vers la page. Les animations décoratives
respectent la préférence de réduction des mouvements.

### Mettre à jour les projets et les médias

Les fichiers fournis dans `assets/img/` et `assets/pdf/` sont importés dans
`src/data/projects.js` et inclus automatiquement dans le build. Le cadrage `logoFrame` retire uniquement
les marges transparentes à l’affichage ; les PNG originaux sont conservés. Les sections
Fastlane et Sudoku Solver sont ivoire, Awaken Memory est sauge et CATARACTOR
est vert profond pour faire ressortir leurs logos.

Le projet de typographie utilise le logo LaTeX dans `assets/img/latex-logo.svg`,
issu de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LaTeX_logo.svg).

Les manuels PDF sont associés à Fastlane, MétroGL et ChromAura, les rapports à Awaken
Memory (Anluda Games) et Sudoku Solver (Sudo Pacman), et `Projet_TYPO.pdf` à
l’étude typographique.
Les slides de Fastlane, MétroGL, MétroGL 2 et IVoK Signals sont accessibles par le bouton « Présentation ».
MétroGL 2 suit directement MétroGL dans « Synthèse d’image », avec la même teinte
sauge, une vidéo intégrée et une ancre dédiée `#metrogl-2`.

Chaque vidéo YouTube possède un bouton pour afficher puis replier sa description.
Les descriptions complètes sont synchronisées depuis les pages publiques YouTube
avant chaque build par `scripts/sync-youtube.mjs`, puis servies depuis
`public/youtube/<identifiant>.json`. Le clic charge uniquement le fichier de la
vidéo concernée ; le résultat est conservé en mémoire pour les réouvertures.
Les sauts de ligne sont préservés et les URL ouvrent un nouvel onglet.
`npm run sync:youtube` permet une actualisation manuelle. Les identifiants sont
lus directement dans `src/data/projects.js` ; conserver les `youtubeId` littéraux.
Si YouTube est temporairement inaccessible, le build garde les copies locales.
Pour construire hors connexion : `YOUTUBE_SYNC_OFFLINE=1 npm run build`.

Les PDF, y compris le CV, s’ouvrent dans une fenêtre de lecture au-dessus du site,
avec un lecteur intégré fondé sur [React-PDF](https://github.com/wojtekmaj/react-pdf)
et PDF.js. Les pages défilent directement sous une barre fine avec zoom, téléchargement
et fermeture. Le zoom va de 50 à 300 %, conserve la position de lecture et se
réinitialise en cliquant sur le pourcentage. Tant que le PDF est ouvert,
Ctrl + molette, Ctrl + / − et Ctrl + 0 pilotent aussi ce zoom (Cmd sur Mac).
Le zoom au trackpad et à la molette est continu, sans seuil, et conserve le point
sous le curseur. Les pages sont agrandies pendant le geste puis rendues à nouveau
à la bonne résolution à son arrêt. Les boutons et raccourcis clavier gardent des
paliers de 25 points ; le défilement normal reste disponible.
Le texte reste sélectionnable et
les liens du PDF fonctionnent. Seules les pages
proches de la zone visible sont rendues pour limiter la mémoire utilisée.
Le lecteur, son worker et ses ressources sont servis localement et chargés à
l’ouverture d’un PDF. La fermeture rend le focus au bouton qui a ouvert le document.

Pour ajouter d’autres contenus, importer les fichiers depuis `assets/`, ou les
déposer dans `public/projects/<identifiant>/`, puis renseigner :

- `logo` : chemin du logo, idéalement transparent ; sinon le lettrage provisoire reste visible.
- `sourceUrl` : URL du dépôt. Sans URL, le bouton est masqué ; `sourcePlanned: true` affiche « Code source à venir » uniquement pour les projets dont la publication est prévue.
- `reportUrl` : chemin du rapport PDF ; `reportLabel` permet d’afficher « Manuel » ; `reportPlanned: true` indique un rapport à venir.
- `slidesUrl` : PDF local ou lien externe de présentation, si une présentation doit être ajoutée.
- `documentUrl` : PDF d’un projet documentaire, comme l’étude typographique ; `documentPlanned: true` indique un document à venir.
- `media` : liste d’illustrations et/ou de vidéos YouTube. Les vidéos disponibles utilisent le lecteur `youtube.com/embed`, avec plein écran et format 16:9 responsive. `embedUrl` permet de reprendre l’URL exacte du code d’intégration fourni par YouTube. Une entrée `pending` peut annoncer une vidéo en préparation.
- `mediaKind: 'images'` : indique des illustrations à venir lorsque `media` est vide. Aucun faux résultat de projet n’est affiché.
- `mediaLayout: 'carousel'` : affiche les illustrations une par une, avec une navigation manuelle. Chaque image peut avoir une `caption` distincte de son texte alternatif `alt`.

```js
logo: '/projects/fastlane/logo.png',
tone: 'cream',
sourceUrl: 'https://github.com/…',
reportUrl: '/projects/fastlane/rapport.pdf',
media: [
  { type: 'image', src: '/projects/fastlane/apercu.webp', alt: 'Vue du moteur de rendu' },
  { type: 'youtube', youtubeId: 'IDENTIFIANT_VIDEO', alt: 'Démonstration de Fastlane Engine' },
],
```

Les dates et technologies non précisées sont laissées vides ou limitées aux
informations connues. Les tags sont réservés à la stack technique ; ne pas y
ajouter de mots-clés descriptifs généraux. Lucas précisera les technologies à
compléter après vérification dans les projets concernés.
Tiger utilise Bison et Flex. Le PBR et Awaken Memory ne proposent pas de code ; celui
d’IVoK Signals reste masqué tant que sa publication n’est pas décidée.

Le favicon SVG reprend le R italique du PNG Sofachrome existant, vectorisé
en vert profond sur un carré beige, avec les couleurs de la page.

Le CV servi par le site est `assets/pdf/cvLucas.pdf`, importé par Vite comme les
autres documents. Il contient le fond actualisé et les liens directs vers les
projets du portfolio. Son accroche indique uniquement la durée du stage et la
disponibilité. Les deux CV ciblés restent dans `exports/cv/`, avec les autres
fichiers de travail exclus du dépôt.
Les trois versions conservent les liens sur les logos EPITA et IMAGE ainsi que
sur le nom EPITA dans la rubrique des études.

## Développement local

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Déploiement

Le workflow `.github/workflows/deploy.yml` construit et publie le site sur GitHub
Pages à chaque push sur `main`.

Dans GitHub, sélectionner **Settings → Pages → Source → GitHub Actions**. Le
domaine personnalisé `robusto.studio` devra ensuite être ajouté dans ces mêmes
réglages, une fois le domaine actif chez OVH. La configuration DNS et HTTPS reste
à faire à ce moment-là.
