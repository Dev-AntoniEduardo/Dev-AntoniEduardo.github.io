import { motion } from 'motion/react'
import type { Language } from '../data/translations'
import { useLanguage } from '../hooks/useLanguage'

const options: Language[] = ['pt', 'en']

/** Seletor PT/EN. Segmento ativo neutro: o azul fica para ações (DESIGN.md). */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()
  return (
    <div role="group" aria-label={t.nav.language} className={`flex rounded-lg border border-line p-0.5 ${className}`}>
      {options.map((opt) => {
        const active = opt === lang
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setLang(opt)}
            aria-pressed={active}
            lang={opt === 'pt' ? 'pt-BR' : 'en'}
            className={`relative min-h-8 min-w-9 rounded px-2 font-mono text-xs font-medium transition-colors duration-150 ${
              active ? 'text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded bg-line"
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              />
            )}
            <span className="relative">{opt.toUpperCase()}</span>
          </button>
        )
      })}
    </div>
  )
}
