import { motion } from 'motion/react'
import type { Language } from '../data/translations'
import { useLanguage } from '../hooks/useLanguage'

const options: Language[] = ['pt', 'en']

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()
  return (
    <div role="group" aria-label={t.nav.language} className={`glass relative flex rounded-lg p-0.5 ${className}`}>
      {options.map((opt) => {
        const active = opt === lang
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setLang(opt)}
            aria-pressed={active}
            lang={opt === 'pt' ? 'pt-BR' : 'en'}
            className={`relative z-10 min-h-9 min-w-10 rounded-md px-2.5 font-mono text-xs font-semibold transition-colors ${
              active ? 'text-white' : 'text-muted hover:text-fg'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 rounded-md bg-blue"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            {opt.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
