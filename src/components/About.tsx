import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function About() {
  const { t } = useLanguage()
  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
          {t.about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-fg/90' : undefined}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid gap-3">
            {t.about.highlights.map((h) => (
              <div
                key={h.label}
                className="glass group rounded-2xl p-5 transition-colors hover:border-blue/40"
              >
                <dt className="font-mono text-xs tracking-wider text-muted uppercase">{h.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-fg transition-colors group-hover:text-blue-light">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
