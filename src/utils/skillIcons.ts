// Mapeo de tecnologías a clases de Devicon (solo las que se usan en el sitio).
const SKILL_ICONS: Record<string, string> = {
  HTML5: 'devicon-html5-plain colored',
  CSS3: 'devicon-css3-plain colored',
  JavaScript: 'devicon-javascript-plain colored',
  TypeScript: 'devicon-typescript-plain colored',
  Astro: 'devicon-astro-plain colored',
  'Tailwind CSS': 'devicon-tailwindcss-plain colored',
  Python: 'devicon-python-plain colored',
  'C++': 'devicon-cplusplus-plain colored',
  Java: 'devicon-java-plain colored',
  'Hugging Face': 'devicon-pytorch-original colored',
  Git: 'devicon-git-plain colored',
  GitHub: 'devicon-github-original',
  VSCode: 'devicon-vscode-plain colored',
  npm: 'devicon-npm-original-wordmark colored',
  Linux: 'devicon-linux-plain colored',
};

const FALLBACK_ICON = 'devicon-devicon-plain';

export const getSkillIcon = (skillName: string): string =>
  SKILL_ICONS[skillName] ?? FALLBACK_ICON;
