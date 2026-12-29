// =============================================
// Réalisations : accueil (les cinq premières), page Réalisations, fiches projet.
// ---------------------------------------------
// Pour ajouter un projet :
//   1. Déposez la photo dans public/assets/realisations/
//   2. Ajoutez un objet ci-dessous (le premier de la liste est mis en grand sur l'accueil).
//   type    : le genre de projet, affiché sous le nom
//   service : id du pôle dans data/services.js, ou null si aucun ne correspond
//   domaine : academique | entreprises | impact
//   badge   : initiale et couleur du client, en attendant son logo (logo: '/assets/…' le remplace).
//
// À CONFIRMER avec l'agence : client et domaine de chaque projet, et l'accord
// des clients pour montrer leur logo.
// =============================================

export const PROJETS = [
  {
    slug: 'finale-dream-league',
    title: 'Finale de la Dream League',
    client: 'Dream League',
    type: 'Événementiel',
    service: 'evenementiel',
    domaine: 'entreprises',
    place: 'Ouagadougou',
    year: '2025',
    summary: 'Une finale, un trophée et des tribunes en fête : nous avons organisé la soirée, puis nous l\'avons racontée en photos et sur les réseaux sociaux.',
    tasks: ['Organisation de la finale', 'Cérémonie de remise du trophée', 'Couverture photo', 'Animation des réseaux sociaux'],
    image: '/assets/photos/landing_photo.jpeg',
    alt: 'Joueurs et supporters célébrant le trophée de la Dream League',
    focus: '50% 35%',
    badge: { initial: 'D', color: '#1f3550' },
  },
  {
    slug: 'campagne-never-give-up',
    title: 'Campagne « Never Give Up »',
    client: 'Never Give Up',
    type: 'Activation terrain',
    service: 'publicite',
    domaine: 'academique',
    place: 'Ouagadougou',
    year: '2025',
    summary: 'Un message d\'encouragement porté dans la rue, au contact des jeunes, avec des supports imprimés et des t-shirts à ses couleurs.',
    tasks: ['Sensibilisation de proximité', 'Supports imprimés', 'Textiles de campagne', 'Mobilisation des jeunes'],
    image: '/assets/photos/digital.jpeg',
    alt: 'Jeunes portant les t-shirts de la campagne « Never Give Up »',
    focus: '60% 35%',
    badge: { initial: 'N', color: '#17140e' },
  },
  {
    slug: 'ceremonie-et-conference',
    title: 'Cérémonie et conférence',
    client: null,
    type: 'Événementiel',
    service: 'evenementiel',
    domaine: 'impact',
    place: 'Ouagadougou',
    year: '2025',
    summary: 'De l\'invitation à l\'installation en salle, nous avons pris soin de chaque invité pour que la cérémonie se déroule sereinement.',
    tasks: ['Accueil du public', 'Mise en place de la salle', 'Mobilisation des invités'],
    image: '/assets/photos/evenementiel.jpeg',
    alt: 'Invitées installées dans la salle pendant la cérémonie',
    focus: '50% 55%',
    badge: { initial: 'C', color: '#7a3e1d' },
  },
  {
    slug: 'mobilisation-des-supporters',
    title: 'Mobilisation des supporters',
    client: 'Dream League',
    type: 'Activation terrain',
    service: 'publicite',
    domaine: 'entreprises',
    place: 'Ouagadougou',
    year: '2025',
    summary: 'Une compétition se joue aussi en tribune : nous avons animé et engagé le public du premier au dernier match.',
    tasks: ['Animation des tribunes', 'Engagement du public', 'Présence sur toute la compétition'],
    image: '/assets/photos/marketing.jpeg',
    alt: 'Supporters attentifs dans les tribunes',
    focus: '50% 40%',
    badge: { initial: 'D', color: '#1f3550' },
  },
  {
    slug: 'animation-mascotte',
    title: 'Animation mascotte',
    client: null,
    type: 'Activation terrain',
    service: 'publicite',
    domaine: 'entreprises',
    place: 'Ouagadougou',
    year: '2025',
    summary: 'Une mascotte, des sourires et des photos souvenirs : une façon simple d\'approcher les familles et les jeunes.',
    tasks: ['Mascotte', 'Animations pour les familles et les jeunes'],
    image: '/assets/photos/branding.jpeg',
    alt: 'Mascotte saluant le public au bord du terrain',
    focus: '50% 30%',
    badge: { initial: 'A', color: '#2f5141' },
  },
  {
    slug: 'identite-et-tenues-blendbloc',
    title: 'Identité et tenues Blendbloc',
    client: 'Blendbloc',
    type: 'Identité visuelle',
    service: 'branding',
    domaine: 'entreprises',
    place: 'Ouagadougou',
    year: '2026',
    summary: "Nous nous appliquons ce que nous conseillons : notre identité, déclinée sur les tenues de l'équipe et mise en image lors d'un shooting officiel.",
    tasks: ["Déclinaison de l'identité visuelle", "Tenues de l'équipe", 'Shooting officiel'],
    image: '/assets/photos/aboutUs.jpeg',
    alt: "L'équipe Blendbloc dans ses tenues aux couleurs de l'agence",
    focus: '50% 25%',
    badge: { initial: 'B', color: '#b07d0a' },
  },
];

export const findProjet = (slug) => PROJETS.find((p) => p.slug === slug);
