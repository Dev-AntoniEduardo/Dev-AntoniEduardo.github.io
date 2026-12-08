import { Cloud, Code2, Network, Server, type LucideIcon } from 'lucide-react'
import { skillCategories, type SkillCategory, type SkillLevel } from '../data/skills'
import { useLanguage } from '../hooks/useLanguage'
import { Section } from './ui/Section'

const icons: Record<SkillCategory['id'], LucideIcon> = {
  networking: Network,
  infrastructure: Server,
  cloud: Cloud,
  automation: Code2,
}

/** 3 = uso diário, 2 = em projetos, 1 = estudando. */
const LEVELS: Record<SkillLevel, number> = { daily: 3, working: 2, learning: 1 }

function Meter({ level }: { level: SkillLevel }) {
  const n = LEVELS[level]
  return (
    <span className="flex items-end gap-0.5" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span key={i} className={`w-1 ${i <= n ? 'bg-blue-light' : 'bg-line'}`} style={{ height: 4 + i * 3 }} />
      ))}
    </span>
  )
}

export function Skills() {
  const { t, l } = useLanguage()
  const levels = Object.keys(LEVELS) as SkillLevel[]

  return (
    <Section id="skills" index="03" label={t.skills.label} lead={t.skills.lead}>
      <ul className="mb-12 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted" aria-hidden="true">
        {levels.map((lv) => (
          <li key={lv} className="flex items-center gap-2">
            <Meter level={lv} />
            {t.skills.levels[lv]}
          </li>
        ))}
      </ul>

      <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {skillCategories.map((cat) => {
          const Icon = icons[cat.id]
          return (
            <div key={cat.id}>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Icon className="size-4 text-muted" aria-hidden="true" />
                {l(cat.title)}
              </h3>
              <ul className="mt-4 border-t border-line">
                {cat.skills.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-4 border-b border-line py-2.5 text-sm">
                    <span>{s.name}</span>
                    <span className="flex items-center gap-2.5 text-xs text-muted">
                      {t.skills.levels[s.level]}
                      <Meter level={s.level} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
