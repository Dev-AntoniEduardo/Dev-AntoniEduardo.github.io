import { Award, ExternalLink, GraduationCap, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { certifications, education, type Credential, type CredentialStatus } from '../data/education'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const statusStyle: Record<CredentialStatus, string> = {
  completed: 'border-terminal/30 bg-terminal/10 text-terminal',
  'in-progress': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  preparing: 'border-blue/30 bg-blue/10 text-blue-light',
}

function CredentialItem({ item, icon }: { item: Credential; icon: ReactNode }) {
  const { t, l } = useLanguage()
  return (
    <li className="glass flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-blue/40">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue-light ring-1 ring-blue/25">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold">{l(item.title)}</h4>
        {item.issuer && <p className="mt-0.5 text-sm text-muted">{item.issuer}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyle[item.status]}`}>
            {t.education.status[item.status]}
          </span>
          {item.verifyUrl && (
            <a
              href={item.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-light hover:underline"
            >
              {t.education.verify}
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

export function Education() {
  const { t } = useLanguage()
  return (
    <Section id="education" eyebrow={t.education.eyebrow} title={t.education.title}>
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-4 font-mono text-xs tracking-wider text-muted uppercase">{t.education.degree}</h3>
          <ul className="grid gap-3">
            {education.map((e, i) => (
              <CredentialItem key={i} item={e} icon={<GraduationCap className="size-5" aria-hidden="true" />} />
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-4 font-mono text-xs tracking-wider text-muted uppercase">{t.education.certs}</h3>
          <ul className="grid gap-3">
            {certifications.map((c, i) => (
              <CredentialItem key={i} item={c} icon={<Award className="size-5" aria-hidden="true" />} />
            ))}
            <li className="flex items-center gap-3 rounded-2xl border border-dashed border-white/10 p-5 text-sm text-muted">
              <Plus className="size-4" aria-hidden="true" />
              {t.education.upcoming}
            </li>
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
