# Portafolio

Portafolio personal construido con Astro y Tailwind CSS.

## Estructura del proyecto

```text
proyecto/
├── public/                          # Archivos estáticos servidos sin procesar
│   ├── favicon.svg
│   └── images/                      # Capturas de los proyectos (.webp)
├── src/
│   ├── components/
│   │   ├── cards/                   # ExperienceCard, ProjectCard, SkillCard
│   │   ├── layout/                  # Header, Footer, BackToTop
│   │   ├── sections/                # Hero, Experience, Projects, Skills, Contact
│   │   └── ui/                      # Section (contenedor común), CarouselButton
│   ├── data/                        # Contenido del portafolio (editar aquí)
│   │   ├── profile.ts               # Datos personales, textos del hero y metadatos del sitio
│   │   ├── experience.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── nav.ts                   # Enlaces del menú
│   │   ├── types.ts                 # Tipos compartidos
│   │   └── index.ts                 # Reexporta todo: import { PROFILE } from "../data"
│   ├── layouts/
│   │   └── Layout.astro             # Estructura compartida de las páginas
│   ├── pages/
│   │   └── index.astro              # Página principal (ruta "/")
│   ├── scripts/                     # Lógica del navegador (TypeScript)
│   │   ├── themeToggle.ts           # Tema claro/oscuro
│   │   ├── backToTop.ts             # Botón "volver arriba"
│   │   ├── heroNetwork.ts           # Animación de red de puntos del hero
│   │   └── skillsCarousel.ts        # Carrusel infinito de habilidades
│   ├── styles/
│   │   └── globals.css              # Estilos globales y componentes de Tailwind
│   └── utils/
│       └── skillIcons.ts            # Tecnología → icono Devicon
├── astro.config.mjs
├── postcss.config.mjs               # Necesario para que Tailwind se procese
├── tailwind.config.js
├── tsconfig.json
└── vercel.json
```

## Requisitos

- Node.js 22.23.4 o posterior
- pnpm

## Desarrollo

```sh
pnpm install
pnpm dev
```

Para generar y comprobar la versión de producción:

```sh
pnpm build
pnpm preview
```

## Editar el contenido

Todo el texto, enlaces, proyectos y habilidades están en `src/data/`. Los componentes
solo muestran esos datos, así que no hace falta tocarlos para actualizar el portafolio.
Las imágenes nuevas van en `public/images/` (nombres en minúsculas y con guiones).
