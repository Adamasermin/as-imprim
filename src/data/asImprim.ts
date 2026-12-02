export interface ServicePillar {
  id: string;
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  accent: "cyan" | "magenta" | "yellow" | "ink";
}

export interface ClientSegment {
  id: string;
  badge: string;
  title: string;
  summary: string;
  painPoint: string;
  ourAnswer: string;
  deliverables: string[];
}

export interface EquipmentItem {
  id: string;
  category: "Imprimante" | "Finition" | "Consommable";
  name: string;
  tagline: string;
  specs: string[];
  included: string;
  targetUser: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: "Grand Format" | "UV-DTF" | "DTF Textile" | "Conception Graphique";
  clientType: "Entreprise" | "ONG" | "Sous-traitant" | "Particulier";
  challenge: string;
  solution: string;
  colorSpec: string;
  accent: "cyan" | "magenta" | "yellow" | "ink";
}

export const SITE_META = {
  name: "A.S IMPRIM",
  tagline: "Impression de précision, fidélité couleur & solutions matérielles",
  email: "serminadama2@gmail.com",
  phone: "+223 91 84 80 51",
  whatsapp: "https://wa.me/22391848051",
  address: "Bamako, Mali — Sur rendez-vous & livraison nationale",
  hours: "Lun – Sam : 08h30 – 20h00",
};

export const SERVICES: ServicePillar[] = [
  {
    id: "grand-format",
    slug: "grand-format",
    tag: "01 · Signalétique & PLV",
    title: "Impression Grand Format",
    subtitle: "Visibilité extérieure et intérieure haute tenue, fidèle à votre charte.",
    description:
      "Bâches, vinyles adhésifs, enseignes, habillage de vitrines et supports d'exposition. Chaque tirage est calibré sur profil ICC dédié pour éviter toute dérive colorimétrique entre votre écran et le terrain.",
    highlights: [
      "Encres résistantes aux UV et intempéries extérieures",
      "Découpe numérique précise à la forme (plotter)",
      "Finitions professionnelles : œillets, ourlets, lamination mate/brillante",
    ],
    applications: [
      "Bâches & kakémonos événementiels",
      "Roll-ups & stands d'exposition",
      "Vinyles vitrines & marquage véhicules",
      "Panneaux rigides Forex, Dibond & Plexiglas",
    ],
    specs: [
      { label: "Laize max", value: "Jusqu'à 3,20 m" },
      { label: "Résolution", value: "Jusqu'à 1440 dpi" },
      { label: "Calibration", value: "Profils ICC / CMJN" },
    ],
    accent: "cyan",
  },
  {
    id: "uv-dtf",
    slug: "uv-dtf",
    tag: "02 · Objets & Packaging",
    title: "Transfert UV-DTF",
    subtitle: "Marquage relief haute brillance sur supports rigides et surfaces complexes.",
    description:
      "L'UV-DTF permet de personnaliser directement verre, métal, bois, cuir, plastique ou céramique sans presse à chaud. Idéal pour le branding de coffrets, gourdes, trophées et séries promotionnelles premium.",
    highlights: [
      "Rendu vernis sélectif 3D avec blanc couvrant haute densité",
      "Adhésion durable, résistante aux rayures et à l'eau",
      "Pose à froid ultra-simple sur surfaces planes ou courbes",
    ],
    applications: [
      "Gourdes, mugs, flacons & verres",
      "Coffrets packaging & étiquettes de luxe",
      "Trophées, plaques signalétiques & goodies",
      "Personnalisation de matériel électronique",
    ],
    specs: [
      { label: "Couches", value: "CMJN + Blanc + Vernis" },
      { label: "Résistance", value: "Anti-rayures & UV" },
      { label: "Tirage", value: "À l'unité ou au mètre" },
    ],
    accent: "magenta",
  },
  {
    id: "dtf",
    slug: "dtf",
    tag: "03 · Marquage Textile",
    title: "DTF Textile Haute Définition",
    subtitle: "Couleurs éclatantes, toucher souple et tenue durable sur tous textiles.",
    description:
      "Parfait pour les marques de vêtements, uniformes d'entreprise, campagnes associatives et sous-traitants. Nos transferts DTF offrent une finesse de détail irréprochable.",
    highlights: [
      "Compatible coton, polyester, mélanges, denim et nylon",
      "Finesse extrême : micro-typographies et dégradés complexes",
      "Vente en planches prêtes à presser pour ateliers partenaires",
    ],
    applications: [
      "T-shirts, polos & sweats d'équipe",
      "Gilets et tenues de mission ONG",
      "Tote-bags, casquettes & bagagerie",
      "Production au mètre linéaire pour sous-traitants",
    ],
    specs: [
      { label: "Tenue lavage", value: "40°C – 60°C (retourné)" },
      { label: "Largeur film", value: "30 cm / 60 cm" },
      { label: "Temp. presse", value: "180°C · 12 sec" },
    ],
    accent: "yellow",
  },
  {
    id: "conception-graphique",
    slug: "conception-graphique",
    tag: "04 · Studio & Prépresse",
    title: "Conception Graphique & Accompagnement",
    subtitle: "De l'idée brute au fichier technique prêt pour une impression sans défaut.",
    description:
      "Un mauvais fichier gâche la meilleure machine. Notre studio traduit vos intentions en créations percutantes et vérifie systématiquement la colorimétrie, les fonds perdus et la lisibilité avant production.",
    highlights: [
      "Audit et correction technique des fichiers clients",
      "Création d'identités visuelles, logos et chartes graphiques",
      "Mise en page brochures, rapports annuels ONG & catalogues",
    ],
    applications: [
      "Identité visuelle & refonte de logo",
      "Supports institutionnels & rapports d'activité",
      "Packaging, étiquettes & maquettes 3D",
      "Vectorisation et préparation prépresse",
    ],
    specs: [
      { label: "Contrôle", value: "Fonds perdus & 300 dpi" },
      { label: "Validation", value: "BAT numérique / physique" },
      { label: "Format livré", value: "PDF/X, AI, SVG, PNG" },
    ],
    accent: "ink",
  },
];

