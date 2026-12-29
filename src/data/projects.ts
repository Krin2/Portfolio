import graphToSql from '../assets/graph-to-sql.png'
import componentLibrary from '../assets/component-library.png'
import authFlow from '../assets/auth-flow.png'
import hmiSimulator from '../assets/hmi-simulator.png'
import ragDemo from '../assets/rag-demo.png'
import multiAgentOps from '../assets/multi-agent-ops.png'

export type ProjectId =
  'multiAgentOps' | 'ragDemo' | 'graphToSql' | 'componentLibrary' | 'authFlow' | 'hmiSimulator'
export type ProjectGroup = 'ai' | 'backend' | 'frontend' | 'automation'

export interface Project {
  id: ProjectId
  group: ProjectGroup
  image: string
  /** Enlace a la demo; si falta, la tarjeta no muestra enlace */
  href?: string
  /** Enlace al repositorio en GitHub ("Ver codigo") */
  repo?: string
  tags?: string[]
}

export const projectGroups: ProjectGroup[] = ['ai', 'backend', 'frontend', 'automation']

// Los textos (nombre, alt, descripcion) estan en locales/*.json bajo projects.items.<id>
export const projects: Project[] = [
  {
    id: 'multiAgentOps',
    group: 'ai',
    image: multiAgentOps,
    // Sin demo publicada: necesita Docker y claves de OpenAI y Pinecone
    repo: 'https://github.com/Krin2/multi-agent-ops-platform',
    tags: ['LangGraph', 'Python', 'FastAPI', 'Redis', 'RAG', 'Docker'],
  },
  {
    id: 'ragDemo',
    group: 'ai',
    image: ragDemo,
    href: 'https://krin2.github.io/rag-document-qa/',
    repo: 'https://github.com/Krin2/rag-document-qa',
    tags: ['RAG', 'BM25', 'React', 'TypeScript', 'Tailwind', 'Vitest'],
  },
  {
    id: 'graphToSql',
    group: 'backend',
    image: graphToSql,
    href: 'https://krin2.github.io/graph-to-sql-migrator/',
    repo: 'https://github.com/Krin2/graph-to-sql-migrator',
    tags: ['Neo4j', 'SQL', 'SQLite', 'React', 'TypeScript', 'Tailwind'],
  },
  {
    id: 'componentLibrary',
    group: 'frontend',
    image: componentLibrary,
    href: 'https://krin2.github.io/react-component-library/',
    repo: 'https://github.com/Krin2/react-component-library',
    tags: ['React', 'TypeScript', 'Tailwind', 'Storybook', 'Accessibility'],
  },
  {
    id: 'authFlow',
    group: 'frontend',
    image: authFlow,
    href: 'https://krin2.github.io/auth-flow-demo/',
    repo: 'https://github.com/Krin2/auth-flow-demo',
    tags: ['React', 'TypeScript', 'Firebase Auth', 'Cypress', 'GitHub Actions'],
  },
  {
    id: 'hmiSimulator',
    group: 'automation',
    image: hmiSimulator,
    href: 'https://krin2.github.io/hmi-plc-simulator/',
    repo: 'https://github.com/Krin2/hmi-plc-simulator',
    tags: ['PLC', 'HMI', 'ISA-18.2', 'ISA-101', 'React', 'TypeScript'],
  },
]
