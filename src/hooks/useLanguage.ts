import { useContext } from 'react'
import type { Localized } from '../config/site'
import { LanguageContext } from '../context/language'

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage deve ser usado dentro de <LanguageProvider>')
  /** Escolhe a versão no idioma atual de um texto bilíngue. */
  const l = (text: Localized) => text[ctx.lang]
  return { ...ctx, l }
}
