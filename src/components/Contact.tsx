import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { ButtonLink } from './ui/Button'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível: ignora */
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="glass relative isolate overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-16">
            <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-60" />
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -z-10 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/25 blur-[100px]"
            />

            <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-light uppercase">
              <span className="text-muted">//</span> {t.contact.eyebrow}
            </p>
            <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">{t.contact.text}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {site.email && (
                <>
                  <ButtonLink href={`mailto:${site.email}`} icon={<Mail className="size-4" aria-hidden="true" />}>
                    {t.contact.email}
                  </ButtonLink>
                  <button
                    type="button"
                    onClick={copy}
                    className="glass inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors hover:border-blue-light/50"
                    aria-live="polite"
                  >
                    {copied ? (
                      <Check className="size-4 text-terminal" aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                    {copied ? t.contact.copied : t.contact.copy}
                  </button>
                </>
              )}
            </div>

            <ul className="mt-8 flex justify-center gap-3">
              <li>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  <LinkedinIcon className="size-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  <GithubIcon className="size-4" /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
