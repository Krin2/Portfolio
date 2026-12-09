import { useTranslation } from 'react-i18next'

const responsibilities = ['r1', 'r2', 'r3', 'r4'] as const

// Iniciativa personal de producto (Patrivo); no es un trabajo, por eso no usa ExperienceItem
export default function Initiative() {
  const { t } = useTranslation()

  return (
    <section
      aria-labelledby="initiative-title"
      className="bg-surface border-border mt-10 rounded-xl border p-5"
    >
      <p className="text-accent text-sm font-semibold tracking-wide uppercase">
        {t('initiative.title')}
      </p>
      <h3 id="initiative-title" className="mt-1 text-lg font-semibold">
        {t('initiative.name')}
      </h3>
      <p className="text-muted text-sm">{t('initiative.subtitle')}</p>
      <p className="text-muted my-3">{t('initiative.desc')}</p>
      <ul className="text-muted list-disc space-y-1.5 pl-5 marker:text-accent">
        {responsibilities.map((key) => (
          <li key={key}>{t(`initiative.${key}`)}</li>
        ))}
      </ul>
    </section>
  )
}
