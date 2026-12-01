// Mapeo de tecnologías a clases de Devicon
export const SKILL_ICONS: Record<string, string> = {
  // Frontend
  'HTML5': 'devicon-html5-plain colored',
  'CSS3': 'devicon-css3-plain colored',
  'JavaScript': 'devicon-javascript-plain colored',
  'Astro': 'devicon-astro-plain colored',
  'Tailwind CSS': 'devicon-tailwindcss-plain colored',
  'TypeScript': 'devicon-typescript-plain colored',
  'Web Performance': 'devicon-chrome-plain colored',

  // IA/ML
  'Python': 'devicon-python-plain colored',
  'TensorFlow': 'devicon-tensorflow-original colored',
  'C++': 'devicon-cplusplus-plain colored',
  'Java': 'devicon-java-plain colored',
  'Hugging Face': 'devicon-pytorch-original colored',
  'Model Integration': 'devicon-python-plain colored',
  'Data Visualization': 'devicon-d3js-plain colored',
  'Data Analysis': 'devicon-python-plain colored',
  'NLP': 'devicon-python-plain colored',
  'Computer Vision': 'devicon-python-plain colored',
  'Automation': 'devicon-python-plain colored',

  // Tools
  'Git': 'devicon-git-plain colored',
  'GitHub': 'devicon-github-original',
  'VSCode': 'devicon-vscode-plain colored',
  'Figma': 'devicon-figma-plain colored',
  'npm/yarn': 'devicon-npm-original-wordmark colored',
  'Linux': 'devicon-linux-plain colored',
  'Dev Tools': 'devicon-chrome-plain colored',

  // Proyectos
  'D3.js': 'devicon-d3js-plain colored',
  'WebSockets': 'devicon-javascript-plain colored',
  'Stripe API': 'devicon-javascript-plain colored',
  'Supabase': 'devicon-postgresql-plain colored',
  'OpenAI': 'devicon-python-plain colored',
  'Responsive Design': 'devicon-css3-plain colored',
  'Discord.py': 'devicon-python-plain colored',
  'Chart.js': 'devicon-javascript-plain colored',
  'Three.js': 'devicon-javascript-plain colored',
};

export const getSkillIcon = (skillName: string): string => {
  return SKILL_ICONS[skillName] || 'devicon-devicon-plain';
};
