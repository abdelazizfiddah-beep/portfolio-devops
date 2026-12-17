export interface Service {
  title: string;
  problem: string;
  benefit: string;
  tech: string[];
}

export const services: Service[] = [
  {
    title: 'Mises en ligne sans stress',
    problem: "Chaque mise à jour du site ou de l'application est un moment d'angoisse.",
    benefit:
      "Un pipeline qui teste et publie automatiquement. Une erreur est bloquée avant d'atteindre vos clients.",
    tech: ['GitHub Actions', 'GitLab CI'],
  },
  {
    title: 'Des applications qui tournent partout pareil',
    problem: '« Chez moi ça marche » : le classique qui coûte des heures.',
    benefit:
      "Votre application est empaquetée une fois et se lance à l'identique sur chaque machine ou serveur.",
    tech: ['Docker', 'Kubernetes'],
  },
  {
    title: 'Un serveur reconstruit en quelques minutes',
    problem: 'Le jour où le serveur tombe, personne ne sait plus comment il était configuré.',
    benefit:
      "Votre infrastructure est décrite dans des fichiers versionnés. On la recrée à l'identique, sans mémoire humaine.",
    tech: ['Terraform', 'Ansible'],
  },
  {
    title: 'Fini les saisies en double',
    problem: 'Devis, factures, relances, exports : des heures de copier-coller chaque semaine.',
    benefit:
      'Vos outils se parlent. Les tâches répétitives partent toutes seules, avec une trace de ce qui a été fait.',
    tech: ['n8n', 'Python', 'APIs'],
  },
  {
    title: 'Un assistant IA qui connaît votre métier',
    problem: 'Les réponses types, le tri des demandes et les comptes rendus prennent un temps fou.',
    benefit:
      'Un agent IA branché sur vos process, avec validation humaine aux étapes sensibles. Modèles locaux possibles si vos données doivent rester chez vous.',
    tech: ['Claude', 'GPT', 'Ollama'],
  },
  {
    title: 'Un audit sécurité sans jargon',
    problem: 'Mots de passe partagés, sauvegardes jamais testées, accès jamais retirés.',
    benefit:
      'Un état des lieux clair, classé par urgence, puis les corrections les plus rentables mises en place.',
    tech: ['DevSecOps', 'Linux', "Tests d'intrusion de base"],
  },
  {
    title: 'Des équipes à l’aise avec leurs outils',
    problem: 'Un outil livré mais jamais adopté : chacun garde ses anciennes habitudes.',
    benefit:
      'À chaque livraison, une prise en main avec vos équipes : chacun refait les gestes, reçoit un guide d’une page, et un référent est désigné chez vous. Ensuite, un accompagnement si vous le souhaitez, et des ateliers pour une équipe sur demande.',
    tech: ['Prise en main', 'Guides pratiques', 'Accompagnement'],
  },
  {
    title: 'Un site web sur mesure, pas un modèle',
    problem:
      'Les modèles tout faits se ressemblent, se chargent lentement et ne collent pas à votre activité.',
    benefit:
      'Un site conçu pour votre métier : rapide, lisible sur téléphone, sécurisé et que vous pouvez faire évoluer. Je le développe, le mets en ligne et le maintiens.',
    tech: ['Symfony', 'Angular', 'Astro'],
  },
];
