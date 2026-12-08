import type { ReactNode } from 'react'
import { site } from '../config/site'
import { certifications, education } from '../data/education'
import { experiences } from '../data/experience'
import { useLanguage } from '../hooks/useLanguage'

/**
 * Ficha do hero no formato YAML. Usa só dados reais vindos de
 * config/site.ts e data/*.ts — nada inventado (DESIGN.md → Direção).
 */
export function ProfileCard() {
  const { t, l } = useLanguage()
  const k = t.profile.keys
  const current = experiences.find((e) => e.current) ?? experiences[0]
  const certs = certifications.filter((c) => c.status === 'completed')

  return (
    <figure className="rounded-lg border border-line bg-bg-2">
      <figcaption className="border-b border-line px-5 py-3 font-mono text-xs text-muted">
        <span className="sr-only">{t.profile.caption}: </span>
        {t.profile.file}
      </figcaption>

      <dl className="space-y-3 px-5 py-5 font-mono text-[13px] leading-relaxed">
        {current && (
          <>
            <Row k={k.role}>{l(current.role)}</Row>
            <Row k={k.company}>{current.company}</Row>
          </>
        )}
        <Row k={k.focus}>[{t.profile.focus.join(', ')}]</Row>
        <List k={k.education} items={education.map((e) => l(e.title))} />
        {certs.length > 0 && <List k={k.certs} items={certs.map((c) => l(c.title))} />}
        <Row k={k.location}>{l(site.location)}</Row>
        {site.availability.enabled && (
          <Row k={k.status}>
            <span className="text-ok">{t.profile.open}</span>
          </Row>
        )}
      </dl>
    </figure>
  )
}

function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div>
      <dt className="inline text-muted">{k}: </dt>
      <dd className="inline text-fg">{children}</dd>
    </div>
  )
}

function List({ k, items }: { k: string; items: string[] }) {
  return (
    <div>
      <dt className="text-muted">{k}:</dt>
      <dd>
        <ul>
          {items.map((item) => (
            <li key={item} className="pl-4 text-fg">
              <span className="text-muted">- </span>
              {item}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  )
}
