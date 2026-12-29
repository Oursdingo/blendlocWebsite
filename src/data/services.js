// =============================================
// Les six pôles : sous-menu, bandeau des métiers de l'accueil, page Services, formulaire.
//   name   : nom complet (page Services)
//   label  : nom court (menus, accueil, cartes)
//   offers : les prestations détaillées, d'après la liste fournie par l'agence
// Images d'illustration générées (public/assets/illustrations). Les vraies photos de l'agence
// restent dans les réalisations, les domaines et la page À propos.
// =============================================

export const SERVICES = [
  {
    id: 'presence-digitale',
    name: 'Présence digitale',
    label: 'Présence digitale',
    short: 'Des réseaux animés, des contenus soignés et un site que l\'on trouve.',
    intro: 'Votre public vous cherche en ligne avant de vous appeler. Nous faisons en sorte qu\'il vous trouve, et qu\'il ait envie de rester.',
    text: 'Une page inactive ou un site oublié parle de vous, en mal. Nous prenons en main votre présence de bout en bout : la ligne éditoriale, les publications, les réponses à votre communauté et le site qui les relie.',
    offers: [
      { title: 'Gestion des réseaux sociaux', text: 'Community management, animation et suivi quotidien de vos plateformes.' },
      { title: 'Création de contenus digitaux', text: 'Visuels, textes et vidéos conçus pour vos objectifs de communication.' },
      { title: 'Développement de la présence en ligne', text: 'Création et gestion de sites web, référencement et visibilité sur les moteurs de recherche.' },
    ],
    image: '/assets/illustrations/presence-digitale.webp',
    alt: 'Une community manager filme un artisan dans sa boutique avec un smartphone',
    focus: '50% 40%',
  },
  {
    id: 'branding',
    name: 'Branding et identité visuelle',
    label: 'Branding et identité',
    short: 'Un logo, une charte et des supports qui parlent d\'une seule voix.',
    intro: 'On vous juge en quelques secondes. Votre identité visuelle doit dire, dès le premier regard, que vous êtes sérieux.',
    text: 'Nous partons de ce que vous êtes et de ce que vous voulez que l\'on retienne. De là naissent un logo, des couleurs et des règles claires, puis tous les supports qui en découlent, du dépliant à la tenue de vos équipes.',
    offers: [
      { title: 'Création d\'identité de marque', text: 'Logo, univers graphique et charte graphique.' },
      { title: 'Supports de communication', text: 'Affiches, flyers, brochures, dépliants et documents institutionnels.' },
      { title: 'Déploiement et cohérence visuelle', text: 'Déclinaison de l\'identité sur l\'imprimé et le numérique, refonte et harmonisation graphique.' },
    ],
    image: '/assets/illustrations/branding.webp',
    alt: 'Deux graphistes comparent des épreuves imprimées et un nuancier',
    focus: '50% 30%',
  },
  {
    id: 'evenementiel',
    name: 'Organisation d\'événements',
    label: 'Événementiel',
    short: 'Tournois, cérémonies et conférences, organisés de bout en bout.',
    intro: 'Vos invités ne verront que la fête. Tout le reste, nous nous en occupons.',
    text: 'Le lieu, les partenaires, la logistique, l\'accueil : un événement réussi tient à mille détails que personne ne remarque. Une seule équipe les prépare et les coordonne, de l\'idée à la dernière lumière éteinte, pour que vous puissiez profiter du moment.',
    offers: [
      { title: 'Cérémonies et conférences', text: 'Conception, mise en place de la salle, invitations et accueil du public.' },
      { title: 'Tournois et compétitions', text: 'Organisation des rencontres, animation des tribunes et remise des trophées.' },
      { title: 'Logistique et coordination', text: 'Partenaires, matériel et équipes, réunis et suivis jusqu\'au jour J.' },
    ],
    image: '/assets/illustrations/evenementiel.webp',
    alt: 'Une cheffe de projet coordonne une soirée de gala',
    focus: '35% 30%',
  },
  {
    id: 'audiovisuel',
    name: 'Production audiovisuelle et couverture événementielle',
    label: 'Production audiovisuelle',
    short: 'Photos, vidéos et reportages qui prolongent vos temps forts.',
    intro: 'Un événement dure quelques heures. Ses images, elles, travaillent pour vous pendant des mois.',
    text: 'Nous captons les visages, les gestes et l\'ambiance, puis nous en tirons des contenus prêts à diffuser. Cérémonie, tournoi, interview ou film institutionnel : la prise de vue et le montage restent entre les mains de la même équipe.',
    offers: [
      { title: 'Photographie professionnelle', text: 'Couverture d\'événements, portraits, photographie institutionnelle et commerciale.' },
      { title: 'Production vidéo', text: 'Captation, interviews, reportages, vidéos institutionnelles et promotionnelles.' },
      { title: 'Postproduction', text: 'Montage, habillage et traitement, jusqu\'à la vidéo finalisée.' },
    ],
    image: '/assets/illustrations/audiovisuel.webp',
    alt: 'Un cadreur filme une interview dans une cour',
    focus: '45% 40%',
  },
  {
    id: 'publicite',
    name: 'Publicité et affichage',
    label: 'Publicité et affichage',
    short: 'Des campagnes visibles, de l\'écran jusqu\'au coin de la rue.',
    intro: 'Une bonne campagne se remarque, se comprend et se retient. Nous la concevons, nous la produisons et nous la mettons en place.',
    text: 'De l\'idée au panneau installé, vous suivez un seul projet avec un seul interlocuteur. Nos équipes vont aussi à la rencontre du public, là où un écran ne suffit pas.',
    offers: [
      { title: 'Conception publicitaire', text: 'Création de campagnes et de supports publicitaires.' },
      { title: 'Supports d\'affichage', text: 'Bâches, panneaux, kakémonos et supports imprimés.' },
      { title: 'Déploiement publicitaire', text: 'Affichage événementiel, campagnes de visibilité et activation terrain.' },
    ],
    image: '/assets/illustrations/publicite.webp',
    alt: 'Deux techniciens installent un panneau d\'affichage en ville',
    focus: '60% 35%',
  },
  {
    id: 'solutions-numeriques',
    name: 'Solutions numériques et transformation digitale',
    label: 'Solutions numériques',
    short: 'Des outils sur mesure qui simplifient le travail de vos équipes.',
    intro: 'Les tâches répétées, les fichiers en double et les relances oubliées coûtent cher. Un bon outil vous rend ce temps.',
    text: 'Nous observons d\'abord comment vous travaillez. Ensuite seulement, nous proposons : une application, une plateforme de gestion ou une simple connexion entre des outils que vous avez déjà.',
    offers: [
      { title: 'Développement de solutions numériques', text: 'Applications, plateformes et outils de gestion sur mesure.' },
      { title: 'Automatisation et intégration', text: 'Interconnexion de vos outils, automatisation des tâches et flux de travail plus fluides.' },
      { title: 'Conseil et digitalisation', text: 'Analyse des besoins et digitalisation des processus administratifs, commerciaux et opérationnels.' },
    ],
    image: '/assets/illustrations/solutions-numeriques.webp',
    alt: 'Un développeur présente un tableau de bord à une responsable',
    focus: '45% 35%',
  },
];

export const SERVICES_BY_ID = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
