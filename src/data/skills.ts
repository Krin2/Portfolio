export type SkillCategory =
  'frontend' | 'backend' | 'data' | 'security' | 'cloud' | 'emerging' | 'automation'

/** Habilidades cuyo nombre se traduce: texto en locales/*.json bajo skills.labels.<clave> */
export type SkillLabel =
  | 'responsiveUi'
  | 'firebaseAuth'
  | 'accessManagement'
  | 'authMigrations'
  | 'rag'
  | 'aiAssisted'
  | 'llmApps'
  | 'genAi'

/** Un nombre propio de tecnologia (igual en todos los idiomas) o una etiqueta traducible */
export type Skill = string | { label: SkillLabel }

export interface SkillGroup {
  category: SkillCategory
  skills: Skill[]
}

// Mismos grupos y orden que el CV; sin niveles numericos
export const skillGroups: SkillGroup[] = [
  {
    category: 'frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'Storybook', { label: 'responsiveUi' }],
  },
  { category: 'backend', skills: ['Node.js', 'NestJS', 'C#', '.NET', 'REST APIs'] },
  { category: 'data', skills: ['Neo4j', 'MariaDB', 'MySQL'] },
  {
    category: 'security',
    skills: [
      'Auth0',
      { label: 'firebaseAuth' },
      { label: 'accessManagement' },
      { label: 'authMigrations' },
    ],
  },
  { category: 'cloud', skills: ['AWS', 'Docker', 'Git', 'GitHub Actions', 'CI/CD'] },
  {
    category: 'emerging',
    skills: [{ label: 'rag' }, { label: 'aiAssisted' }, { label: 'llmApps' }, { label: 'genAi' }],
  },
  // Experiencia previa en automatizacion industrial
  { category: 'automation', skills: ['PLC', 'HMI', 'AutoCAD'] },
]

export type LanguageId = 'es' | 'en' | 'it'

// El nivel se muestra en texto (locales: skills.languageLevels.<id>), igual que en el CV
export const spokenLanguages: LanguageId[] = ['es', 'en', 'it']
