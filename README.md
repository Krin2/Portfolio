# Portfolio - Marcos Frigerio

Sitio personal de Marcos Frigerio, desarrollador Full Stack (React, TypeScript, Node.js / NestJS).
Disponible en español e inglés, con tema claro/oscuro.

**Sitio:** https://krin2.github.io/Portfolio/

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, i18next. Tests con Vitest y Testing Library.
Se despliega en GitHub Pages con GitHub Actions.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm test         # tests
npm run lint     # ESLint
npm run build    # typecheck + build en dist/
```

## Dónde editar el contenido

| Qué                                | Dónde                                |
| ---------------------------------- | ------------------------------------ |
| Textos en español e inglés         | `src/locales/es.json`, `en.json`     |
| Experiencia (fechas y tecnologías) | `src/data/experience.ts`             |
| Habilidades e idiomas              | `src/data/skills.ts`                 |
| Proyectos y cursos                 | `src/data/projects.ts`, `courses.ts` |
| Contacto y enlaces                 | `src/data/contact.ts`                |
| CV en PDF (se actualizan a mano)   | `public/cv/`                         |

`es.json` y `en.json` deben tener las mismas claves; un test lo verifica.

## Privacidad

No se publican teléfono ni dirección. El contacto es por email, LinkedIn y GitHub.
