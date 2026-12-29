import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { ThemeProvider } from './theme/ThemeProvider'

function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  )
}

describe('App', () => {
  it('muestra el nombre, el titulo y todas las secciones', () => {
    renderApp()
    expect(screen.getByRole('heading', { level: 1, name: 'Marcos Frigerio' })).toBeInTheDocument()
    expect(screen.getByText('Desarrollador Full Stack')).toBeInTheDocument()
    for (const name of [
      'Experiencia',
      'Habilidades',
      'Proyectos',
      'Formación',
      'Sobre mí',
      'Contacto',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })

  it('muestra solo los 6 proyectos actuales, sin los retirados', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects')!
    expect(within(projects as HTMLElement).getAllByRole('article')).toHaveLength(6)

    for (const removed of [
      'Pokedex',
      'Clima-consola',
      'Tablas por comando',
      'Programación PLC',
      'Creación de HMI',
      'Oficina de Proyectos',
      'Frigo',
    ]) {
      expect(screen.queryByText(removed)).not.toBeInTheDocument()
    }
  })

  it('enlaza solo el codigo de la plataforma multi-agente, sin demo', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    const card = within(projects)
      .getByRole('heading', { name: 'Plataforma multi-agente de operaciones' })
      .closest('article') as HTMLElement

    expect(within(card).getByRole('link', { name: 'Ver código →' })).toHaveAttribute(
      'href',
      'https://github.com/Krin2/multi-agent-ops-platform',
    )
    expect(within(card).queryByRole('link', { name: 'Ver demo →' })).not.toBeInTheDocument()
    expect(within(card).getByText('LangGraph')).toBeInTheDocument()
  })

  it('enlaza la demo y el codigo del demo de RAG, en el grupo de IA', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    expect(within(projects).getByRole('heading', { level: 3, name: 'IA' })).toBeInTheDocument()
    const card = within(projects)
      .getByRole('heading', { name: 'Preguntas y respuestas sobre documentos (RAG)' })
      .closest('article') as HTMLElement

    expect(within(card).getByRole('link', { name: 'Ver demo →' })).toHaveAttribute(
      'href',
      'https://krin2.github.io/rag-document-qa/',
    )
    expect(within(card).getByRole('link', { name: 'Ver código →' })).toHaveAttribute(
      'href',
      'https://github.com/Krin2/rag-document-qa',
    )
    expect(within(card).getByText('BM25')).toBeInTheDocument()
  })

  it('enlaza la demo y el codigo del simulador HMI / PLC', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    const card = within(projects)
      .getByRole('heading', { name: 'Simulador HMI / PLC' })
      .closest('article') as HTMLElement

    expect(within(card).getByRole('link', { name: 'Ver demo →' })).toHaveAttribute(
      'href',
      'https://krin2.github.io/hmi-plc-simulator/',
    )
    expect(within(card).getByRole('link', { name: 'Ver código →' })).toHaveAttribute(
      'href',
      'https://github.com/Krin2/hmi-plc-simulator',
    )
    expect(within(card).getByText('ISA-18.2')).toBeInTheDocument()
  })

  it('enlaza la demo y el codigo del flujo de autenticacion', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    const card = within(projects)
      .getByRole('heading', { name: 'Flujo de autenticación' })
      .closest('article') as HTMLElement

    expect(within(card).getByRole('link', { name: 'Ver demo →' })).toHaveAttribute(
      'href',
      'https://krin2.github.io/auth-flow-demo/',
    )
    expect(within(card).getByRole('link', { name: 'Ver código →' })).toHaveAttribute(
      'href',
      'https://github.com/Krin2/auth-flow-demo',
    )
    expect(within(card).getByText('Cypress')).toBeInTheDocument()
  })

  it('enlaza la demo y el codigo de la biblioteca de componentes', () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    const card = within(projects)
      .getByRole('heading', { name: 'Biblioteca de componentes React' })
      .closest('article') as HTMLElement

    expect(within(card).getByRole('link', { name: 'Ver demo →' })).toHaveAttribute(
      'href',
      'https://krin2.github.io/react-component-library/',
    )
    expect(within(card).getByRole('link', { name: 'Ver código →' })).toHaveAttribute(
      'href',
      'https://github.com/Krin2/react-component-library',
    )
    expect(within(card).getByText('Storybook')).toBeInTheDocument()
  })

  it('enlaza la demo y el codigo de Graph to SQL migrator', async () => {
    const { container } = renderApp()
    const projects = container.querySelector('#projects') as HTMLElement
    const card = within(projects)
      .getByRole('heading', { name: 'Graph to SQL migrator' })
      .closest('article') as HTMLElement

    const demo = within(card).getByRole('link', { name: 'Ver demo →' })
    expect(demo).toHaveAttribute('href', 'https://krin2.github.io/graph-to-sql-migrator/')
    const code = within(card).getByRole('link', { name: 'Ver código →' })
    expect(code).toHaveAttribute('href', 'https://github.com/Krin2/graph-to-sql-migrator')
    expect(within(card).getByText('SQLite')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))
    expect(within(card).getByRole('link', { name: 'View code →' })).toBeInTheDocument()
  })

  it('cambia el idioma y actualiza el atributo lang', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))

    expect(screen.getByRole('heading', { level: 2, name: 'About me' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem('lang')).toBe('en')
  })

  it('cambia el tema claro/oscuro y lo guarda', async () => {
    renderApp()
    expect(document.documentElement.dataset.theme).toBe('dark')

    await userEvent.click(screen.getByRole('button', { name: 'Cambiar a modo claro' }))

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('theme')).toBe('light')
    expect(screen.getByRole('button', { name: 'Cambiar a modo oscuro' })).toBeInTheDocument()
  })

  it('tiene enlaces externos seguros', () => {
    renderApp()
    const external = document.querySelectorAll('a[target="_blank"]')
    expect(external.length).toBeGreaterThan(0)
    external.forEach((link) => expect(link).toHaveAttribute('rel', 'noopener noreferrer'))
  })

  it('enlaza el CV en PDF del idioma activo', async () => {
    renderApp()
    const link = screen.getByRole('link', { name: 'Descargar CV (PDF)' })
    expect(link).toHaveAttribute('href', expect.stringMatching(/Marcos-Frigerio-CV-ES\.pdf$/))
    expect(link).toHaveAttribute('download')

    await userEvent.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))
    expect(screen.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute(
      'href',
      expect.stringMatching(/Marcos-Frigerio-CV-EN\.pdf$/),
    )
  })

  it('abre y cierra el menu movil', async () => {
    renderApp()
    const open = screen.getByRole('button', { name: 'Abrir menú' })
    expect(open).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(open)
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument()
  })
})

