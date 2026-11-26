/**
 * SOURCE UNIQUE DE CONFIGURATION — ABYSSLINE 04 (ÉDITION FRANÇAISE)
 * ---------------------------------------------------------------------------
 * Tout se modifie ici sans toucher à la timeline, au rendu canvas ni au HUD :
 *  - Moteur vidéo ('frames' WebP progressif ou 'video' MP4)
 *  - Paliers de qualité (desktop / tablet / mobile)
 *  - Poste de conduite (moment natif de la vidéo ou média personnalisé)
 *  - Chapitres, horodatages exacts (0.00s–20.00s), textes, points forts,
 *    dossier complet en 3 sections, HUD, audio et quiz.
 */

export type TextSide = 'left' | 'right' | 'top-left';

export interface HotspotConfig {
  id: string;
  x: number; // pourcentage viewport (0-100)
  y: number; // pourcentage viewport (0-100)
  label: string;
  description: string;
}

export interface HighlightItem {
  tag: string;
  text: string;
}

export interface DossierBlock {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface DossierSection {
  id: string;
  tabLabel: string;
  title: string;
  blocks: DossierBlock[];
}

export interface ChapterConfig {
  id: string;
  index: number;
  label: string;
  stationCode: string;
  headline: string;
  subline?: string;
  body: string;
  fact?: string;
  hint?: string;
  /** Horodatages exacts dans la vidéo source complète (0.00 - 20.00 s) */
  videoStart: number;
  videoEnd: number;
  /** Hauteur de défilement relative en vh (pondérée par scrollMultiplier) */
  scrollVh: number;
  /** 0.0 (linéaire) à 0.75 (ralenti confortable au cœur du chapitre) */
  dwell: number;
  /** Positionnement desktop dans le tiers gauche ou droit (train jamais masqué) */
  textSide: TextSide;
  /** Alignement vertical desktop ('top' | 'mid' | 'bottom') */
  textVertical: 'top' | 'mid' | 'bottom';
  /** Centre de cadrage horizontal sur mobile portrait (0.0 .. 1.0) */
  focalX: number;
  depthRange: [number, number];
  pressureRange: [number, number];
  speedRange: [number, number];
  accent: string;
  sparkleFactor: number;
  posterFallback: string;
  hotspots: HotspotConfig[];
  highlights?: HighlightItem[];
  trainingSteps?: string[];
  compensationCard?: {
    title: string;
    salary: string;
    schedule: string;
    perks: string;
  };
  dossierSection?: number;
}

export interface TierSpec {
  id: 'desktop' | 'tablet' | 'mobile';
  frameCount: number;
  fps: number;
  width: number;
  height: number;
  pattern: string;
}

export interface CabMediaConfig {
  /** false = utilise directement le poste de conduite natif de la vidéo (sans doublon) */
  overrideVideo: boolean;
  type: 'image' | 'video';
  imageWebp: string;
  videoMp4?: string;
  alt: string;
  robotTip: string;
  hotspots: HotspotConfig[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { value: string; label: string }[];
  correctValue: string;
}

export interface SiteConfig {
  brand: {
    title: string;
    sector: string;
    skipLink: string;
  };
  playbackEngine: 'frames' | 'video';
  durationSec: number;
  /** Multiplicateur global de scrollVh (1.0 -> 2000vh, ~100vh/s) */
  scrollMultiplier: number;
  /** Facteur de lissage du scrub (0.08 - 0.12 recommandé) */
  scrubLerp: number;
  particleDensity: number;
  tiers: Record<'desktop' | 'tablet' | 'mobile', TierSpec>;
  videoSources: {
    conceptFilmMp4: string;
    conceptFilmPoster: string;
  };
  cutTimestamps: number[];
  cabMedia: CabMediaConfig;
  chapters: ChapterConfig[];
  dossierSections: DossierSection[];
  hud: {
    conceptButton: string;
    audioOff: string;
    audioOn: string;
    depthLabel: string;
    pressureLabel: string;
    throttleLabel: string;
    replayLabel: string;
    ctaPrimary: string;
    dossierButton: string;
  };
  audio: {
    enabledByDefault: boolean;
    oceanTrackUrl: string | null;
    masterGain: number;
  };
  recapFacts: { label: string; value: string }[];
  quizQuestions: QuizQuestion[];
}

export const SITE_CONFIG: SiteConfig = {
  brand: {
    title: 'ABYSSLINE',
    sector: 'SECTEUR 04',
    skipLink: 'Aller au récit du voyage',
  },

  playbackEngine: 'frames',
  durationSec: 20.0,
  scrollMultiplier: 1.0,
  scrubLerp: 0.1,
  particleDensity: 180,

  tiers: {
    desktop: {
      id: 'desktop',
      frameCount: 480,
      fps: 24,
      width: 1920,
      height: 1080,
      pattern: 'assets/frames/desktop/f_{index}.webp',
    },
    tablet: {
      id: 'tablet',
      frameCount: 400,
      fps: 20,
      width: 1280,
      height: 720,
      pattern: 'assets/frames/tablet/f_{index}.webp',
    },
    mobile: {
      id: 'mobile',
      frameCount: 320,
      fps: 16,
      width: 960,
      height: 540,
      pattern: 'assets/frames/mobile/f_{index}.webp',
    },
  },

  videoSources: {
    conceptFilmMp4: 'assets/video/abyssline-concept.mp4',
    conceptFilmPoster: 'assets/posters/ch0.webp',
  },

  cutTimestamps: [1.0, 1.95, 3.0, 5.0, 7.0, 9.25, 12.0, 16.25],

  cabMedia: {
    overrideVideo: false,
    type: 'image',
    imageWebp: 'assets/posters/ch3.webp',
    videoMp4: undefined,
    alt: 'Poste de conduite panoramique du train sous-marin avec robot assistant, console sonar et manette des gaz',
    robotTip: "Je surveille les capteurs avec l'IA. Vous gardez la décision face à l'imprévu.",
    hotspots: [
      {
        id: 'cab-hull',
        x: 20,
        y: 69,
        label: 'Inspection départ',
        description:
          "Avant tout mouvement : freins, portes, systèmes électriques, niveau d'énergie et état du tunnel sont vérifiés.",
      },
      {
        id: 'cab-pressure',
        x: 50,
        y: 72,
        label: 'Écrans & Pression',
        description:
          "Surveillance continue de la vitesse, de la pression de l'eau autour du tunnel, de l'énergie et d'éventuelles fuites.",
      },
      {
        id: 'cab-throttle',
        x: 78,
        y: 77,
        label: 'Urgence & Reprise',
        description:
          "Une machine suit des règles, l'humain s'adapte. En cas d'alerte : calme, ralentissement, plan de sécurité et guidage.",
      },
      {
        id: 'cab-sonar',
        x: 66,
        y: 44,
        label: 'Centre de contrôle',
        description:
          'Communication permanente avec le centre de contrôle à la surface pour confirmer itinéraire, tunnel et capteurs.',
      },
    ],
  },

  chapters: [
    {
      id: 'departure',
      index: 0,
      label: 'Le Métier',
      stationCode: 'STN-00',
      headline: 'Conducteur de train sous-marin',
      subline: "Un métier du futur, posé au fond de l'océan.",
      body: "Imagine un train à grande vitesse dans un tunnel étanche sous des tonnes d'eau, reliant des côtes en quelques minutes sans bateau ni avion.",
      hint: 'Défilez pour lancer le voyage',
      videoStart: 0.0,
      videoEnd: 1.0,
      scrollVh: 155,
      dwell: 0.35,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.44,
      depthRange: [0, 18],
      pressureRange: [1.0, 2.8],
      speedRange: [0, 68],
      accent: '#22d3ee',
      sparkleFactor: 0.0,
      posterFallback: 'assets/posters/ch0.webp',
      hotspots: [],
    },
    {
      id: 'reef',
      index: 1,
      label: '3 Professions',
      stationCode: 'MRK-01',
      headline: 'Trois métiers en un',
      body: 'Le conducteur conduit, surveille et protège un train qui relie îles, côtes et pays sous la mer.',
      highlights: [
        { tag: 'Train', text: 'Gère rails, horaires, arrêts et passagers' },
        { tag: 'Sous-marin', text: 'Travaille en espace clos, sécurité stricte' },
        { tag: 'Pilote', text: 'Surveille capteurs et reprend les commandes' },
      ],
      fact: 'Trajet : quelques minutes · Énergie : 100 % électrique',
      videoStart: 1.0,
      videoEnd: 1.95,
      scrollVh: 155,
      dwell: 0.38,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.44,
      depthRange: [18, 46],
      pressureRange: [2.8, 5.6],
      speedRange: [68, 124],
      accent: '#2dd4bf',
      sparkleFactor: 0.06,
      posterFallback: 'assets/posters/ch1.webp',
      hotspots: [],
    },
    {
      id: 'kelp-skyline',
      index: 2,
      label: 'Pourquoi demain ?',
      stationCode: 'MRK-02',
      headline: 'Rapide, propre, hors météo',
      body: "L'électricité remplace les avions et bateaux polluants. À l'abri dans son tunnel, le train roule par tempête, vagues ou brouillard.",
      fact: 'Déjà amorcé : le tunnel sous la Manche (France–Angleterre)',
      videoStart: 1.95,
      videoEnd: 3.0,
      scrollVh: 165,
      dwell: 0.46,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.5,
      depthRange: [46, 84],
      pressureRange: [5.6, 9.4],
      speedRange: [124, 152],
      accent: '#34d399',
      sparkleFactor: 0.1,
      posterFallback: 'assets/posters/ch2.webp',
      hotspots: [],
      dossierSection: 0,
    },
    {
      id: 'cab',
      index: 3,
      label: 'Humain & IA',
      stationCode: 'POV-03',
      headline: 'Entre humain et machine',
      body: "L'intelligence artificielle automatise la conduite, mais un humain formé reste indispensable pour surveiller, décider et s'adapter à l'imprévu.",
      fact: 'Lien continu avec le centre de contrôle à la surface',
      videoStart: 3.0,
      videoEnd: 5.0,
      scrollVh: 260,
      dwell: 0.56,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.5,
      depthRange: [84, 136],
      pressureRange: [9.4, 14.6],
      speedRange: [152, 166],
      accent: '#38bdf8',
      sparkleFactor: 0.12,
      posterFallback: 'assets/posters/ch3.webp',
      hotspots: [],
    },
    {
      id: 'sunken-arch',
      index: 4,
      label: 'Le Quotidien',
      stationCode: 'STN-04',
      headline: 'Vérifier, surveiller, réagir',
      body: "Aucun détail n'est petit sous la mer : inspection complète avant départ, attention constante sur les écrans et gestes d'urgence répétés cent fois.",
      fact: "En cas de fuite : calme, alerte surface, arrêt et guidage",
      videoStart: 5.0,
      videoEnd: 7.0,
      scrollVh: 250,
      dwell: 0.54,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.5,
      depthRange: [136, 232],
      pressureRange: [14.6, 24.2],
      speedRange: [166, 142],
      accent: '#fbbf24',
      sparkleFactor: 0.24,
      posterFallback: 'assets/posters/ch4.webp',
      hotspots: [],
      trainingSteps: ['Inspection', 'Surveillance', 'Urgence & Rapport'],
      dossierSection: 1,
    },
    {
      id: 'glow-zone',
      index: 5,
      label: 'Compétences',
      stationCode: 'TRN-05',
      headline: 'Sang-froid sous 380 mètres',
      body: "Comprendre électronique et mécanique, décider en quelques secondes, communiquer en équipe et rester à l'aise dans un espace clos.",
      videoStart: 7.0,
      videoEnd: 9.25,
      scrollVh: 270,
      dwell: 0.55,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.5,
      depthRange: [232, 380],
      pressureRange: [24.2, 38.0],
      speedRange: [142, 162],
      accent: '#f472b6',
      sparkleFactor: 1.0,
      posterFallback: 'assets/posters/ch5.webp',
      hotspots: [],
      compensationCard: {
        title: 'Formation & Exigences',
        salary: 'Études techniques / ingénieur (électronique, mécanique, auto)',
        schedule: 'Centaines d’heures sur simulateur + secours & sauvetage',
        perks: 'Contrôles médicaux et physiques réguliers',
      },
    },
    {
      id: 'dome-approach',
      index: 6,
      label: 'Avantages',
      stationCode: 'STN-06',
      headline: 'Les atouts du métier',
      body: 'Un poste rare, technique et utile au cœur des transports de demain.',
      highlights: [
        { tag: 'Salaire élevé', text: 'Métier rare, spécialisé et recherché' },
        { tag: 'Tech de pointe', text: 'IA, automatisation et capteurs avancés' },
        { tag: 'Décor unique', text: "Voir l'océan comme presque personne" },
        { tag: 'Écologie', text: 'Remplace avions et bateaux polluants' },
        { tag: 'Utilité', text: 'Mener des centaines de passagers à bon port' },
      ],
      videoStart: 9.25,
      videoEnd: 12.0,
      scrollVh: 230,
      dwell: 0.48,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.42,
      depthRange: [380, 128],
      pressureRange: [38.0, 13.8],
      speedRange: [162, 62],
      accent: '#22d3ee',
      sparkleFactor: 0.28,
      posterFallback: 'assets/posters/ch6.webp',
      hotspots: [],
    },
    {
      id: 'platform',
      index: 7,
      label: 'Difficultés',
      stationCode: 'STN-07',
      headline: 'Des défis à la hauteur',
      body: "À quai (0 km/h), le conducteur rédige son rapport et passe le relais — conscient des exigences du poste.",
      highlights: [
        { tag: 'Pression', text: "Force énorme de l'eau sur le tunnel" },
        { tag: 'Incidents', text: 'Anticiper fuites et pannes techniques' },
        { tag: 'Espace clos', text: 'Sans lumière du jour ni horizon' },
        { tag: 'Responsabilité', text: 'La sécurité de tous les passagers' },
        { tag: 'Formation', text: 'Longues études et contrôles continus' },
      ],
      videoStart: 12.0,
      videoEnd: 16.25,
      scrollVh: 265,
      dwell: 0.52,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.46,
      depthRange: [128, 48],
      pressureRange: [13.8, 5.8],
      speedRange: [62, 0],
      accent: '#38bdf8',
      sparkleFactor: 0.1,
      posterFallback: 'assets/posters/ch7.webp',
      hotspots: [],
      dossierSection: 2,
    },
    {
      id: 'arrival',
      index: 8,
      label: 'Conclusion',
      stationCode: 'STN-08',
      headline: 'Ce métier est-il fait pour toi ?',
      body: "Voler en avion semblait fou il y a un siècle. Demain, quelqu'un prendra les commandes sous l'océan — peut-être toi.",
      fact: 'Pour ceux qui aiment la tech, le calme, l’équipe et les défis',
      videoStart: 16.25,
      videoEnd: 20.0,
      scrollVh: 250,
      dwell: 0.44,
      textSide: 'right',
      textVertical: 'top',
      focalX: 0.5,
      depthRange: [48, 28],
      pressureRange: [5.8, 3.8],
      speedRange: [0, 148],
      accent: '#fbbf24',
      sparkleFactor: 0.16,
      posterFallback: 'assets/posters/ch8.webp',
      hotspots: [],
    },
  ],

  dossierSections: [
    {
      id: 'sec-metier',
      tabLabel: '1. Le métier',
      title: 'Section 1 : Le métier — Conducteur de train sous-marin : un métier du futur',
      blocks: [
        {
          paragraphs: [
            "Imagine un train à grande vitesse qui roule dans un tunnel étanche posé au fond de l'océan. Autour de lui, des tonnes d'eau. À l'intérieur, des passagers qui traversent la mer en quelques minutes, sans bateau et sans avion. À l'avant, une personne aux commandes : le conducteur de train sous-marin.",
          ],
        },
        {
          heading: 'En quoi consiste ce métier ?',
          paragraphs: [
            'Le conducteur de train sous-marin conduit, surveille et protège un train qui circule dans un tunnel sous la mer. Ce train relie des îles, des côtes et même des pays entre eux. Un trajet qui prend plusieurs heures en bateau peut se faire en quelques minutes.',
            "C'est un métier qui combine trois professions :",
          ],
          bullets: [
            'Conducteur de train : il gère un véhicule sur rails, avec ses horaires, ses arrêts et ses passagers.',
            "Membre d'équipage de sous-marin : il travaille sous l'eau, dans un espace fermé, avec des procédures de sécurité strictes.",
            'Pilote : il surveille des écrans, des capteurs et des systèmes très avancés, et reste prêt à reprendre les commandes à tout moment.',
          ],
        },
        {
          heading: 'Pourquoi ce métier existera-t-il ?',
          paragraphs: [
            "Le monde a besoin d'aller plus vite. Les villes grandissent, les échanges entre pays augmentent et les gens veulent voyager rapidement. Relier deux côtes séparées par la mer en quelques minutes changerait la vie de millions de personnes.",
            "Le transport doit devenir plus propre. Les avions et les bateaux consomment beaucoup d'énergie et polluent. Un train sous-marin fonctionnerait à l'électricité et pourrait réduire fortement la pollution liée aux traversées maritimes.",
            "Sous l'eau, la météo compte beaucoup moins. Les tempêtes, les grosses vagues et le brouillard bloquent souvent les bateaux et les avions. Dans un tunnel protégé, le train peut circuler en toute saison.",
          ],
        },
        {
          heading: "Une idée qui n'est pas totalement de la science-fiction",
          paragraphs: [
            "Les tunnels sous la mer existent déjà. Le tunnel sous la Manche, entre la France et l'Angleterre, transporte des millions de voyageurs chaque année. Le train sous-marin du futur serait une version plus longue, plus rapide et plus technologique de ce qui existe déjà.",
          ],
        },
        {
          heading: 'Un métier entre humain et machine',
          paragraphs: [
            "Les trains du futur seront très automatisés, et l'intelligence artificielle fera une grande partie du travail de conduite. Pourtant, une personne formée restera indispensable. Elle surveille, décide et agit quand une situation sort de l'ordinaire. Une machine suit des règles, mais un humain peut s'adapter à une situation que personne n'avait prévue.",
          ],
        },
        {
          heading: 'Le métier en chiffres et en idées',
          bullets: [
            "Durée d'un trajet : quelques minutes au lieu de plusieurs heures",
            'Vitesse : plusieurs centaines de kilomètres par heure',
            'Énergie : 100 % électrique',
            "Lieu de travail : le fond de l'océan",
            'Équipe : le conducteur travaille toujours en lien avec un centre de contrôle à la surface',
          ],
        },
        {
          heading: 'À retenir',
          paragraphs: [
            "Le conducteur de train sous-marin conduit un train dans un tunnel au fond de la mer. Il relie des lieux éloignés en quelques minutes. Son métier répond à trois grands besoins : la rapidité, l'écologie et la sécurité. C'est un travail rare, technique et plein de responsabilités, dans un décor que presque personne ne connaît.",
          ],
        },
      ],
    },
    {
      id: 'sec-quotidien',
      tabLabel: '2. Quotidien & formation',
      title: 'Section 2 : Le quotidien, les compétences et la formation',
      blocks: [
        {
          heading: "Une journée dans la peau d'un conducteur de train sous-marin",
          paragraphs: [
            "La journée d'un conducteur repose sur trois mots : vérifier, surveiller, réagir. Au fond de la mer, aucun détail n'est petit.",
          ],
        },
        {
          heading: "Avant le départ : l'inspection",
          paragraphs: ['Tout commence avant que le train ne bouge. Au début de son service, le conducteur vérifie :'],
          bullets: [
            'les freins, les portes et les systèmes électriques',
            "le niveau d'énergie du train",
            "l'état du tunnel, grâce aux rapports techniques et aux capteurs",
          ],
        },
        {
          paragraphs: ["Sous l'eau, on ne peut pas découvrir un problème en plein trajet. Tout doit être contrôlé avant."],
          heading: 'Le contact avec le centre de contrôle',
          bullets: [
            "À la surface, un centre de contrôle surveille tout le réseau. Avant chaque trajet, le conducteur confirme avec lui l'itinéraire, les conditions du tunnel et les capteurs. Pendant le voyage, cette communication ne s'arrête jamais.",
          ],
        },
        {
          heading: 'Pendant le trajet : la surveillance',
          paragraphs: [
            'Le conducteur démarre le train et le fait avancer en douceur. Une grande partie de la conduite est automatique, mais il garde toute son attention sur ses écrans :',
          ],
          bullets: [
            'la vitesse du train',
            "la pression de l'eau autour du tunnel",
            'les fuites éventuelles',
            "le niveau d'énergie",
          ],
        },
        {
          paragraphs: ['Si un voyant change de couleur, il doit réagir immédiatement.'],
          heading: "En cas d'urgence",
          bullets: [
            'rester calme',
            'prévenir le centre de contrôle',
            'ralentir ou arrêter le train si nécessaire',
            'suivre le plan de sécurité',
            'guider les passagers vers les zones de protection',
          ],
        },
        {
          paragraphs: [
            "Dans ces moments, chaque seconde compte, et chaque geste a été répété des centaines de fois à l'entraînement.",
          ],
          heading: "À l'arrivée : le rapport",
          bullets: [
            "Une fois le train arrivé, le conducteur rédige un rapport. Il note tout ce qui s'est passé et signale le moindre détail inhabituel. Puis il passe le train à l'équipe suivante.",
          ],
        },
        {
          heading: 'Les compétences nécessaires',
          bullets: [
            "Les connaissances techniques : comprendre l'électronique, la mécanique et les systèmes automatisés pour réagir correctement.",
            "Le sang-froid : sous des millions de litres d'eau, rester calme même quand une alarme sonne.",
            'La rapidité de décision : analyser la situation, choisir la bonne solution et agir en quelques secondes.',
            "Le travail d'équipe : communiquer de façon claire et courte avec ingénieurs, techniciens et centre de contrôle.",
            "L'aisance dans les espaces fermés : ni fenêtre sur le ciel ni grand air ; ce métier ne convient pas aux personnes claustrophobes.",
          ],
        },
        {
          heading: 'Comment devenir conducteur de train sous-marin ?',
          bullets: [
            "Des études techniques ou d'ingénieur : électronique, mécanique, automatisation ou transport.",
            'Une formation sur simulateur : des centaines d’heures sur une copie exacte du train, avec toutes sortes de pannes simulées.',
            'Des formations de secours et de sauvetage, comme celles des pompiers ou des équipages de sous-marins.',
            'Des contrôles médicaux et physiques réguliers, car la sécurité passe avant tout.',
          ],
        },
        {
          heading: 'À retenir',
          paragraphs: [
            "Une journée de conducteur, c'est de l'inspection, de la surveillance et de la réaction rapide. Il faut être technique, calme, rapide et solide en équipe. La formation est longue et exigeante, à la hauteur des responsabilités.",
          ],
        },
      ],
    },
    {
      id: 'sec-bilan',
      tabLabel: '3. Avantages & défis',
      title: 'Section 3 : Les avantages, les difficultés et la conclusion',
      blocks: [
        {
          paragraphs: [
            "Comme tous les métiers, celui de conducteur de train sous-marin a de grands avantages et de vraies difficultés. Voici les deux côtés, pour te faire ta propre idée.",
          ],
        },
        {
          heading: 'Les avantages',
          bullets: [
            'Un salaire élevé : métier rare, très spécialisé et à grande responsabilité.',
            "Une technologie de pointe : intelligence artificielle, automatisation et capteurs ultra-modernes au quotidien.",
            "Un point de vue unique : travailler au fond de l'océan et voir la mer d'une manière exceptionnelle.",
            'Un impact positif : un train 100 % électrique qui remplace des avions et bateaux polluants.',
            'Un travail utile : mener chaque jour des centaines de passagers à bon port.',
          ],
        },
        {
          heading: 'Les difficultés',
          bullets: [
            "Une pression énorme : l'eau exerce une force considérable sur le tunnel.",
            'Le risque de fuites et de pannes : même avec les meilleures technologies, le conducteur doit toujours être prêt.',
            'Un environnement fermé : journées sans lumière du jour ni horizon, fatigantes physiquement et mentalement.',
            'Une immense responsabilité : la vie des passagers dépend en partie de ses décisions.',
            'Une formation exigeante : longues études, centaines d’heures de simulateur et contrôles réguliers.',
          ],
        },
        {
          heading: 'Alors, ce métier est-il fait pour toi ?',
          paragraphs: ['Il convient à ceux qui aiment :'],
          bullets: [
            'la technologie et les machines',
            'les défis et les situations où il faut rester calme',
            'le travail en équipe',
            "les métiers où l'on a une vraie responsabilité",
          ],
        },
        {
          paragraphs: [
            'Il convient moins à ceux qui supportent mal les espaces fermés ou le stress, ou qui préfèrent un travail sans responsabilité importante.',
          ],
          heading: 'Le futur du métier & Conclusion',
          bullets: [
            "Il y a un peu plus d'un siècle, voler en avion paraissait tout aussi impossible. Chaque grande invention a commencé comme une idée folle.",
            'Le conducteur de train sous-marin conduit les transports de demain. Son métier est exigeant, mais offre un salaire élevé, un travail utile et un décor unique. Peut-être que l’un d’entre nous sera le premier à prendre les commandes.',
          ],
        },
      ],
    },
  ],

  hud: {
    conceptButton: 'Film Complet',
    audioOff: 'Audio Océan : Off',
    audioOn: 'Audio Océan : On',
    depthLabel: 'PROFONDEUR',
    pressureLabel: 'PRESSION',
    throttleLabel: 'VITESSE',
    replayLabel: 'Rejouer le voyage',
    ctaPrimary: 'Faire le quiz métier',
    dossierButton: 'Lire le dossier complet',
  },

  audio: {
    enabledByDefault: false,
    oceanTrackUrl: null,
    masterGain: 0.28,
  },

  recapFacts: [
    { label: 'Trajet', value: 'Quelques minutes' },
    { label: 'Énergie', value: '100 % électrique' },
    { label: 'Formation', value: 'Ingénieur + simulateur' },
    { label: 'Atouts', value: 'Salaire élevé & décor unique' },
  ],

  quizQuestions: [
    {
      id: 'q1',
      prompt: "1. Pourquoi un conducteur humain reste-t-il indispensable malgré l'intelligence artificielle ?",
      options: [
        { value: 'none', label: 'Uniquement pour accueillir les passagers à quai' },
        { value: 'adapt', label: "Pour surveiller, décider et s'adapter à une situation imprévue" },
      ],
      correctValue: 'adapt',
    },
    {
      id: 'q2',
      prompt: "2. Sur quels trois mots repose la journée d'un conducteur de train sous-marin ?",
      options: [
        { value: 'triad', label: 'Vérifier, surveiller, réagir' },
        { value: 'fast', label: 'Accélérer, ignorer, arriver' },
      ],
      correctValue: 'triad',
    },
    {
      id: 'q3',
      prompt: '3. Que comprend la formation pour devenir conducteur de train sous-marin ?',
      options: [
        { value: 'short', label: 'Une semaine de conduite sur voie classique' },
        { value: 'sim', label: 'Études techniques, centaines d’heures de simulateur, secours et contrôles médicaux' },
      ],
      correctValue: 'sim',
    },
  ],
};
