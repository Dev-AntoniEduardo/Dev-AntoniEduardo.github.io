import { useLanguage } from '../hooks/useLanguage'
import { Section } from './ui/Section'

export function About() {
  const { t } = useLanguage()
  return (
    <Section id="about" index="01" label={t.about.label} lead={t.about.lead}>
      <div className="max-w-2xl space-y-5 leading-relaxed">
        {t.about.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? 'text-fg/90' : 'text-muted'}>
            {p}
          </p>
        ))}
      </div>
    </Section>
  )
}
