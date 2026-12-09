import { Trans, useTranslation } from 'react-i18next'
import Section from './Section'

const paragraphs = ['about.p1', 'about.p2', 'about.p3'] as const

const specializations = ['fullStack', 'identity', 'fintech', 'blockchain', 'integrations'] as const

export default function About() {
  const { t } = useTranslation()

  return (
    <Section id="about" title={t('about.title')}>
      <div className="text-muted flex max-w-2xl flex-col gap-4">
        {paragraphs.map((key) => (
          <p key={key}>
            <Trans
              i18nKey={key}
              components={{ strong: <strong className="text-text font-semibold" /> }}
            />
          </p>
        ))}
      </div>
      <h3 className="text-accent mt-8 mb-3 text-sm font-semibold tracking-wide uppercase">
        {t('about.specializationsTitle')}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {specializations.map((key) => (
          <li
            key={key}
            className="bg-surface border-border text-muted rounded-full border px-3 py-1 text-sm"
          >
            {t(`about.specializations.${key}`)}
          </li>
        ))}
      </ul>
    </Section>
  )
}
