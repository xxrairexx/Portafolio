import type { Profile } from './types';

const githubUser = 'xxrairexx';

// Única fuente de verdad de los datos personales: nombre, contacto y textos de presentación.
export const PROFILE: Profile = {
  welcome: 'Hola, soy ',
  name: 'Jaider Quintero',
  fullName: 'Jaider Julian Quintero',
  role: 'Programador Junior',
  title: 'Programador Junior | Diseñador apasionado por la tecnología',
  description: [
    'Construyo ',
    { strong: 'interfaces modernas y prototipos' },
    ' como la mejor forma de ',
    { strong: 'aprender haciendo.' },
    ' Me apasiona seguir de cerca hacia dónde va la tecnología y entender cómo funcionan las cosas por dentro. Desde niño practiqué ',
    { strong: 'ajedrez' },
    ', lo que me dejó el hábito de ',
    { strong: 'pensar varios pasos adelante' },
    ', analizar patrones y disfrutar resolviendo problemas complejos.',
  ],
  quote: 'Creo en transformar ideas complejas en interfaces elegantes y funcionales.',
  email: 'jaiderjulian0711@gmail.com',
  location: 'Bucaramanga, Colombia',
  githubUser,
  github: `https://github.com/${githubUser}`,
  linkedin: 'https://www.linkedin.com/in/jaider-julian-quintero-rosas-98b0a334b/',
  cv: 'https://drive.google.com/file/d/1uK5WBG2BUU4CK2KLrzdApUTrKZyyGvvo/view?usp=sharing',
};

// Metadatos del sitio (título y descripción por defecto de las páginas).
export const SITE = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description:
    'Portafolio de Jaider Quintero, estudiante de Ingeniería de Sistemas en la UIS y creador de aplicaciones independientes. Conoce sus proyectos, experiencia y tecnologías.',
};
