import { ArrowUpRight } from 'lucide-react'
import { certifications, education, type Credential, type CredentialStatus } from '../data/education'
import { useLanguage } from '../hooks/useLanguage'
import { Section } from './ui/Section'
import { StatusDot, type Tone } from './ui/StatusDot'

const tone: Record<CredentialStatus, Tone> = { completed: 'ok', 'in-progress': 'wip', preparing: 'muted' }

function CredentialRow({ item }: { item: Credential }) {
  const { t, l } = useLanguage()
  return (
    <li className="flex items-start justify-between gap-4 border-b border-line py-4">
      <div className="min-w-0">
        <p className="font-medium">{l(item.title)}</p>
        {item.issuer && <p className="mt-0.5 text-sm text-muted">{item.issuer}</p>}
        {item.verifyUrl && (
          <a
            href={item.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-sm text-blue-light hover:underline"
          >
            {t.education.verify}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
      <span className="shrink-0 pt-1">
        <StatusDot tone={tone[item.status]} label={t.education.statuses[item.status]} />
      </span>
    </li>
  )
}

export function Education() {
  const { t } = useLanguage()
  return (
    <Section id="education" index="05" label={t.education.label}>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="font-mono text-xs text-muted">{t.education.degree}</h3>
          <ul className="mt-3 border-t border-line">
            {education.map((e, i) => (
              <CredentialRow key={i} item={e} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs text-muted">{t.education.certs}</h3>
          <ul className="mt-3 border-t border-line">
            {certifications.map((c, i) => (
              <CredentialRow key={i} item={c} />
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{t.education.upcoming}</p>
        </div>
      </div>
    </Section>
  )
}
