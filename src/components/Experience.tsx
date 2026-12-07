import { Briefcase, CheckCircle2 } from 'lucide-react'
import { experiences } from '../data/experience'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Experience() {
  const { t, l } = useLanguage()
  return (
    <Section id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title} className="bg-bg-2/60">
      <ol className="relative ml-3 border-l border-line">
        {experiences.map((exp, i) => (
          <li key={exp.company + i} className="relative pb-4 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden="true"
              className="absolute top-1 -left-[17px] flex size-8 items-center justify-center rounded-full border border-blue/40 bg-bg text-blue-light shadow-[0_0_20px] shadow-blue/30"
            >
              <Briefcase className="size-4" />
            </span>

            <Reveal className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold">{l(exp.role)}</h3>
                  <p className="mt-1 font-medium text-blue-light">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2">
                  {exp.period && <span className="font-mono text-sm text-muted">{l(exp.period)}</span>}
                  {exp.current && (
                    <span className="rounded-full border border-terminal/30 bg-terminal/10 px-2.5 py-0.5 text-xs font-medium text-terminal">
                      {t.experience.current}
                    </span>
                  )}
                </div>
              </div>

              <h4 className="mt-6 font-mono text-xs tracking-wider text-muted uppercase">{t.experience.activities}</h4>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {exp.activities.map((a, j) => (
                  <li key={j} className="flex gap-3 text-sm text-fg/85">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-terminal" aria-hidden="true" />
                    {l(a)}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
