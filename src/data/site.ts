export const site = {
  name: 'Abdelazize Fiddah',
  title: 'Abdelazize Fiddah | DevOps & AI Automation pour TPE/PME',
  description:
    'Freelance DevOps et automatisation IA pour TPE/PME en France et en Algérie. Pipelines CI/CD, Docker, automatisation de processus, agents IA. 30 ans de direction et de relation client.',
  locale: 'fr_FR',
  location: 'Allier (03), France',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL ?? 'abdelazize.fiddah.devops@gmail.com',
  github: import.meta.env.PUBLIC_GITHUB_URL ?? 'https://github.com/abdelazizfiddah-beep',
  linkedin: import.meta.env.PUBLIC_LINKEDIN_URL ?? 'https://www.linkedin.com/in/abdelazize-fiddah',
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '6cb11713-c2a4-4817-acaf-f3f24a9c9328',
};

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#projets', label: 'Projets' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#stack', label: 'Stack' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
];
