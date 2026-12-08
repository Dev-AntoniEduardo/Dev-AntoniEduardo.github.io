import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  id: string
  /** Número da seção, ex.: "01". */
  index: string
  label: string
  /** Frase de abertura, opcional. */
  lead?: string
  children: ReactNode
}

/**
 * Seção no formato de documento: número e título fixos à esquerda,
 * conteúdo à direita. Ver DESIGN.md → Espaçamento.
 */
export function Section({ id, index, label, lead, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[12rem_1fr] lg:gap-16">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs text-muted">{index}</p>
          <h2 id={`${id}-title`} className="mt-2 text-lg font-semibold tracking-tight">
            {label}
          </h2>
        </header>

        <Reveal>
          {lead && (
            <p className="mb-10 max-w-2xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
              {lead}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
