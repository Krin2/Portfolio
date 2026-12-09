export type ExperienceId = 'condottieri' | 'intive' | 'freelanceEU' | 'renault' | 'vmc' | 'sami'
export type ExperienceCategory = 'software' | 'automation'

export interface Experience {
  id: ExperienceId
  category: ExperienceCategory
  /** Formato AAAA-MM (o solo AAAA); end null significa "hasta hoy" */
  start: string
  end: string | null
  technologies: string[]
}

// Los textos (cargo, lugar, descripcion, tareas) estan en locales/*.json bajo experience.items.<id>
export const experience: Experience[] = [
  {
    id: 'condottieri',
    category: 'software',
    start: '2023-09',
    end: null,
    technologies: [
      'React',
      'TypeScript',
      'Neo4j',
      'MariaDB',
      'MySQL',
      'AWS',
      'Storybook',
      'Tailwind',
    ],
  },
  {
    id: 'intive',
    category: 'software',
    start: '2021-04',
    end: '2023-08',
    technologies: [
      'Node.js',
      'TypeScript',
      'JavaScript',
      'NestJS',
      'Firebase',
      'Auth0',
      'Cypress',
      'GitHub Actions',
      'C#',
    ],
  },
  {
    id: 'freelanceEU',
    category: 'software',
    start: '2022-06',
    end: '2022-12',
    technologies: ['TypeScript', 'Auth0', 'Docker'],
  },
  {
    id: 'renault',
    category: 'automation',
    start: '2015',
    end: '2018',
    technologies: [],
  },
  {
    id: 'vmc',
    category: 'automation',
    start: '2018',
    end: '2021',
    technologies: ['HMI'],
  },
  {
    id: 'sami',
    category: 'automation',
    start: '2011',
    end: '2015',
    technologies: ['PLC', 'HMI'],
  },
]
