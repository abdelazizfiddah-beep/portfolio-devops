export interface StackGroup {
  name: string;
  items: string[];
}

export const stack: StackGroup[] = [
  { name: 'Systèmes', items: ['Linux', 'WSL / Ubuntu', 'Windows'] },
  { name: 'Conteneurs', items: ['Docker', 'Kubernetes'] },
  { name: 'CI/CD', items: ['GitHub Actions', 'GitLab CI'] },
  { name: 'Cloud', items: ['AWS', 'Azure'] },
  { name: 'Infrastructure as Code', items: ['Terraform', 'Ansible'] },
  { name: 'Sécurité', items: ['DevSecOps', 'Tests d\'intrusion de base'] },
  { name: 'Langages', items: ['Python', 'PHP', 'Node.js', 'Angular', 'C/C++ (bases)'] },
  { name: 'IA', items: ['Ollama', 'IA locale', 'Agents Claude et GPT'] },
];
