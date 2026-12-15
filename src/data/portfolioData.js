export const siteMetadata = {
  title: 'RAZATOVO Soen — Portfolio',
  description: 'Portfolio de Soen RAZATOVO, étudiant en BTS SIO SLAM et apprenti développeur d’applications.',
}

export const profile = {
  name: 'RAZATOVO Soen',
  brandMark: 'SR',
  role: 'Étudiant en informatique',
  studyLabel: 'Portfolio étudiant · BTS SIO SLAM',
  footerNote: 'Hébergé avec GitHub Pages',
  phone: '06 51 28 05 00',
  phoneLink: '+33651280500',
  email: 'soen.razatovo@gmail.com',
}

export const navigation = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Parcours', href: '#a-propos' },
  { label: 'Projets', href: '#projets' },
  { label: 'Formation', href: '#formation' },
  { label: 'Veilles technologiques', href: '#veilles' },
  { label: 'Compétences', href: '#competences' },
]

export const sectionNumbers = {
  about: '01',
  projects: '02',
  formation: '03',
  watch: '04',
  skills: '05',
}

export const heroContent = {
  role: 'Apprenti développeur',
  intro: 'Étudiant en deuxième année de BTS SIO, spécialité SLAM, je développe des applications web et je recherche un cycle ingénieur en apprentissage pour la rentrée 2027.',
  callToAction: 'Découvrir mon parcours',
  codeLines: [
    '<main>',
        'Développeur web',
        'Étudiant BTS SIO · option SLAM',
        'Développement web, Python et données',
        'Expériences pro · projets personnels',
    '</main>',
  ],
}

export const aboutContent = {
  heading: 'Un parcours orienté vers la création numérique.',
  blocks: [
    {
      title: 'Une passion ancienne',
      text: 'Passionné d’informatique depuis le collège, j’ai commencé à coder avec Python et C#, puis découvert le développement web grâce à la spécialité NSI.',
    },
    {
      title: 'Apprendre en pratiquant',
      text: 'Après avoir envisagé une classe préparatoire, j’ai choisi le BTS SIO pour son approche concrète. En SLAM, j’apprends à transformer une idée en application, de l’interface à la logique.',
    },
    {
      title: 'Élargir mes horizons',
      text: 'Chez BNP Paribas puis au Ministère de l’Intérieur, j’ai contribué à de vrais projets. Je souhaite maintenant approfondir la théorie et explorer le backend, les données et le Machine Learning en apprentissage dès 2027.',
    },
  ],
}

export const specialtyContent = {
  description: 'Le BTS SIO propose deux options complémentaires : SLAM pour le développement et SISR pour l’infrastructure. J’ai choisi SLAM pour concevoir et développer des applications métiers.',
  blocksHeading: 'Les trois blocs de compétences abordés pendant la formation',
}

export const specialties = [
  { number: '01', name: 'SLAM', description: 'Solutions Logicielles et Applications Métiers', featured: true, badge: 'Mon choix' },
  { number: '02', name: 'SISR', description: 'Solutions d’Infrastructure, Systèmes et Réseaux', featured: false },
]

export const slamBlocks = [
  { number: '01', title: 'Support et mise à disposition des services informatiques', description: 'Accompagner les utilisateurs et rendre les services informatiques accessibles.' },
  { number: '02', title: 'Conception et développement d’applications', description: 'Analyser un besoin, concevoir une solution et développer une application adaptée.' },
  { number: '03', title: 'Cybersécurité des services informatiques', description: 'Prendre en compte la sécurité des systèmes, des données et des applications.' },
]

export const projectsContent = {
  eyebrow: 'Expériences et projets',
  title: 'Projets',
  description: 'Des premières expérimentations personnelles aux applications professionnelles, mon parcours associe pratique, curiosité et apprentissage continu.',
  experienceLabel: 'Expériences professionnelles',
  projectLabel: 'Projet personnel',
  schoolProjectLabel: 'Projet d’école',
}

export const formationContent = {
  eyebrow: 'Parcours académique',
  title: 'Formation',
  description: 'Les formations qui ont construit mes bases en informatique et m’ont permis de me spécialiser en développement.',
  btsLabel: 'BTS SIO · option SLAM',
}

export const experiences = [
  {
    role: 'Apprenti développeur d’applications',
    organization: 'Ministère de l’Intérieur',
    location: 'Levallois-Perret, France',
    period: 'Depuis septembre 2026',
    details: [
      'Maintenance et évolution de deux applications web internes en React.js / Express.js et PHP, en contact direct avec les utilisateurs.',
      'Gestion de bases de données MariaDB dans un environnement particulièrement sécurisé.',
      'Déploiement sur des serveurs Linux via SSH et SFTP.',
    ],
  },
  {
    role: 'Stagiaire développeur frontend Angular',
    organization: 'BNP Paribas',
    location: 'Pantin, France',
    period: 'Mai 2025 – Juin 2025',
    details: [
      'Amélioration d’un portail documentaire construit avec le framework interne Angular / TypeScript.',
      'Intégration dans la pipeline CI/CD Jenkins et suivi des déploiements avec Digital.ai Release.',
      'Intégration de tests E2E Playwright et création de scripts Bash pour installer automatiquement l’outil depuis Artifactory.',
      'Exploration d’un assistant de code IA pour générer des tests, avec MCP Server et Roo Code.',
      'Collaboration en anglais au sein d’une équipe répartie sur trois fuseaux horaires.',
    ],
  },
]

