# Portafolio

Portafolio personal construido con Astro y Tailwind CSS.

## Estructura del proyecto

```text
Portafolio/
├── public/                         # Archivos estáticos servidos sin procesar
│   ├── favicon.svg                 # Icono del sitio
│   └── images/                     # Imágenes y otros recursos públicos
├── src/
│   ├── assets/                     # Recursos procesados por Astro
│   ├── components/                 # Componentes reutilizables de la interfaz
│   │   ├── Header.astro            # Navegación principal
│   │   ├── Footer.astro            # Pie de página
│   │   └── ProjectCard.astro       # Tarjeta de proyecto
│   ├── data/
│   │   └── portfolio.js            # Contenido y datos del portafolio
│   ├── layouts/
│   │   └── Layout.astro            # Estructura compartida de las páginas
│   ├── pages/
│   │   └── index.astro             # Página principal (ruta "/")
│   └── styles/
│       └── global.css              # Estilos globales y configuración de Tailwind
├── .gitignore                      # Archivos excluidos de Git
├── astro.config.mjs                # Configuración de Astro e integraciones
├── package.json                    # Scripts y dependencias del proyecto
├── pnpm-lock.yaml                  # Versiones fijadas de las dependencias
├── tailwind.config.mjs             # Configuración de Tailwind CSS
└── tsconfig.json                   # Configuración de TypeScript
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
