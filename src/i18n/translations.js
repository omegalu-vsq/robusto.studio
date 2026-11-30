export const english = {
  'Code source': 'Source code',
  'Vérification de l’accès…': 'Checking access…',
  'Indisponible pour le moment': 'Currently unavailable',
  'Vérification indisponible': 'Unable to check access',
  'Rapport PDF': 'Report',
  'Manuel': 'Manual',
  'Présentation': 'Slides',
  'Document PDF': 'Document',
  '{label} à venir': '{label} coming soon',
  'Voir la jaquette': 'View the cover',
  'Illustration précédente': 'Previous illustration',
  'Illustration suivante': 'Next illustration',
  'carrousel': 'carousel',
  'Illustrations de {name}': 'Illustrations for {name}',
  'Navigation des illustrations': 'Illustration navigation',
  'Choisir une illustration': 'Choose an illustration',
  'Afficher l’illustration {number} sur {total}': 'Show illustration {number} of {total}',
  'Illustrations du projet': 'Project illustrations',
  'À venir': 'Coming soon',
  'Technologies': 'Technologies',
  'Zoom du document': 'Document zoom',
  'Télécharger le document': 'Download the document',
  'Télécharger': 'Download',
  'Fermer l’aperçu': 'Close preview',
  'Fermer': 'Close',
  'Chargement du document…': 'Loading document…',
  'Chargement de la page…': 'Loading page…',
  'Cette page n’a pas pu être affichée.': 'This page could not be displayed.',
  'Impossible d’afficher ce document. Vous pouvez le télécharger avec le bouton en haut.': 'This document could not be displayed. You can download it using the button above.',
  'Dézoomer': 'Zoom out',
  'Zoomer': 'Zoom in',
  'Réinitialiser le zoom à 100 %': 'Reset zoom to 100%',
  'Document PDF : {title}': 'PDF document: {title}',
  'robusto.studio — accueil': 'robusto.studio — home',
  'Portfolio de Lucas Estrade': 'Lucas Estrade’s portfolio',
  'Navigation principale': 'Main navigation',
  'Projets': 'Projects',
  'À propos': 'About',
  'Contact': 'Contact',
  'Aller au contenu': 'Skip to content',
  'Projets.': 'Projects.',
  'Projets divers.': 'Other projects.',
  'Tous': 'All',
  'Synthèse d’image': 'Computer graphics',
  'Traitement & vision': 'Image processing & vision',
  'Jeu vidéo': 'Games',
  'Projets divers': 'Other projects',
  'Filtrer les projets par domaine': 'Filter projects by field',
  'EPITA — nouvel onglet': 'EPITA — opens in a new tab',
  'Majeure IMAGE — nouvel onglet': 'IMAGE major — opens in a new tab',
  'Majeure IMAGE': 'IMAGE major',
  'Élève ingénieur à EPITA · Majeure IMAGE': 'Engineering student at EPITA · IMAGE major',
  'Je suis actuellement à la recherche d’un stage de fin d’études de 6 mois à partir de février 2027 en ingénierie informatique, notamment en informatique graphique, traitement d’image et systèmes numériques, idéalement appliqués aux transports.': 'I am looking for a six-month final-year internship starting in February 2027 in computer engineering, particularly computer graphics, image processing and digital systems, ideally applied to transport.',
  'CV — Lucas Estrade': 'Résumé — Lucas Estrade',
  'Consulter mon CV': 'View my résumé',
  'Curieux de plusieurs aspects de l’informatique, je suis surtout intéressé par la synthèse et le traitement d’image. Cet intérêt est aussi porté par mon appétence pour les arts visuels tels que la création vidéo (notamment le cinéma), les jeux vidéo ou encore les logos.': 'I am curious about many areas of computing, with a particular interest in computer graphics and image processing. This interest also comes from my love of the visual arts, including video creation (especially cinema), video games and logos.',
  'Je suis également un grand passionné des transports en commun depuis mon enfance, notamment des bus dont je collectionne les maquettes, et des métros. En outre, j’aime beaucoup les sports de raquette, en particulier le tennis.': 'I have also been passionate about public transport since childhood, especially buses, whose scale models I collect, and metros. I also enjoy racket sports, particularly tennis.',
  'Stage de fin d’études · Février 2027': 'Final-year internship · February 2027',
  'Me contacter': 'Get in touch',
  'Retour en haut ↑': 'Back to top ↑',
  'Replier la description': 'Hide description',
  'Afficher la description YouTube': 'Show YouTube description',
  'Chargement de la description…': 'Loading description…',
  'Cette vidéo ne contient pas de description.': 'This video has no description.',
  'La description est indisponible pour le moment.': 'The description is currently unavailable.',
  'La consulter sur YouTube': 'Read it on YouTube',
  'Lucas Estrade — portfolio d’informatique visuelle. Synthèse d’image, moteurs de rendu, vision par ordinateur et expériences interactives.': 'Lucas Estrade — visual computing portfolio. Computer graphics, rendering engines, computer vision and interactive experiences.',
}

