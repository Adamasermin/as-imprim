export interface ServicePillar {
  id: string;
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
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
  ourAnswer: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
}

export interface EquipmentItem {
  id: string;
  category: "Imprimante" | "Finition" | "Consommable";
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  specs: string[];
  included: string;
  targetUser: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: "Grand Format" | "UV-DTF" | "DTF Textile" | "Conception Graphique";
  clientType: "Entreprise" | "ONG" | "Sous-traitant" | "Particulier";
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  colorSpec: string;
  accent: "cyan" | "magenta" | "yellow" | "ink";
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  badge: string;
  caption: string;
}

export const SITE_META = {
  name: "A.S IMPRIM",
  tagline: "Impression de précision, fidélité couleur & solutions matérielles",
  email: "serminadama2@gmail.com",
  phone: "+223 91 84 80 51",
  whatsapp: "https://wa.me/22391848051",
  address: "Bamako, Mali — Sur rendez-vous & livraison nationale",
  hours: "Lun – Sam : 08h30 – 18h30",
};

export const SERVICES: ServicePillar[] = [
  {
    id: "grand-format",
    slug: "grand-format",
    tag: "01 · Signalétique & PLV",
    title: "Impression Grand Format",
    subtitle: "Bâches, vinyles, roll-ups & enseignes calibrés CMJN.",
    description:
      "Haute résistance UV et fidélité colorimétrique stricte entre votre charte et le rendu grand format.",
    image: "/images/grand-format-detail.jpg",
    imageAlt: "Imprimante grand format CMJN produisant une bâche géométrique aux couleurs vives",
    highlights: [
      "Encres résistantes UV & intempéries",
      "Découpe plotter précise & lamination",
      "Finitions : œillets, ourlets, pose rigide",
    ],
    applications: [
      "Bâches & kakémonos",
      "Roll-ups & stands",
      "Vitrines & véhicules",
      "Forex, Dibond & Plexiglas",
    ],
    specs: [
      { label: "Laize max", value: "3,20 m" },
      { label: "Résolution", value: "1440 dpi" },
      { label: "Couleur", value: "Profils ICC" },
    ],
    accent: "cyan",
  },
  {
    id: "uv-dtf",
    slug: "uv-dtf",
    tag: "02 · Objets & Packaging",
    title: "Transfert UV-DTF 3D",
    subtitle: "Marquage relief vernis sélectif sur verre, métal, bois & plastique.",
    description:
      "Pose à froid sans presse à chaud. Rendu brillant en relief avec blanc couvrant haute densité.",
    image: "/images/uv-dtf-detail.jpg",
    imageAlt: "Transfert UV-DTF 3D brillant appliqué sur gourde noire mate et bouteille en verre",
    highlights: [
      "Triple couche : Blanc + CMJN + Vernis 3D",
      "Anti-rayures, étanche et ultra-adhérent",
      "Idéal petites séries et coffrets premium",
    ],
    applications: [
      "Gourdes, mugs & flacons",
      "Coffrets & packaging luxe",
      "Trophées & plaques",
      "Goodies d'entreprise",
    ],
    specs: [
      { label: "Couches", value: "CMJN + B + V" },
      { label: "Tenue", value: "Anti-rayures" },
      { label: "Tirage", value: "Unité / Mètre" },
    ],
    accent: "magenta",
  },
  {
    id: "dtf",
    slug: "dtf",
    tag: "03 · Marquage Textile",
    title: "DTF Textile Haute Définition",
    subtitle: "Couleurs éclatantes et toucher souple sur coton, polyester & nylon.",
    description:
      "Finesse de détail extrême sans craquelure au lavage, disponible en pièces finies ou au mètre linéaire.",
    image: "/images/dtf-products-gallery.jpg",
    imageAlt: "T-shirts coton, polo et tote-bags personnalisés en transfert DTF haute définition",
    highlights: [
      "Compatible tous textiles clairs et foncés",
      "Détails fins & dégradés complexes nets",
      "Planches prêtes à presser pour ateliers",
    ],
    applications: [
      "T-shirts, polos & sweats",
      "Gilets de mission ONG",
      "Tote-bags & casquettes",
      "Rouleaux sous-traitance",
    ],
    specs: [
      { label: "Lavage", value: "40°C – 60°C" },
      { label: "Laize", value: "30 / 60 cm" },
      { label: "Pressage", value: "155°C · 12s" },
    ],
    accent: "yellow",
  },
  {
    id: "conception-graphique",
    slug: "conception-graphique",
    tag: "04 · Studio & Prépresse",
    title: "Conception Graphique & Prépresse",
    subtitle: "De l'idée brute au fichier calibré prêt à imprimer sans défaut.",
    description:
      "Création visuelle, vectorisation, contrôle technique gratuit et validation BAT avant production.",
    image: "/images/studio-prepresse.jpg",
    imageAlt: "Station de conception graphique et prépresse avec double écran calibré et nuanciers CMJN",
    highlights: [
      "Audit fichier & conversion CMJN offerts",
      "Identités visuelles & chartes graphiques",
      "Épreuves couleur (BAT) avant tirage",
    ],
    applications: [
      "Logos & chartes",
      "Rapports ONG & catalogues",
      "Packaging & étiquettes",
      "Vectorisation HD",
    ],
    specs: [
      { label: "Contrôle", value: "300 dpi / Bleed" },
      { label: "Validation", value: "BAT systématique" },
      { label: "Livrables", value: "PDF/X, AI, SVG" },
    ],
    accent: "ink",
  },
];

