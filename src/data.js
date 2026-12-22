// ============================================================
//  TOUT LE CONTENU DU PORTFOLIO EST ICI.
//  Remplace les textes provisoires par tes vraies infos.
// ============================================================

// Chemin d'un fichier du dossier public/, valable aussi une fois en ligne
// (GitHub Pages sert le site dans un sous-dossier).
const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Dedslove',
  heroName: 'Dedslove OSSOMBO', // nom affiché en grand dans l'en-tête
  fullName: 'OSSOMBO OBOUEMBE Dedslove',
  photo: asset('photo.jpg'),
  title: 'Statisticien',
  roles: [
    'Statisticien',
    'Passionné de Statistiques',
    'Passionné de développement web et mobile',
    'Passionné de Cyber Sécurité',
  ],
  tagline:
    "Statisticien de formation, j'analyse les données pour en tirer des décisions claires, et je développe des applications web et mobiles.",
  location: 'Brazzaville, République du Congo',
  email: 'dedsloveossombo@gmail.com',
  cv: '#', // ← lien vers ton CV (PDF dans /public par exemple : '/cv.pdf')
  socials: [
    { label: 'GitHub', url: 'https://github.com/ton-pseudo' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ton-profil' },
  ],
}

export const about = {
  paragraphs: [
    "Étudiant en Licence de Statistique et Planification, je collecte, traite et analyse les données avec Power BI, Excel, KoboToolbox, R et STATA pour produire des résultats fiables et des tableaux de bord lisibles. Mes compétences en développement web me permettent de mener une enquête de bout en bout : de la conception du questionnaire jusqu’à la diffusion des résultats en ligne.",
    "Passionné de Statistiques, de développement web et mobile et de Cyber Sécurité, j'apprends en continu pour relier l'analyse de données et la création d'outils numériques.",
  ],
  stats: [
    { value: '10+', label: 'Projets réalisés' },
    { value: '2+', label: "Années d'expérience" },
    { value: '12', label: 'Outils et technologies' },
  ],
}

// Les cartes « passions » de la section À propos
export const passions = [
  { title: 'Statistiques', icon: 'stats' },
  { title: 'Développement web et mobile', icon: 'dev' },
]

// Compétences, rangées par groupe. Chaque nom doit avoir un logo
// dans TECH_LOGOS (src/components/Sections.jsx).
export const skillGroups = [
  {
    category: 'Langages',
    items: ['HTML5', 'CSS3', 'TypeScript', 'Python', 'SQL'],
  },
  {
    category: 'Frameworks web & mobile',
    items: ['React', 'React Native'],
  },
  {
    category: 'Logiciels statistiques & data',
    items: ['Power BI', 'Excel', 'KoboToolbox', 'R', 'STATA'],
  },
]

// image : capture plein cadre ; phone : capture mobile affichée dans un téléphone.
// Un lien laissé vide ('') n'affiche pas son bouton.
export const projects = [
  {
    title: 'Plateforme de sujets concours et Rapport de Stage des étudiants du CNFSDP',
    description:
      "Site web réalisé pour mon école, le CNFSDP. Il rassemble les sujets d'examens et de concours d'entrée ainsi que les rapports de stage des étudiants, à consulter ou télécharger en un clic. Interface adaptée au mobile, avec mode sombre.",
    tags: ['React', 'GitHub Pages', 'Google Drive'],
    image: asset('projects/tssp2-web.jpg'),
    github: '',
    demo: 'https://dedslove.github.io/tssp2-projet/',
  },
  {
    title: 'Application mobile CNFSDP',
    description:
      "Version Android de la plateforme d'annales : les étudiants retrouvent les sujets de concours, d'examens et les rapports de stage directement sur leur téléphone, grâce à une application installable (APK).",
    tags: ['React Native'],
    phone: asset('projects/tssp2-mobile.jpg'),
    github: '',
    demo: '', // ← lien de téléchargement de l'APK
  },
]

// Parcours, dans l'ordre chronologique (du plus ancien au plus récent).
// icon : 'code' (projet), 'school' (formation), 'diploma' (diplôme)
// status : 'done' (badge Diplômé), 'current' (badge En cours) ou rien
export const experience = [
  {
    period: '2024 — 2025',
    role: 'Site web de boutique en ligne',
    place: 'Projet de développement web',
    icon: 'code',
    description:
      'Conception et développement complet d’une boutique en ligne, de l’interface jusqu’à la base de données.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    period: '2025 — 2026',
    role: 'Site web de l’école CNFSDP',
    place: 'CNFSDP · Brazzaville',
    icon: 'code',
    description:
      'Plateforme qui regroupe les sujets de concours et les rapports de stage des étudiants. Chaque rapport dispose d’un bouton WhatsApp qui met directement en contact avec son auteur.',
    tags: ['React', 'GitHub Pages'],
  },
  {
    period: '2026',
    role: 'Diplôme de Technicien Supérieur de la Statistique et de la Planification (TSSP)',
    place: 'CNFSDP · 2 ans de formation (2024 — 2026)',
    icon: 'diploma',
    status: 'done',
    description:
      'Formation de deux ans en statistique et planification, validée par l’obtention du diplôme de TSSP en 2026.',
  },
  {
    period: '2026 — 2027',
    role: 'Licence 3 en Statistique et Planification',
    place: 'CNFSDP · admis par la passerelle',
    icon: 'school',
    status: 'current',
    description:
      'Admis directement en Licence 3 grâce à la passerelle, après réussite aux tests et aux critères de sélection.',
  },
  {
    period: '2026 — 2027',
    role: 'Plateforme CNFSDP : volet enquêtes',
    place: 'Évolution de l’application web',
    icon: 'code',
    status: 'current',
    description:
      'Ajout d’un espace dédié aux enquêtes : publication des résultats des enquêtes réalisées et suivi en temps réel des données des enquêtes en cours, pendant la collecte.',
    tags: ['React', 'Temps réel'],
  },
]