describe('contenido del CV', () => {
  it('lista los tres trabajos de software y deja la ingenieria previa colapsada', () => {
    const { container } = renderApp()
    const experience = container.querySelector('#experience') as HTMLElement

    expect(within(experience).getByRole('heading', { name: 'Desarrollador de Software - Intive' }))
    expect(within(experience).getByRole('heading', { level: 3, name: /Condottieri/ }))
    expect(
      within(experience).getAllByRole('heading', { level: 3, name: /Freelance/ }),
    ).toHaveLength(1)

    const details = experience.querySelector('details')!
    expect(details).not.toHaveAttribute('open')
    expect(within(details).getAllByRole('article', { hidden: true })).toHaveLength(3)
  })

  it('muestra el periodo con "Presente" para el trabajo actual', () => {
    renderApp()
    expect(screen.getByText(/2023 – Presente \| EEUU - Remoto/)).toBeInTheDocument()
  })

  it('traduce la experiencia al ingles', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))

    expect(screen.getByText('Software Developer - Intive')).toBeInTheDocument()
    expect(screen.getByText(/2023 – Present \| USA - Remote/)).toBeInTheDocument()
  })

  it('agrupa las habilidades como en el CV, sin niveles numericos', () => {
    const { container } = renderApp()
    const skills = container.querySelector('#skills') as HTMLElement
    expect(
      within(skills).getByRole('heading', { name: 'Tecnologías emergentes' }),
    ).toBeInTheDocument()
    expect(within(skills).getByText('NestJS')).toBeInTheDocument()
    expect(
      within(skills).getByText('Generación aumentada con recuperación (RAG)'),
    ).toBeInTheDocument()
    expect(within(skills).queryByRole('img')).not.toBeInTheDocument()
  })

  it('muestra los idiomas con el nivel del CV', () => {
    const { container } = renderApp()
    const skills = container.querySelector('#skills') as HTMLElement
    expect(within(skills).getByText('Español').closest('li')).toHaveTextContent('Español - Nativo')
    expect(within(skills).getByText('Italiano').closest('li')).toHaveTextContent('A1')
    expect(within(skills).queryByText('Francés')).not.toBeInTheDocument()
  })

  it('muestra la iniciativa Patrivo y AI Engineering', () => {
    renderApp()
    expect(screen.getByRole('heading', { level: 3, name: 'Patrivo' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'AI Engineering' })).toBeInTheDocument()
  })

  it('no publica el telefono ni enlaces tel:', () => {
    const { container } = renderApp()
    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
    expect(document.body.textContent).not.toMatch(/\+?\d{2,3}[\s-]?\d{3}[\s-]?\d{6,7}/)
  })

  it('agrupa los cursos por plataforma', () => {
    const { container } = renderApp()
    const education = container.querySelector('#education') as HTMLElement
    expect(within(education).getByRole('heading', { level: 4, name: 'Udemy' })).toBeInTheDocument()
    expect(within(education).getByText('ReactJS Desde Cero')).toBeInTheDocument()
    expect(within(education).getByText('Ingeniería Electrónica')).toBeInTheDocument()
  })
})