// Only text is overridden: IDs, links, media, dates and technical stacks stay shared.
export const englishProjects = {
  fastlane: {
    description: `Rendering engine developed in C++ to calculate and display so-called “pseudo-3D” roads.
      The engine can display bends, hills, decorative sprites and multiple sky/background layers, with scrolling speeds that can be adjusted according to the bends to create a parallax effect. Images and sprites can also be mapped onto the projected surface.

      The manual explains how to get started with the project, while the slides contain diagrams and the formulas used in the code.`,
    media: [
      { alt: 'Full demonstration', detail: 'Video in preparation' },
      { alt: 'Fastlane Engine — Nobody Here' },
    ],
  },
  metrogl: {
    description: `Recreation of a typical Paris metro station with its distinctive white bevelled tiles.
      The station is reconstructed and rendered in real time, with models made in Blender, OpenGL rendering and GLSL shaders.
      The rendering uses a Lambert–Phong lighting model.`,
    media: [{ alt: 'MétroGL demonstration' }],
  },
  'metrogl-2': {
    description: `Second version of MétroGL, with a redesigned lighting system: Lambert and Cook–Torrance GGX BRDFs,
      cylindrical light sources approximated using LTC, and added shadows.

      The track ballast is now subdivided and displaced using noise in tessellation shaders. Electrical arcs and a bloom effect
      on emissive elements complete the rendering.`,
    media: [{ alt: 'MétroGL 2 demonstration' }],
  },
  pbr: {
    name: 'Photorealistic renderer',
    description: 'PBR rendering engine with a Lambert diffuse BRDF, a Cook–Torrance GGX specular BRDF and image-based lighting (IBL).',
    media: [{ alt: 'Photorealistic renderer demonstration.' }],
  },
  raytracer: {
    description: 'Raytracer developed in C++ with a Lambert–Phong lighting model.',
    media: [{ alt: 'The jade sphere on the left has a high diffuse coefficient, while the blue sphere on the right has a high specular coefficient.' }],
  },
  chromaura: {
    description: `Interactive visual experience using a Kinect sensor, built with Godot in C#. The aim was to create an experience that was easy to use and configure for the school’s open days. The program detects users’ silhouettes and reconstructs them with animated glowing particles. Finger positions are also detected, allowing users to draw by raising a finger or trigger animations such as the heart or the gun.`,
    media: [{
      alt: 'ChromAura demonstration',
      note: 'Feel free to set the video quality to 1440p to reduce YouTube compression artefacts.',
    }],
  },
  'f3d-hackaton': {
    description: 'A collection of post-processing shaders developed for F3D during the IMAGE major hackathon at EPITA. The effects use the scene’s depth map.',
    media: [{ alt: 'F3D shader demonstration' }],
  },
  'ivok-signals': {
    description: `Road sign detection and recognition program developed in Python, then reimplemented in C++. It proposes candidate regions based on the colours and contours in the image, then extracts features including a HOG descriptor, an HSV histogram and several colour statistics. Two SVM models distinguish signs from the background, then identify their class.

      The slides include numerous illustrations of the masks used in the localisation stages, as well as more general information about the model.`,
    media: [
      ...Array.from({ length: 6 }, (_, position) => ({
        alt: `Road sign detection result — scene ${position + 1}.`,
        caption: 'Here, all ground-truth signs are correctly detected and classified by the model.',
      })),
      {
        alt: 'Final localisation candidates and sign rejected by the model.',
        caption: 'Bonus: this image shows all final localisation candidates, including one on the sign, but the model rejects that candidate.',
      },
    ],
  },
  cataractor: {
    description: `Medical assistance application for cataract detection using machine learning. Developed in React and TypeScript with a Python backend, it analyses retinal photographs using an SVM model trained on ODIR-5K. The interface lets users view image results and metrics, inspect the images, apply filters and take notes for each eye.`,
    media: [{ alt: 'Cataractor — EPITA IMAGE 2027' }],
  },
  'awaken-memory': {
    description: 'Turn-based 2D role-playing game, built with Unity and developed in C#.',
    cover: { alt: 'Awaken Memory cover parodying a Nintendo Switch game cover.' },
    media: [{ alt: 'Awaken Memory demonstration', detail: 'Video in preparation' }],
  },
  'sudoku-solver': {
    description: 'Automatic Sudoku solver with shape detection and a neural network, written in C.',
  },
  '42sh': {
    description: 'Shell written in C, including the design of a lexer, a parser and an abstract syntax tree (AST).',
  },
  tiger: {
    description: 'Tiger language compiler developed in C++ from an existing codebase, using Bison for parsing and Flex for lexical analysis.',
  },
  'ivok-editor': {
    description: 'Web IDE for people with tetraplegia, with speech recognition functionality.',
  },
  typo: {
    name: 'Typography study',
    description: 'Typography and page layout work in LaTeX.',
  },
}
