import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { buttonClass } from './ui/Button'
import { Section } from './ui/Section'

type CopyState = 'idle' | 'copied' | 'failed'

export function Contact() {
  const { t } = useLanguage()
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(site.email)
      setState('copied')
    } catch {
      setState('failed')
    }
    timer.current = window.setTimeout(() => setState('idle'), 2500)
  }

  return (
    <Section id="contact" index="06" label={t.contact.label} lead={t.contact.lead}>
      <p className="max-w-xl leading-relaxed text-muted">{t.contact.text}</p>

      {site.email && (
        <>
          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-block text-xl font-medium break-all text-blue-light underline-offset-4 hover:underline sm:text-3xl"
          >
            {site.email}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onClick={copy} className={buttonClass('secondary')}>
              {state === 'copied' ? (
                <Check className="size-4 text-ok" aria-hidden="true" />
              ) : (
                <Copy className="size-4" aria-hidden="true" />
              )}
              {state === 'copied' ? t.contact.copied : t.contact.copy}
            </button>
            <p role="status" className="text-sm text-muted">
              {state === 'failed' ? t.contact.copyFailed : ''}
            </p>
          </div>
        </>
      )}

      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm">
        <li>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-150 hover:text-fg"
          >
            <LinkedinIcon className="size-4" />
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-150 hover:text-fg"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
        </li>
      </ul>
    </Section>
  )
}
