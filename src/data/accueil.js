// =============================================
// Contenus de l'accueil : carrousel, démarche, chiffres.
// =============================================

// Quatre diapositives : la promesse de l'agence, puis trois de ses métiers.
export const SLIDES = [
  {
    id: 'promesse',
    title: 'Faites-vous connaître. Faites-vous choisir.',
    text: "Événements, image, publicité et outils numériques : une seule équipe, à Ouagadougou, pour faire grandir votre marque.",
    image: '/assets/illustrations/equipe.webp',
    focus: '76% 40%',
    secondary: { to: '/realisations', label: 'Voir nos réalisations' },
  },
  {
    id: 'presence-digitale',
    title: 'Votre public est déjà en ligne. Allons lui parler.',
    text: 'Réseaux sociaux, contenus et site web : nous animons votre présence pour que l\'on vous suive, et que l\'on vous appelle.',
    image: '/assets/illustrations/presence-digitale.webp',
    focus: '50% 30%',
    secondary: { to: '/services#presence-digitale', label: 'Découvrir ce pôle' },
  },
  {
    id: 'branding',
    title: 'Une identité que l\'on reconnaît au premier regard.',
    text: 'Logo, charte graphique et supports de communication, pour une marque cohérente partout où on la croise.',
    image: '/assets/illustrations/branding.webp',
    focus: '50% 25%',
    secondary: { to: '/services#branding', label: 'Découvrir ce pôle' },
  },
  {
    id: 'publicite',
    title: 'Votre message, là où les gens vivent.',
    text: 'Campagnes, affichage et activation terrain : nous allons à la rencontre de votre public, jusque dans la rue.',
    image: '/assets/illustrations/publicite.webp',
    focus: '50% 25%',
    secondary: { to: '/services#publicite', label: 'Découvrir ce pôle' },
  },
];

// Présentation, juste après le bandeau des métiers.
export const PRESENTATION = {
  title: 'Le terrain nous a appris à parler aux gens',
  paragraphs: [
    "Blendbloc est née sur le terrain, dans les tribunes, les salles de cérémonie et les rues de Ouagadougou. Nous y avons appris une chose simple : un public ne se décrète pas, il se gagne, avec un message juste et une exécution sans fausse note.",
    "Cette exigence nous suit sur chaque projet, qu'il s'agisse d'un événement, d'un logo, d'une campagne ou d'une application. Six métiers sous un même toit, une seule équipe à vos côtés, et un résultat dont vous pouvez être fier.",
  ],
};

// Appel à l'action, avant le pied de page.
export const INVITATION = {
  title: 'Vous avez un projet ? Racontez-le-nous.',
  text: "Une idée précise ou une simple envie de mieux faire suffit pour commencer. Nous vous écoutons, nous vous posons les bonnes questions et nous vous répondons sous 24 h.",
};

// Les trois mots de la signature, dans l'ordre réel du travail.
export const DEMARCHE = {
  title: 'Notre démarche',
  intro: "Connecter, Captiver, Convertir : ces trois mots sont notre signature. Ce sont aussi les trois temps de chaque projet que vous nous confiez.",
  steps: [
    {
      title: 'Connecter',
      text: 'Avant de créer, nous écoutons. Qui est votre public, où le trouver, qu\'attend-il de vous ? Les réponses décident du message, du canal et du moment.',
    },
    {
      title: 'Captiver',
      text: "Une image forte, une phrase juste, une rencontre sur le terrain : nous créons ce qui arrête le regard et donne envie d'en savoir plus.",
    },
    {
      title: 'Convertir',
      text: "L'attention n'a de valeur que si elle mène quelque part. Nous la transformons en clients, en inscriptions et en partenaires qui restent.",
    },
  ],
};

// À CONFIRMER avec l'agence : valeurs et lignes de contexte.
export const CHIFFRES = [
  {
    value: '32',
    label: 'institutions mobilisées',
    context: 'Universités, écoles, entreprises et organisations qui nous ont confié leurs publics.',
  },
  {
    value: '1 000',
    label: 'participants terrain',
    context: 'Plus de mille personnes réunies sur nos tournois, activations et cérémonies.',
  },
  {
    value: '40',
    label: 'partenaires engagés',
    context: 'Marques, médias et prestataires associés à nos projets.',
  },
  {
    value: '10',
    label: 'solutions digitales',
    context: 'Sites, applications et outils automatisés livrés à nos clients.',
  },
];

// Page À propos : ce qui fait la différence.
export const DIFFERENCES = [
  { title: 'Les publics jeunes et étudiants', text: 'Nous connaissons leurs codes et leurs canaux, et nous savons ce qui les fait se déplacer.' },
  { title: 'Le terrain et le digital, ensemble', text: "Ce qui se passe dans la salle se prolonge en ligne, avec la même équipe et le même message." },
  { title: 'Une mobilisation rapide', text: 'Public, partenaires, équipes : nous savons réunir les bonnes personnes, même quand le temps presse.' },
  { title: 'Des résultats mesurables', text: 'Nous fixons des objectifs clairs dès le départ, puis nous regardons avec vous ce que chaque action rapporte.' },
  { title: "De la stratégie à l'exécution", text: 'Celui qui pense votre projet est aussi celui qui le mène jusqu\'au bout. Rien ne se perd en route.' },
  { title: 'Une présence locale', text: 'Nous travaillons dans plusieurs villes du Burkina Faso, au plus près de ceux à qui vous parlez.' },
];