export const SEGMENTS: ClientSegment[] = [
  {
    id: "entreprises",
    badge: "B2B · Corporate",
    title: "Entreprises & Marques",
    summary: "Valorisez votre image sur chaque point de contact avec une cohérence de marque stricte.",
    painPoint: "Couleurs incohérentes entre vos enseignes, brochures et vêtements d'équipe.",
    ourAnswer: "Un référentiel colorimétrique unifié et des finitions durables adaptées à votre image.",
    deliverables: ["Signalétique & vitrines", "Tenues corporate DTF", "Goodies & coffrets UV-DTF"],
  },
  {
    id: "ong",
    badge: "Institutionnel",
    title: "ONG & Projets de Développement",
    summary: "Des supports de terrain lisibles, robustes et livrés dans les délais de vos campagnes.",
    painPoint: "Besoins multi-supports urgents avec respect rigoureux des chartes bailleurs.",
    ourAnswer: "Accompagnement réactif de la mise en page au colisage multi-sites, au meilleur ratio coût/impact.",
    deliverables: ["Gilets & tee-shirts de sensibilisation", "Bâches & banderoles terrain", "Rapports & kits de formation"],
  },
  {
    id: "sous-traitants",
    badge: "Partenaires Atelier",
    title: "Sous-traitants & Revendeurs",
    summary: "Externalisez vos impressions DTF, UV-DTF ou grand format en toute confidentialité.",
    painPoint: "Pics de charge, pannes machine ou coûts d'encre réduisant vos marges.",
    ourAnswer: "Tarifs dégressifs au mètre linéaire, marque blanche garantie et qualité constante reproductible.",
    deliverables: ["Rouleaux DTF & UV-DTF prêts à poser", "Tirages marque blanche", "Délais J+1 / J+2 prioritaires"],
  },
  {
    id: "particuliers",
    badge: "Sur Mesure",
    title: "Particuliers & Créateurs",
    summary: "Pas besoin d'être graphiste : nous transformons votre idée en réalisation concrète.",
    painPoint: "Fichiers inadaptés ou peur d'un résultat flou et aux couleurs ternes.",
    ourAnswer: "Conseil humain, ajustement graphique avant tirage et validation visuelle avant lancement.",
    deliverables: ["Cadeaux & objets UV-DTF", "Textiles personnalisés", "Événements privés & mariages"],
  },
];

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: "dtf-pro-60",
    category: "Imprimante",
    name: "Système DTF Pro 60 cm (Double Tête XP600 / i3200)",
    tagline: "Ligne complète impression + poudrage + séchage automatique pour production textile soutenue.",
    specs: [
      "Laize utile : 60 cm · Configuration CMJN + 2x Blanc",
      "Circulation d'encre blanche anti-sédimentation",
      "Secoueur de poudre TPU et four tunnel intégrés",
    ],
    included: "Installation sur site, profilage ICC initial, formation opérateur & démarrage encres inclus.",
    targetUser: "Ateliers de marquage textile & marques en croissance",
  },
  {
    id: "uv-dtf-a3",
    category: "Imprimante",
    name: "Imprimante UV-DTF Roll-to-Roll A3+ / 60 cm",
    tagline: "Transferts UV haute brillance avec laminateur intégré pour marquage multi-supports.",
    specs: [
      "Triple couche simultanée : Blanc + Couleur + Vernis",
      "Lamination film A/B en ligne sans bulles",
      "Système de refroidissement LED-UV longue durée",
    ],
    included: "Calibrage couleur A.S IMPRIM, guide d'entretien préventif & support technique prioritaire.",
    targetUser: "Agences de goodies, imprimeurs & personnalisation objets",
  },
  {
    id: "presse-pneumatique",
    category: "Finition",
    name: "Presse à Chaud Double Plateau Semi-Auto / Pneumatique",
    tagline: "Pression homogène et température stabilisée au degré près pour vos transferts DTF.",
    specs: [
      "Plateaux 40×50 cm interchangeables à glissière",
      "Contrôle digital temps / température PID",
      "Ouverture automatique réduisant la fatigue opérateur",
    ],
    included: "Paramétrage des courbes par type de tissu & formation prise en main.",
    targetUser: "Ateliers DTF, boutiques de personnalisation",
  },
  {
    id: "consommables-certifies",
    category: "Consommable",
    name: "Consommables Calibrés : Encres, Films PET & Poudres TPU",
    tagline: "Lots testés quotidiennement dans notre propre atelier pour garantir zéro buse bouchée.",
    specs: [
      "Encres DTF & UV haute densité chromatique",
      "Films PET pelage à chaud ou à froid haute stabilité",
      "Poudres TPU fines anti-remontée de colle",
    ],
    included: "Profils ICC fournis gratuitement avec nos encres pour préserver votre fidélité couleur.",
    targetUser: "Tous utilisateurs d'équipements DTF / UV-DTF",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "campagne-ong-sante",
    title: "Kit de visibilité terrain multi-régions",
    category: "DTF Textile",
    clientType: "ONG",
    challenge:
      "Produire 450 tee-shirts et 120 gilets avec logo institutionnel sans dérive.",
    solution:
      "Normalisation vectorielle du logo, profilage CMJN dédié sur textile sombre et pose DTF haute opacité.",
    colorSpec: "Delta-E < 2,0 · Blanc haute opacité",
    accent: "cyan",
  },
  {
    id: "coffrets-gourdes-corporate",
    title: "Série de coffrets cadeaux & gourdes isothermes",
    category: "UV-DTF",
    clientType: "Entreprise",
    challenge:
      "Marquer des surfaces métalliques courbes et des coffrets carton texturés avec un rendu relief brillant.",
    solution:
      "Impression UV-DTF triple couche avec vernis sélectif sélectif sur les lettres et contrôle d'adhérence.",
    colorSpec: "Vernis 3D sélectif · Résistance rayures",
    accent: "magenta",
  },
  {
    id: "habillage-vitrine-showroom",
    title: "Habillage vitrine & totem grand format",
    category: "Grand Format",
    clientType: "Entreprise",
    challenge:
      "Transformer une façade vitrée exposée plein soleil tout en conservant la luminosité intérieure.",
    solution:
      "Vinyle microperforé et lettrage découpe masse haute durabilité.",
    colorSpec: "1440 dpi · Lamination UV anti-décoloration",
    accent: "yellow",
  },
  {
    id: "sous-traitance-createur",
    title: "Production DTF au mètre pour atelier partenaire",
    category: "DTF Textile",
    clientType: "Sous-traitant",
    challenge:
      "Absorber un pic de commande de 80 mètres linéaires de transferts prêts à presser.",
    solution:
      "Amalgame optimisé des visuels, contrôle automatique des aplats blancs et livraison en rouleaux.",
    colorSpec: "Amalgame optimisé · Zéro perte matière",
    accent: "ink",
  },
  {
    id: "identite-marque-cosmetique",
    title: "Identité visuelle & étiquettes UV-DTF cosmétique",
    category: "Conception Graphique",
    clientType: "Particulier",
    challenge:
      "Accompagner une jeune marque de soins naturels n'ayant qu'une esquisse papier vers un packaging premium.",
    solution:
      "Création du logo, charte colorimétrique, maquettes de flacons et impression de stickers UV-DTF résistants à l'eau.",
    colorSpec: "BAT validé sur flacon réel avant série",
    accent: "magenta",
  },
  {
    id: "stand-forum-economique",
    title: "Stand modulaire : 6 roll-ups & fond de scène 4m",
    category: "Grand Format",
    clientType: "ONG",
    challenge:
      "Garantir une parfaite continuité de teinte entre la bâche de fond de scène et les kakémonos latéraux.",
    solution:
      "Impression synchronisée sur profil ICC unifié, bâche M1 anti-reflet pour la captation photo et vidéo.",
    colorSpec: "Profil ICC unifié · Bâche mate anti-reflet",
    accent: "cyan",
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Écoute & Diagnostic",
    detail:
      "Nous analysons l'usage réel de votre support (extérieur, lavage, contact, éclairage) pour recommander la bonne matière et le bon procédé.",
  },
  {
    step: "02",
    title: "Prépresse & Fidélité Couleur",
    detail:
      "Contrôle technique gratuit de vos visuels : résolution, fonds perdus, conversion CMJN et correspondance avec votre charte.",
  },
  {
    step: "03",
    title: "Validation (BAT) avant Tirage",
    detail:
      "Pour chaque projet critique, nous validons un Bon à Tirer numérique ou un test réel sur matière afin d'éliminer toute mauvaise surprise.",
  },
  {
    step: "04",
    title: "Production & Suivi Durable",
    detail:
      "Contrôle qualité en sortie d'impression, finitions soignées et conseils d'application ou d'entretien pour une tenue irréprochable.",
  },
];
