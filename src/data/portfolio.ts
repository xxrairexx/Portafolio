// Tu información profesional - Jaider Julian Quintero Rosas
export const PROFILE = {
  welcome: "Hey, Soy ",
  name: "Jaider Quintero",
  title: "Programador Junior | Diseñador apasionado por la tecnología",
  description: "Construyo interfaces modernas y prototipos como la mejor forma de aprender haciendo. Me apasiona seguir de cerca hacia dónde va la tecnología y entender cómo funcionan las cosas por dentro. Desde niño practiqué ajedrez, lo que me dejó el hábito de pensar varios pasos adelante, analizar patrones y disfrutar resolviendo problemas complejos.",
  email: "jaiderjulian0711@gmail.com",
  location: "Bucaramanga, Colombia",
  github: "https://github.com/xxrairexx",
  linkedin: "https://linkedin.com/in/jaiderjulian",
  cv: "https://drive.google.com/file/d/1uK5WBG2BUU4CK2KLrzdApUTrKZyyGvvo/view?usp=sharing",
};

export const EXPERIENCE = [
  { role: 'Participante del Semillero CAGE-SC3', date: '2026 – Presente', company: 'Supercomputación · UIS', description: 'Desarrollo de interfaces para visualizar datos de computación de alto rendimiento.' },
  { role: 'Estudiante de Ingeniería de Sistemas', date: '2021 – Presente', company: 'Universidad Industrial de Santander', description: 'Curso noveno semestre de Ingeniería de Sistemas en la UIS.' },
  { role: 'Creador de aplicaciones independientes', date: '', company: 'Proyectos propios', description: 'Diseño y desarrollo aplicaciones independientes como Flota Abisal, Jelly X y SurtiYa Colombia.' },
];

type Category = 'Frontend' | 'Backend' | 'Base de datos' | 'Herramientas' | 'Móvil' | 'IA';
export interface Skill { name: string; category: Category }
export const SKILLS: Skill[] = [
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Astro', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Python', category: 'IA' },
  { name: 'TensorFlow', category: 'IA' },
  { name: 'Hugging Face', category: 'IA' },
  { name: 'C++', category: 'Backend' },
  { name: 'Java', category: 'Backend' },
  { name: 'Git', category: 'Herramientas' },
  { name: 'GitHub', category: 'Herramientas' },
  { name: 'VSCode', category: 'Herramientas' },
  { name: 'npm/yarn', category: 'Herramientas' },
  { name: 'Linux', category: 'Herramientas' },
];

export interface Project {
  title: string;
  url: string;
  image?: string;
  alt?: string;
  tech: { name: string; use: string }[];
}
export const PROJECTS: Project[] = [
  { title: 'Flota Abisal', url: 'https://flota-abisal.vercel.app/',image: '/images/Flota_Abisal.webp', alt: 'Vista de la aplicación Flota Abisal', tech: [
    { name: 'HTML5', use: 'estructura de la aplicación' }, { name: 'CSS3', use: 'diseño adaptable' }, { name: 'JavaScript', use: 'interacción' },
  ] },
  { title: 'Jelly X', url: 'https://jelly-x.vercel.app/', image: '/images/Jelly-X.webp', alt: 'Vista de la tienda en línea Jelly X', tech: [
    { name: 'HTML5', use: 'estructura del catálogo' }, { name: 'CSS3', use: 'diseño adaptable' }, { name: 'JavaScript', use: 'interacción' },
  ] },
  { title: 'SurtiYa Colombia', url: 'https://surtiyacolombia.vercel.app/', image: '/images/Surtiya-Colombia.webp', alt: 'Vista de la tienda en línea SurtiYa Colombia', tech: [
    { name: 'HTML5', use: 'estructura del catálogo' }, { name: 'CSS3', use: 'diseño adaptable' }, { name: 'JavaScript', use: 'interacción' },
  ] },
  { title: 'Calzado Bless', url: 'https://calzado-bless.onrender.com', image: '/images/calzado-bless.webp', alt: 'Vista de la tienda en línea Calzado Bless', tech: [
    { name: 'HTML5', use: 'estructura del catálogo' }, { name: 'CSS3', use: 'diseño adaptable' }, { name: 'JavaScript', use: 'interacción' },
  ] },
];
