import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLanguage } from '../hooks/useLanguage'
import { LanguageSwitcher } from './LanguageSwitcher'

const SECTION_IDS = ['about', 'experience', 'skills', 'projects', 'education', 'contact']

export function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const resumeLabel = site.resume.download ? t.resume.download : t.resume.view

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const links = SECTION_IDS.map((id) => ({ id, label: t.nav[id as keyof typeof t.nav] }))

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-line bg-bg' : 'border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-lg bg-blue px-4 py-2 text-fg focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.nav.skipToContent}
      </a>

      <nav aria-label={t.nav.main} className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        <a href="#top" aria-label="ANTONI.DEV" className="font-mono text-sm font-semibold tracking-wide">
          ANTONI<span className="text-blue-light">.</span>DEV
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative block px-3 py-2 text-sm transition-colors duration-150 ${
                  active === id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-[13px] h-px bg-blue-light"
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {site.resume.url && (
            <a
              href={site.resume.url}
              {...(site.resume.download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
              className="hidden min-h-9 items-center rounded-lg border border-line px-3 text-sm font-medium transition-colors duration-150 hover:border-muted/60 hover:bg-bg-2 sm:inline-flex"
            >
              {resumeLabel}
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex size-10 items-center justify-center rounded-lg text-fg hover:bg-bg-2 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-x-0 top-16 bottom-0 bg-bg/80 lg:hidden"
            />
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="relative border-t border-line bg-bg lg:hidden"
            >
              <ul className="mx-auto max-w-6xl px-6 pb-6 sm:px-8">
                {links.map(({ id, label }, i) => (
                  <li key={id} className="border-b border-line">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`flex min-h-12 items-center gap-4 text-base ${active === id ? 'text-fg' : 'text-muted'}`}
                    >
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                      {label}
                    </a>
                  </li>
                ))}
                {site.resume.url && (
                  <li className="pt-4 sm:hidden">
                    <a
                      href={site.resume.url}
                      {...(site.resume.download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                      className="flex min-h-11 items-center justify-center rounded-lg border border-line text-sm font-semibold"
                    >
                      {resumeLabel}
                    </a>
                  </li>
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
