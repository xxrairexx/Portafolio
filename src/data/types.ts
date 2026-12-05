/** Texto con fragmentos resaltados: los strings van normales y { strong } va en negrita. */
export type RichText = (string | { strong: string })[];

export interface Profile {
  welcome: string;
  name: string;
  fullName: string;
  role: string;
  title: string;
  description: RichText;
  quote: string;
  email: string;
  location: string;
  githubUser: string;
  github: string;
  linkedin: string;
  cv: string;
}

export interface Experience {
  role: string;
  company: string;
  description: string;
  date?: string;
}

export type SkillCategory = 'Frontend' | 'Backend' | 'IA' | 'Herramientas';

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Project {
  title: string;
  url: string;
  description: string;
  image?: string;
  alt?: string;
  tech: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
