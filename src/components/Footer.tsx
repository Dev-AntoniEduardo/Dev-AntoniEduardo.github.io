import { ArrowUp } from 'lucide-react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-mono text-sm font-semibold tracking-wide">
            ANTONI<span className="text-blue-light">.</span>DEV
          </p>
          <p className="mt-2 text-sm text-muted">{t.footer.tagline}</p>
          <p className="mt-1 text-xs text-muted">
            © {YEAR} {site.name}. {t.footer.rights}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-muted hover:text-fg">
            LinkedIn
          </a>
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-muted hover:text-fg">
            GitHub
          </a>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 text-muted hover:text-fg">
            <ArrowUp className="size-4" aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </nav>
      </div>
    </footer>
  )
}
