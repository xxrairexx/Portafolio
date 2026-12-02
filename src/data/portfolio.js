// Tu información profesional - Jaider Julian Quintero Rosas
export const PROFILE = {
  welcome: "Hey, Soy ",
  name: "Jaider Quintero",
  title: "Programador Junior | Diseñador apacionado por la tecnología",
  description: "Construyo interfaces modernas y prototipos como la mejor forma de aprender haciendo. Me apasiona seguir de cerca hacia dónde va la tecnología y entender cómo funcionan las cosas por dentro. Desde niño practiqué ajedrez, lo que me dejó el hábito de pensar varios pasos adelante, analizar patrones y disfrutar resolviendo problemas complejos.",
  email: "jaiderjulian0711@gmail.com",
  phone: "3223016737",
  location: "Bucaramanga, Colombia",
  github: "https://github.com/xxrairexx",
  linkedin: "https://linkedin.com/in/jaiderjulian",
  whatsapp: "https://wa.me/573223016737",
  cv: "https://drive.google.com/file/d/1uK5WBG2BUU4CK2KLrzdApUTrKZyyGvvo/view?usp=sharing",
};

export const EXPERIENCE = [
  {
    role: "Participante del Semillero CAGE-SC3",
    date: "2026 - Presente",
    company: "Supercomputación - UIS",
    description:
      "Desarrollo de interfaces para visualización de datos de computación de alto rendimiento. Investigación en supercomputación y análisis de datos complejos.",
  },
  {
    role: "Desarrollador Frontend",
    date: "2025 - Presente",
    company: "Proyectos Académicos",
    description:
      "Creación de interfaces intuitivas para aplicaciones web. Integración de modelos de inteligencia artificial. Visualización de datos y dashboards interactivos.",
  },
  {
    role: "Estudiante de Ingeniería de Sistemas",
    date: "2021 - Presente",
    company: "Universidad Industrial de Santander (UIS)",
    description:
      "7 semestres cursados. Formación en programación, desarrollo web, algoritmos, visualización de datos y computación de alto rendimiento.",
  },
];

export const SKILLS = {
  frontend: [
    { name: "HTML5", icon: "devicon-html5-plain colored" },
    { name: "CSS3", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "Astro", icon: "devicon-astro-plain colored" },
    { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  ],
  ia_ml: [
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "TensorFlow", icon: "devicon-tensorflow-original colored" },
    { name: "C++", icon: "devicon-cplusplus-plain colored" },
    { name: "Java", icon: "devicon-java-plain colored" },
    { name: "Hugging Face", icon: "devicon-pytorch-original colored" },
  ],
  tools: [
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "GitHub", icon: "devicon-github-original" },
    { name: "VSCode", icon: "devicon-vscode-plain colored" },
    { name: "npm/yarn", icon: "devicon-npm-original-wordmark colored" },
    { name: "Linux", icon: "devicon-linux-plain colored" },
  ],
};

export const PROJECTS = [
  {
    id: 1,
    title: "Proyecto de Inteligencia Artificial",
    category: "ia",
    description: "Sistema de inteligencia artificial con análisis avanzado de datos. Implementación de modelos de machine learning con visualización en tiempo real.",
    image: "/images/proyecto-ia.webp",
    url: "https://github.com/xxrairexx/Proyecto_Ia/blob/main/IA1_E1_PRESUS_1_V2_2202040_2225110.ipynb",
    tech: ["Python", "TensorFlow", "Data Analysis", "Visualization"],
    github: "xxrairexx/Proyecto_Ia",
  },
  {
    id: 2,
    title: "Calzado Bless",
    category: "frontend",
    description: "Sitio web responsivo para tienda de calzado. Diseño limpio y funcional con navegación intuitiva y galería de productos.",
    image: "/images/calzado-bless.webp",
    url: "https://calzado-bless.onrender.com",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    github: "xxrairexx/calzado-bless",
  },
  {
    id: 3,
    title: "Chatbot para Discord en Español",
    category: "ia",
    description: "Bot inteligente para Discord con procesamiento de lenguaje natural en español. Interacción automática y respuestas contextuales.",
    image: "/images/chatbot-discord.webp",
    url: "https://github.com/xxrairexx/Bot-Discord  ",
    tech: ["Python", "Discord.py", "NLP", "Automation"],
    github: "xxrairexx/chatbot-discord",
  },
];
