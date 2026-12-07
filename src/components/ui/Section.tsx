import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

/** Seção padrão com rótulo, título e entrada suave. */
export function Section({ id, eyebrow, title, subtitle, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-light uppercase">
            <span className="text-muted">//</span> {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {subtitle && <p className="mt-4 max-w-2xl text-muted">{subtitle}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
