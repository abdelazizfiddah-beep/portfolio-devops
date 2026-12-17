export interface Step {
  period: string;
  title: string;
  detail: string;
  direction: boolean;
}

export const timeline: Step[] = [
  {
    period: 'Début de carrière',
    title: 'Téléphonie et Internet',
    detail: 'Vente et relation client. Apprendre à écouter avant de proposer.',
    direction: true,
  },
  {
    period: '12 ans',
    title: 'Restauration',
    detail:
      'De la gastronomie à la restauration rapide, en direction ou adjoint. Équipes, stocks, coups de feu.',
    direction: true,
  },
  {
    period: '10 ans',
    title: 'Commercial',
    detail:
      'Deux sociétés. Prospection, négociation, fidélisation, pilotage d\'équipe, en direction ou adjoint.',
    direction: true,
  },
  {
    period: '11 ans',
    title: 'Grande distribution',
    detail: 'Gestion, organisation, management d\'équipe et sens du résultat.',
    direction: true,
  },
  {
    period: 'Reconversion',
    title: 'Développement web et mobile (DWWM)',
    detail: 'Titre professionnel obtenu. HTML, CSS, JavaScript, PHP, SQL, Symfony, Angular.',
    direction: false,
  },
  {
    period: 'Aujourd\'hui',
    title: 'DevOps, DevSecOps et automatisation IA',
    detail: 'Linux, Docker, CI/CD, Terraform, Ansible, Python et agents IA. Formation en cours.',
    direction: false,
  },
];