export const VISUAL_GALLERY: GalleryPhoto[] = [
  {
    src: "/images/grand-format-detail.jpg",
    alt: "Imprimante grand format CMJN en cours de tirage",
    badge: "Grand Format",
    caption: "Bâches, vinyles & stands haute définition",
  },
  {
    src: "/images/uv-dtf-detail.jpg",
    alt: "Gourde et bouteille personnalisées en UV-DTF 3D",
    badge: "UV-DTF 3D",
    caption: "Vernis sélectif relief sur verre & métal",
  },
  {
    src: "/images/dtf-products-gallery.jpg",
    alt: "T-shirts, polo et tote-bags imprimés en DTF haute définition",
    badge: "DTF Textile",
    caption: "T-shirts, polos & tote-bags haute tenue",
  },
  {
    src: "/images/color-calibration-detail.jpg",
    alt: "Spectrophotomètre, nuancier Pantone et épreuves CMJN",
    badge: "Fidélité Couleur",
    caption: "Calibration ICC & contrôle par nuancier",
  },
  {
    src: "/images/presse-chaud-detail.jpg",
    alt: "Presse à chaud pneumatique double contrôle digital",
    badge: "Finition Atelier",
    caption: "Pressage uniforme température stabilisée",
  },
  {
    src: "/images/materiel-showroom.jpg",
    alt: "Showroom équipements d'impression A.S IMPRIM",
    badge: "Matériels & SAV",
    caption: "Machines calibrées prêtes à produire",
  },
];

