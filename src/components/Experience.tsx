import { experiences } from '../data/experience'
import { useLanguage } from '../hooks/useLanguage'
import { Section } from './ui/Section'
import { StatusDot } from './ui/StatusDot'

export function Experience() {
  const { t, l } = useLanguage()
  return (
    <Section id="experience" index="02" label={t.experience.label}>
      <ol className="space-y-16">
        {experiences.map((exp, i) => (
          <li key={exp.company + i}>
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{l(exp.role)}</h3>
                <p className="mt-1 text-muted">{exp.company}</p>
              </div>
              <div className="flex items-center gap-4 pt-1.5">
                {exp.period && <span className="font-mono text-xs text-muted">{l(exp.period)}</span>}
                {exp.current && <StatusDot tone="ok" label={t.experience.current} />}
              </div>
            </div>

            <h4 className="mt-10 font-mono text-xs text-muted">{t.experience.activities}</h4>
            <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {exp.activities.map((a, j) => (
                <li key={j} className="border-b border-line py-3 text-sm leading-relaxed text-fg/85">
                  {l(a)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