export const personalProjects = [
  {
    period: 'Septembre 2022 – Juin 2025',
    title: 'Jeux et rendu 3D sur calculatrice',
    description: 'Projets personnels développés en Python sur une calculatrice, puis portés sur PC.',
    details: [
      'Création de mini-jeux, dont un platformer et un dungeon crawler.',
      'Réalisation d’un moteur de rendu 3D simple.',
      'Optimisation des programmes pour composer avec les ressources limitées de la machine.',
    ],
    href: 'https://github.com/soenrazatovo/REMPLACER-PAR-LE-DEPOT',
    linkLabel: 'Ajouter le dépôt GitHub',
    linkPlaceholder: true,
  },
]

export const education = [
  {
    period: 'Octobre 2025 – Juin 2027',
    degree: 'BTS Services Informatiques aux Organisations — option SLAM',
    institution: 'IPSSI SQY',
    details: ['Formation professionnalisante axée sur la conception, le développement et le déploiement d’applications.'],
  },
  {
    period: 'Septembre 2022 – Juin 2025',
    degree: 'Baccalauréat général — spécialités NSI et Mathématiques',
    institution: 'Lycée Descartes',
    details: ['Mention Très Bien', 'Mathématiques expertes', 'Section européenne en anglais (DNL)'],
  },
]

export const schoolProjects = [
  {
    title: 'Tableau de synthèse',
    description: 'La synthèse de mes compétences et situations professionnelles du BTS SIO.',
    href: '/portfolio/documents/REMPLACER-TABLEAU-DE-SYNTHESE.pdf',
    linkLabel: 'Ajouter le tableau de synthèse',
    linkPlaceholder: true,
  },
  {
    title: 'AP-1',
    description: 'Premier atelier professionnel réalisé pendant le BTS SIO.',
    href: '/portfolio/documents/REMPLACER-AP-1.pdf',
    linkLabel: 'Ajouter le projet AP-1',
    linkPlaceholder: true,
  },
  {
    title: 'AP-2',
    description: 'Deuxième atelier professionnel réalisé pendant le BTS SIO.',
    href: '/portfolio/documents/REMPLACER-AP-2.pdf',
    linkLabel: 'Ajouter le projet AP-2',
    linkPlaceholder: true,
  },
  {
    title: 'AP-3',
    description: 'Troisième atelier professionnel réalisé pendant le BTS SIO.',
    href: '/portfolio/documents/REMPLACER-AP-3.pdf',
    linkLabel: 'Ajouter le projet AP-3',
    linkPlaceholder: true,
  },
  {
    title: 'AP-4',
    description: 'Quatrième atelier professionnel réalisé pendant le BTS SIO.',
    href: '/portfolio/documents/REMPLACER-AP-4.pdf',
    linkLabel: 'Ajouter le projet AP-4',
    linkPlaceholder: true,
  },
]

export const technologyVeilles = [
  { number: '01', title: 'Les paiements en ligne', description: 'Comprendre les technologies, les parcours utilisateur et les enjeux de sécurité qui rendent un paiement numérique fiable.', tags: ['Sécurité', 'Web', 'UX'], pdfHref: '/portfolio/documents/REMPLACER-VEILLE-PAIEMENTS-EN-LIGNE.pdf', pdfLabel: 'Télécharger la veille (PDF)' },
  { number: '02', title: 'Les architectures microservices', description: 'Observer comment les applications modernes répartissent leurs responsabilités pour gagner en souplesse et en résilience.', tags: ['Architecture', 'API', 'Scalabilité'], pdfHref: '/portfolio/documents/REMPLACER-VEILLE-MICROSERVICES.pdf', pdfLabel: 'Télécharger la veille (PDF)' },
]

export const watchContent = {
  eyebrow: 'Curiosité continue',
  title: 'Veilles technologiques',
  description: 'Deux sujets suivis pour comprendre les évolutions qui transforment les applications et leurs usages.',
}

export const skillGroups = [
  {
    title: 'Langages & frameworks',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Angular', icon: 'angular' },
      { name: 'React.js', icon: 'react' },
      { name: 'PHP', icon: 'php' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Bash', icon: 'gnubash' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    title: 'DevOps & outils',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitLab', icon: 'gitlab' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'JFrog Artifactory', icon: 'jfrog' },
      { name: 'Jira', icon: 'jira' },
      { name: 'Playwright', icon: 'playwright' },
      { name: 'Digital.ai Release', icon: 'digital-ai' },
      { name: 'MariaDB', icon: 'mariadb' },
      { name: 'Linux', icon: 'linux' },
      { name: 'SSH / SFTP', icon: 'ssh-sftp' },
      { name: 'MCP Server', icon: 'modelcontextprotocol' },
      { name: 'Roo Code', icon: 'roo-code' },
    ],
  },
]

export const skillsContent = {
  eyebrow: 'Outils et technologies',
  title: 'Les outils de mon parcours.',
  description: 'Les outils que j’ai déjà manipulés ou que je souhaite approfondir au fil de mes projets.',
}
