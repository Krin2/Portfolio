import { useTranslation } from 'react-i18next'
import { contact } from '../data/contact'
import { GitHubIcon, LinkedInIcon } from './icons'

const linkClass = 'text-muted hover:text-accent'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-border text-muted mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t px-[clamp(1rem,4vw,2rem)] py-8 text-sm">
      <p>{t('footer.rights')}</p>
      <p className="flex gap-4">
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={linkClass}
        >
          <GitHubIcon className="size-[1.1rem]" />
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={linkClass}
        >
          <LinkedInIcon className="size-[1.1rem]" />
        </a>
      </p>
    </footer>
  )
}
