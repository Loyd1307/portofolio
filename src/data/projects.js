import kasaImage from "../graphs/kasa.png";
import bookiImage from "../graphs/booki.png";
import stockdivineImage from "../graphs/stockdivine.png";

export const projects = [
  {
    number: '01',
    name: 'Booki',
    category: 'Application d\'agence de voyage',
    description:
      'Une application Html / CSS permettant de consulter des logements, les plus populaires et les différentes activités à proximité.',
    objectives: [
      'Créer une interface web statique',
      'Mettre en page les éléments',
      'Rendre l\'interface responsive pour différents appareils',
    ],
    skills: [
      'Intégration d\'une maquette Figma',
      'Utilisation de Flexbox et Grid pour la mise en page',
      'Interface responsive avec les "media queries"',
    ],
    result: 'L\'application respecte la maquette et est responsive sur différents appareils.',
    ameliorations: [
      'Rendre l\'application dynamique avec JavaScript pour filtrer les logements',
      'Intégrer une carte interactive pour visualiser les emplacements',
      'Ajouter des avis et évaluations pour chaque logement',
      'Connecter l\'application à une API pour récupérer les données en temps réel',
    ],
    technologies: [
      { name: 'HTML', icon: 'devicon-html5-plain colored' },
      { name: 'CSS', icon: 'devicon-css3-plain colored' },
      { name: 'Git / GitHub', icon: 'devicon-git-plain colored' },
      { name: 'W3C Validator', icon: 'devicon-w3c-plain colored' }
    ],
    image: bookiImage,
    github: 'https://github.com/Loyd1307/1-booki-starter-code',
    demo: 'https://loyd1307.github.io/1-booki-starter-code/',
  },
  {
    number: '02',
    name: 'Kasa',
    category: 'Application de location immobilière',
    description:
      'Une application react permettant de voir des annonces de location immobilière.',
    objectives: [
      'Créer des pages à partir de composants React',
      'Afficher les annonces de location et leurs détails',
      'Rendre l\'application responsive pour différents appareils',
    ],
    skills: [
      'Créer des composants React réutilisables',
      'Gérer la navigation entre les pages avec React Router',
      'Manipuler les données avec des hooks et des props React',
    ],
    result: 'L\'application permet de consulter les annonces de location et leurs détails de manière intuitive et dynamique à partir de données statiques.',
    ameliorations: [
      'Créer une base de données relationnelle pour stocker les informations des annonces',
      'Intégrer les actions CRUD pour gérer les annonces en situation réelles',
      'Ajouter un système d\'authentification pour les utilisateurs et les propriétaires d\'annonces',
      'Rendre l\'application responsive pour différents appareils',
    ],
    technologies: [
      { name: 'REACT', icon: 'devicon-react-plain colored' },
      { name: 'SASS', icon: 'devicon-sass-plain colored' },
      { name: 'REACT-ROUTER', icon: 'devicon-reactrouter-plain colored' },
      { name: 'JAVASCRIPT', icon: 'devicon-javascript-plain colored' }
    ],
    image: kasaImage,
    github: 'https://github.com/Loyd1307/4-kasa',
    demo: 'https://loyd1307.github.io/4-kasa/#/home',
  },
  {
    number: '03',
    name: 'Projet personnel - StockDivine',
    category: 'Application de gestion de stock',
    description:
      'Une application react permettant de consulter le stock actuel et les mouvements entrant / sortant.',
    objectives: [
      'Créer des pages à partir de composants React',
      'Calculer les différentes valeurs du stock et les afficher dynamiquement',
      'Répertorier les mouvements de stock dans des tableaux visuellement clairs et compréhensibles',
    ],
    skills: [
      'Créer des composants React réutilisables',
      'Gérer la navigation entre les pages avec React Router',
      'Manipuler les données à partir d\'une base de données statique',
    ],
    result: 'L\'application permet de consulter le stock et les mouvements de manière intuitive et dynamique à partir de données statiques.',
    ameliorations: [
      'Créer une base de données relationnelle pour stocker les informations de stock et les mouvements',
      'Intégrer les actions CRUD pour gérer les articles de stock et les mouvements en situation réelles',
      'Ajouter un système d\'authentification pour les utilisateurs et les propriétaires de stock',
    ],
    technologies: [
      { name: 'REACT', icon: 'devicon-react-plain colored' },
      { name: 'SASS', icon: 'devicon-sass-plain colored' },
      { name: 'REACT-ROUTER', icon: 'devicon-reactrouter-plain colored' },
      { name: 'JAVASCRIPT', icon: 'devicon-javascript-plain colored' }
    ],
    image: stockdivineImage,
    github: 'https://github.com/Loyd1307/6-stockdivine',
    demo: 'https://loyd1307.github.io/6-StockDivine/dashboard',
  }
]