export const SEGMENTS: ClientSegment[] = [
  {
    id: "entreprises",
    badge: "B2B · Corporate",
    title: "Entreprises & Marques",
    summary: "Cohérence stricte de votre charte sur enseignes, tenues et goodies.",
    ourAnswer: "Référentiel couleur unifié, qualité corporate et délais maîtrisés.",
    image: "/images/uv-dtf-showcase.jpg",
    imageAlt: "Coffrets, gourdes et textiles corporate personnalisés",
    deliverables: ["Signalétique", "Tenues DTF", "Goodies UV-DTF", "PLV salons"],
  },
  {
    id: "ong",
    badge: "Institutionnel",
    title: "ONG & Institutions",
    summary: "Supports de terrain robustes conformes aux chartes bailleurs.",
    ourAnswer: "Mise en page rapide, contrôle BAT rigoureux et colisage fiable.",
    image: "/images/grand-format-detail.jpg",
    imageAlt: "Production grand format pour campagnes institutionnelles",
    deliverables: ["Gilets & T-shirts", "Banderoles", "Rapports", "Kits terrain"],
  },
  {
    id: "sous-traitants",
    badge: "Partenaires Atelier",
    title: "Sous-traitants & Revendeurs",
    summary: "Production en marque blanche et confidentialité garantie.",
    ourAnswer: "Tarifs dégressifs au mètre linéaire et délais prioritaires J+1 / J+2.",
    image: "/images/hero-machines.jpg",
    imageAlt: "Ligne de production roll-to-roll pour sous-traitance atelier",
    deliverables: ["Rouleaux DTF", "Rouleaux UV-DTF", "Marque blanche", "Flux rapide"],
  },
  {
    id: "particuliers",
    badge: "Sur Mesure",
    title: "Particuliers & Créateurs",
    summary: "Pas besoin d'être graphiste : nous concrétisons vos idées.",
    ourAnswer: "Ajustement visuel inclus et validation avant chaque impression.",
    image: "/images/dtf-textile-detail.jpg",
    imageAlt: "Textiles personnalisés haute définition pour créateurs et particuliers",
    deliverables: ["Cadeaux UV-DTF", "Textiles uniques", "Événements", "Lancement marque"],
  },
];

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: "dtf-pro-60",
    category: "Imprimante",
    name: "Système DTF Pro 60 cm (Double Tête)",
    tagline: "Ligne complète impression + poudrage + séchage tunnel automatique.",
    image: "/images/hero-machines.jpg",
    imageAlt: "Imprimante roll-to-roll professionnelle CMJN avec réservoirs d'encre",
    specs: [
      "Laize 60 cm · CMJN + 2× Blanc",
      "Circulation encre blanche anti-bouchage",
      "Secoueur poudre TPU & four intégrés",
    ],
    included: "Installation, profilage ICC maison & formation opérateur inclus.",
    targetUser: "Ateliers textile & marques",
  },
  {
    id: "uv-dtf-a3",
    category: "Imprimante",
    name: "Imprimante UV-DTF Roll-to-Roll",
    tagline: "Transferts UV 3D avec lamination film A/B en ligne.",
    image: "/images/materiel-showroom.jpg",
    imageAlt: "Showroom imprimante UV-DTF et ligne de finition",
    specs: [
      "Blanc + Couleur + Vernis en un passage",
      "Laminateur intégré sans bulles",
      "Refroidissement LED-UV haute durée",
    ],
    included: "Calibrage couleur A.S IMPRIM & support technique prioritaire.",
    targetUser: "Agences goodies & imprimeurs",
  },
  {
    id: "presse-pneumatique",
    category: "Finition",
    name: "Presse à Chaud Pneumatique Double Plateau",
    tagline: "Pression homogène et régulation PID au degré près.",
    image: "/images/presse-chaud-detail.jpg",
    imageAlt: "Presse à chaud pneumatique industrielle avec contrôleur digital",
    specs: [
      "Plateaux 40×50 cm à glissière",
      "Contrôle digital temps / température",
      "Ouverture auto haute cadence",
    ],
    included: "Courbes température par tissu & prise en main.",
    targetUser: "Ateliers DTF & boutiques",
  },
  {
    id: "consommables-certifies",
    category: "Consommable",
    name: "Encres, Films PET & Poudres Calibrés",
    tagline: "Consommables testés au quotidien sur nos propres machines.",
    image: "/images/color-calibration-detail.jpg",
    imageAlt: "Contrôle colorimétrique des encres et épreuves sur papier et film",
    specs: [
      "Encres DTF & UV haute densité",
      "Films PET pelage chaud/froid stables",
      "Poudres TPU fines anti-auréoles",
    ],
    included: "Profils ICC fournis gratuitement avec nos encres.",
    targetUser: "Tous ateliers DTF / UV-DTF",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "campagne-ong-sante",
    title: "Kit terrain multi-régions (450 T-shirts & 120 gilets)",
    category: "DTF Textile",
    clientType: "ONG",
    image: "/images/dtf-products-gallery.jpg",
    imageAlt: "T-shirts, polos et tote-bags DTF pour campagnes ONG",
    challenge: "Livrer sous 5 jours sans dérive du bleu institutionnel.",
    solution: "Vectorisation + profil ICC dédié + pose DTF haute opacité.",
    colorSpec: "Delta-E < 2,0 · Blanc opaque",
    accent: "cyan",
  },
  {
    id: "coffrets-gourdes-corporate",
    title: "Coffrets cadeaux & gourdes isothermes UV-DTF",
    category: "UV-DTF",
    clientType: "Entreprise",
    image: "/images/uv-dtf-detail.jpg",
    imageAlt: "Gourde mate et flacon verre personnalisés en UV-DTF 3D",
    challenge: "Marquer métal courbe et verre avec rendu relief brillant.",
    solution: "UV-DTF triple couche avec vernis sélectif 3D.",
    colorSpec: "Vernis 3D · Anti-rayures",
    accent: "magenta",
  },
  {
    id: "habillage-vitrine-showroom",
    title: "Signalétique & bâche grand format haute tenue",
    category: "Grand Format",
    clientType: "Entreprise",
    image: "/images/grand-format-detail.jpg",
    imageAlt: "Tirage grand format sur traceur industriel CMJN",
    challenge: "Exposition plein soleil sans perte d'éclat ni décoloration.",
    solution: "Tirage 1440 dpi + lamination anti-UV mate.",
    colorSpec: "1440 dpi · Lamination UV",
    accent: "yellow",
  },
  {
    id: "sous-traitance-createur",
    title: "Production 80 m linéaires DTF en marque blanche",
    category: "DTF Textile",
    clientType: "Sous-traitant",
    image: "/images/hero-machines.jpg",
    imageAlt: "Production continue en rouleau sur imprimante grand format",
    challenge: "Absorber un pic de commandes partenaire en 24h.",
    solution: "Amalgame optimisé sur laize 60 cm & livraison rouleau.",
    colorSpec: "Amalgame optimisé · J+1",
    accent: "ink",
  },
  {
    id: "identite-marque-cosmetique",
    title: "Identité visuelle, maquettes & étiquettes UV-DTF",
    category: "Conception Graphique",
    clientType: "Particulier",
    image: "/images/studio-prepresse.jpg",
    imageAlt: "Maquettes packaging et épreuves calibrées au studio graphique",
    challenge: "Passer d'une esquisse papier à un packaging cosmétique prêt.",
    solution: "Création logo, dieline boîte & test réel sur flacon.",
    colorSpec: "BAT validé sur support réel",
    accent: "magenta",
  },
  {
    id: "stand-forum-economique",
    title: "Stand complet : roll-ups & fond de scène calibrés",
    category: "Grand Format",
    clientType: "ONG",
    image: "/images/materiel-showroom.jpg",
    imageAlt: "Roll-ups et panneaux d'exposition grand format",
    challenge: "Teintes identiques entre fond de scène et kakémonos.",
    solution: "Profil ICC unifié + bâche mate anti-reflet.",
    colorSpec: "ICC unifié · Bâche anti-reflet",
    accent: "cyan",
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Écoute & Diagnostic",
    detail: "Choix de la matière et du procédé selon votre usage réel.",
  },
  {
    step: "02",
    title: "Prépresse & Calibration",
    detail: "Vérification fichiers, conversion CMJN et profils ICC.",
  },
  {
    step: "03",
    title: "Validation BAT",
    detail: "Épreuve numérique ou test sur support avant lancement.",
  },
  {
    step: "04",
    title: "Production & Suivi",
    detail: "Contrôle qualité sortie machine, finitions et livraison.",
  },
];
