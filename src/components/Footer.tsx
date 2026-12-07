import { ArrowUp } from 'lucide-react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm font-bold tracking-wider">
            ANTONI<span className="text-blue-light">.</span>DEV
          </p>
          <p className="mt-1 text-sm text-muted">{t.footer.tagline}</p>
          <p className="mt-2 text-xs text-muted/70">
            © {YEAR} {site.name}. {t.footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-11 items-center justify-center rounded-xl text-muted hover:bg-white/5 hover:text-fg"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-11 items-center justify-center rounded-xl text-muted hover:bg-white/5 hover:text-fg"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href="#top"
            className="glass ml-2 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
