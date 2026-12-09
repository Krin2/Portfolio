import { useTranslation } from 'react-i18next'
import { skillGroups, spokenLanguages } from '../data/skills'
import Section from './Section'

const card = 'bg-surface border-border rounded-xl border p-5'
const heading = 'text-accent mb-4 text-sm font-semibold tracking-wide uppercase'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <Section id="skills" title={t('skills.title')}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ category, skills }) => (
          <div key={category} className={card}>
            <h3 className={heading}>{t(`skills.categories.${category}`)}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => {
                const name = typeof skill === 'string' ? skill : t(`skills.labels.${skill.label}`)
                return (
                  <li
                    key={name}
                    className="bg-bg border-border rounded-full border px-3 py-1 text-sm"
                  >
                    {name}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        <div className={card}>
          <h3 className={heading}>{t('skills.languagesTitle')}</h3>
          <ul className="flex flex-col gap-2">
            {spokenLanguages.map((id) => (
              <li key={id}>
                <span className="font-medium">{t(`skills.languages.${id}`)}</span>
                <span className="text-muted"> - {t(`skills.languageLevels.${id}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
