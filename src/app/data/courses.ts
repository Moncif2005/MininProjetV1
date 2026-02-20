export interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  rating: number;
  reviews: number;
  students: number;
  duration: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  certified: boolean;
  tags: string[];
  language: string;
  lastUpdated: string;
  curriculum: {
    section: string;
    lessons: string[];
  }[];
  requirements: string[];
  whatYouWillLearn: string[];
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Développement Web Complet 2026",
    category: "Développement Web",
    instructor: "Marie Dupont",
    rating: 4.8,
    reviews: 1234,
    students: 15420,
    duration: "42 heures",
    level: "Débutant",
    price: 89.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:
      "Apprenez le développement web moderne de A à Z avec HTML, CSS, JavaScript, React, Node.js et plus encore. Formation complète pour devenir développeur web full-stack.",
    certified: true,
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    language: "Français",
    lastUpdated: "Janvier 2026",
    curriculum: [
      {
        section: "Introduction au développement web",
        lessons: [
          "Qu'est-ce que le développement web ?",
          "Configuration de l'environnement",
          "Les outils du développeur",
        ],
      },
      {
        section: "HTML et CSS",
        lessons: [
          "Les bases du HTML",
          "Structuration d'une page web",
          "CSS : styles et mise en page",
          "Responsive design",
        ],
      },
      {
        section: "JavaScript moderne",
        lessons: [
          "Syntaxe et concepts de base",
          "DOM manipulation",
          "ES6+ features",
          "Programmation asynchrone",
        ],
      },
      {
        section: "React",
        lessons: [
          "Introduction à React",
          "Components et Props",
          "State et Lifecycle",
          "Hooks",
        ],
      },
    ],
    requirements: [
      "Aucune expérience en programmation requise",
      "Un ordinateur avec connexion internet",
      "Motivation pour apprendre",
    ],
    whatYouWillLearn: [
      "Créer des sites web modernes et responsives",
      "Maîtriser HTML, CSS et JavaScript",
      "Développer des applications avec React",
      "Construire un backend avec Node.js",
      "Déployer vos projets en ligne",
    ],
  },
  {
    id: "2",
    title: "Python pour la Data Science",
    category: "Data Science",
    instructor: "Jean Martin",
    rating: 4.9,
    reviews: 892,
    students: 8765,
    duration: "35 heures",
    level: "Intermédiaire",
    price: 79.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
    description:
      "Maîtrisez Python pour l'analyse de données avec NumPy, Pandas, Matplotlib et Scikit-learn. Devenez un expert en data science.",
    certified: true,
    tags: ["Python", "Data Science", "NumPy", "Pandas", "Machine Learning"],
    language: "Français",
    lastUpdated: "Février 2026",
    curriculum: [
      {
        section: "Fondamentaux Python",
        lessons: [
          "Syntaxe Python",
          "Structures de données",
          "Fonctions et modules",
        ],
      },
      {
        section: "Analyse de données",
        lessons: [
          "NumPy pour les calculs",
          "Pandas pour les DataFrames",
          "Visualisation avec Matplotlib",
        ],
      },
    ],
    requirements: [
      "Connaissances de base en programmation",
      "Notions de mathématiques",
    ],
    whatYouWillLearn: [
      "Programmer en Python",
      "Analyser des données complexes",
      "Créer des visualisations",
      "Appliquer des algorithmes de ML",
    ],
  },
  {
    id: "3",
    title: "Design UX/UI avec Figma",
    category: "Design",
    instructor: "Sophie Laurent",
    rating: 4.7,
    reviews: 654,
    students: 5432,
    duration: "28 heures",
    level: "Débutant",
    price: 69.99,
    originalPrice: 149.99,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
    description:
      "Apprenez à créer des interfaces utilisateur magnifiques et fonctionnelles avec Figma. De la recherche utilisateur au prototype interactif.",
    certified: true,
    tags: ["UX", "UI", "Figma", "Design", "Prototypage"],
    language: "Français",
    lastUpdated: "Février 2026",
    curriculum: [
      {
        section: "Introduction au design UX/UI",
        lessons: [
          "Principes du design",
          "Recherche utilisateur",
          "Wireframing",
        ],
      },
      {
        section: "Maîtrise de Figma",
        lessons: [
          "Interface et outils",
          "Composants et variants",
          "Auto-layout",
          "Prototypage",
        ],
      },
    ],
    requirements: ["Aucune expérience requise", "Compte Figma gratuit"],
    whatYouWillLearn: [
      "Principes du design UX/UI",
      "Maîtriser Figma",
      "Créer des wireframes et prototypes",
      "Design systems",
    ],
  },
  {
    id: "4",
    title: "Marketing Digital Avancé",
    category: "Marketing",
    instructor: "Pierre Dubois",
    rating: 4.6,
    reviews: 1089,
    students: 12340,
    duration: "38 heures",
    level: "Intermédiaire",
    price: 94.99,
    originalPrice: 189.99,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    description:
      "Devenez un expert en marketing digital : SEO, SEA, réseaux sociaux, email marketing, analytics et stratégie de contenu.",
    certified: true,
    tags: ["SEO", "SEA", "Social Media", "Email Marketing", "Analytics"],
    language: "Français",
    lastUpdated: "Janvier 2026",
    curriculum: [
      {
        section: "Fondamentaux du marketing digital",
        lessons: [
          "Introduction au marketing digital",
          "Stratégie digitale",
          "Buyer personas",
        ],
      },
      {
        section: "SEO et SEA",
        lessons: [
          "Optimisation pour les moteurs de recherche",
          "Google Ads",
          "Keyword research",
        ],
      },
    ],
    requirements: [
      "Connaissances de base en marketing",
      "Accès à Google Analytics",
    ],
    whatYouWillLearn: [
      "Stratégie marketing digital",
      "SEO et SEA",
      "Gestion des réseaux sociaux",
      "Analytics et reporting",
    ],
  },
  {
    id: "5",
    title: "Intelligence Artificielle et Deep Learning",
    category: "Intelligence Artificielle",
    instructor: "Dr. Ahmed Benali",
    rating: 4.9,
    reviews: 743,
    students: 6789,
    duration: "50 heures",
    level: "Avancé",
    price: 129.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    description:
      "Formation complète en IA et Deep Learning avec TensorFlow et PyTorch. Réseaux de neurones, CNN, RNN et transformers.",
    certified: true,
    tags: ["AI", "Deep Learning", "TensorFlow", "PyTorch", "Neural Networks"],
    language: "Français",
    lastUpdated: "Février 2026",
    curriculum: [
      {
        section: "Introduction à l'IA",
        lessons: [
          "Qu'est-ce que l'IA ?",
          "Machine Learning vs Deep Learning",
          "Applications de l'IA",
        ],
      },
      {
        section: "Réseaux de neurones",
        lessons: [
          "Perceptrons",
          "Backpropagation",
          "Fonctions d'activation",
          "Optimisation",
        ],
      },
    ],
    requirements: [
      "Bonne maîtrise de Python",
      "Mathématiques niveau universitaire",
      "Connaissances en machine learning",
    ],
    whatYouWillLearn: [
      "Construire des réseaux de neurones",
      "Utiliser TensorFlow et PyTorch",
      "Computer vision",
      "Natural Language Processing",
    ],
  },
  {
    id: "6",
    title: "Photographie Professionnelle",
    category: "Photographie",
    instructor: "Claire Rousseau",
    rating: 4.8,
    reviews: 456,
    students: 3210,
    duration: "32 heures",
    level: "Débutant",
    price: 74.99,
    originalPrice: 154.99,
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d",
    description:
      "Apprenez les techniques de photographie professionnelle, de la prise de vue à la retouche avec Lightroom et Photoshop.",
    certified: false,
    tags: ["Photographie", "Lightroom", "Photoshop", "Composition"],
    language: "Français",
    lastUpdated: "Janvier 2026",
    curriculum: [
      {
        section: "Bases de la photographie",
        lessons: [
          "Exposition : ISO, ouverture, vitesse",
          "Composition",
          "Lumière naturelle",
        ],
      },
      {
        section: "Post-production",
        lessons: [
          "Lightroom basics",
          "Retouche Photoshop",
          "Workflow professionnel",
        ],
      },
    ],
    requirements: [
      "Un appareil photo (reflex, hybride ou smartphone)",
      "Passion pour la photographie",
    ],
    whatYouWillLearn: [
      "Maîtriser les réglages de votre appareil",
      "Composer des images percutantes",
      "Retoucher vos photos",
      "Développer votre style",
    ],
  },
  {
    id: "7",
    title: "Gestion de Projet Agile",
    category: "Gestion de Projet",
    instructor: "Marc Lefebvre",
    rating: 4.7,
    reviews: 567,
    students: 4567,
    duration: "25 heures",
    level: "Intermédiaire",
    price: 84.99,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    description:
      "Maîtrisez les méthodologies agiles (Scrum, Kanban) et devenez un chef de projet efficace avec certification préparatoire.",
    certified: true,
    tags: ["Agile", "Scrum", "Kanban", "Project Management"],
    language: "Français",
    lastUpdated: "Février 2026",
    curriculum: [
      {
        section: "Introduction à l'Agile",
        lessons: ["Manifeste Agile", "Principes agiles", "Scrum vs Kanban"],
      },
      {
        section: "Scrum en pratique",
        lessons: [
          "Rôles Scrum",
          "Sprints et cérémonies",
          "User stories",
          "Estimation",
        ],
      },
    ],
    requirements: ["Expérience en gestion de projet recommandée"],
    whatYouWillLearn: [
      "Méthodologies agiles",
      "Scrum framework",
      "Outils de gestion de projet",
      "Leadership d'équipe",
    ],
  },
  {
    id: "8",
    title: "Cybersécurité : Protection des Systèmes",
    category: "Cybersécurité",
    instructor: "Thomas Bernard",
    rating: 4.8,
    reviews: 321,
    students: 2890,
    duration: "45 heures",
    level: "Avancé",
    price: 119.99,
    originalPrice: 239.99,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    description:
      "Formation complète en cybersécurité : ethical hacking, pentest, sécurité réseau et protection des données.",
    certified: true,
    tags: ["Cybersécurité", "Ethical Hacking", "Pentest", "Network Security"],
    language: "Français",
    lastUpdated: "Janvier 2026",
    curriculum: [
      {
        section: "Fondamentaux de la cybersécurité",
        lessons: [
          "Types de menaces",
          "Cryptographie",
          "Sécurité des systèmes",
        ],
      },
      {
        section: "Ethical Hacking",
        lessons: [
          "Reconnaissance",
          "Scanning et enumération",
          "Exploitation",
          "Post-exploitation",
        ],
      },
    ],
    requirements: [
      "Connaissances en réseaux",
      "Notions de Linux",
      "Programmation de base",
    ],
    whatYouWillLearn: [
      "Identifier les vulnérabilités",
      "Techniques de pentest",
      "Sécuriser les systèmes",
      "Répondre aux incidents",
    ],
  },
];

export const categories = [
  "Tous",
  "Développement Web",
  "Data Science",
  "Design",
  "Marketing",
  "Intelligence Artificielle",
  "Photographie",
  "Gestion de Projet",
  "Cybersécurité",
];

export const levels = ["Tous", "Débutant", "Intermédiaire", "Avancé"];

export const priceRanges = [
  { label: "Tous", min: 0, max: Infinity },
  { label: "Moins de 50€", min: 0, max: 50 },
  { label: "50€ - 100€", min: 50, max: 100 },
  { label: "100€ - 150€", min: 100, max: 150 },
  { label: "Plus de 150€", min: 150, max: Infinity },
];
