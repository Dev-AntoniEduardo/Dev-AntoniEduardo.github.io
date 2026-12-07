import { Cloud, Code2, Network, Server, type LucideIcon } from 'lucide-react'
import { skillCategories, type SkillCategory, type SkillLevel } from '../data/skills'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const icons: Record<SkillCategory['id'], LucideIcon> = {
  networking: Network,
  infrastructure: Server,
  cloud: Cloud,
  automation: Code2,
}

/** Barras de nível: 3 = uso diário, 2 = aplico em projetos, 1 = aprendendo. */
const levelBars: Record<SkillLevel, number> = { daily: 3, working: 2, learning: 1 }
const levelStyle: Record<SkillLevel, string> = {
  daily: 'border-blue/35 bg-blue/10 text-fg',
  working: 'border-white/10 bg-white/[0.03] text-fg/90',
  learning: 'border-dashed border-white/15 text-muted',
}

function LevelMeter({ level }: { level: SkillLevel }) {
  const n = levelBars[level]
  return (
    <span className="flex items-end gap-0.5" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`w-1 rounded-sm ${i <= n ? 'bg-blue-light' : 'bg-white/15'}`}
          style={{ height: 4 + i * 3 }}
        />
      ))}
    </span>
  )
}

export function Skills() {
  const { t, l } = useLanguage()
  const levels = Object.keys(levelBars) as SkillLevel[]

  return (
    <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle}>
      <Reveal>
        <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {levels.map((lv) => (
            <li key={lv} className="flex items-center gap-2">
              <LevelMeter level={lv} />
              {t.skills.levels[lv]}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const Icon = icons[cat.id]
          return (
            <Reveal key={cat.id} delay={i * 0.08}>
              <article className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40">
                <header className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue/10 text-blue-light ring-1 ring-blue/25 transition-colors group-hover:bg-blue/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold">{l(cat.title)}</h3>
                </header>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li
                      key={s.name}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs ${levelStyle[s.level]}`}
                    >
                      <LevelMeter level={s.level} />
                      {s.name}
                      <span className="sr-only">({t.skills.levels[s.level]})</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
