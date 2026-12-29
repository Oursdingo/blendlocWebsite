// =============================================
// « Là où nous intervenons » : les trois domaines.
// Chaque domaine mène à la page Réalisations filtrée (?domaine=…).
// =============================================

export const DOMAINES = [
  {
    id: 'academique',
    name: 'Secteur académique',
    text: 'Universités, grandes écoles et centres de formation : nous vous aidons à attirer les étudiants et à faire vivre votre campus.',
    image: '/assets/photos/digital.jpeg',
    focus: '70% 40%',
  },
  {
    id: 'entreprises',
    name: 'Entreprises et marques',
    text: 'Lancer un produit, gagner en notoriété, trouver de nouveaux clients : nous portons votre marque en ligne et sur le terrain.',
    image: '/assets/photos/branding.jpeg',
    focus: '50% 30%',
  },
  {
    id: 'impact',
    name: 'Organisations à fort impact',
    text: 'ONG, institutions et projets citoyens : nous donnons à votre cause les mots et les images qui mobilisent.',
    image: '/assets/photos/evenementiel.jpeg',
    focus: '50% 60%',
  },
];

export const DOMAINES_BY_ID = Object.fromEntries(DOMAINES.map((d) => [d.id, d]));
