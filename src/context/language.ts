import { createContext } from 'react'
import type { Language, Translation } from '../data/translations'

export type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: Translation
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
