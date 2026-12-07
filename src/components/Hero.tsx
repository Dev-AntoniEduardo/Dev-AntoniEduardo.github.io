import { ArrowRight, Download, ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { ButtonLink } from './ui/Button'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { TerminalCard } from './TerminalCard'

export function Hero() {
  const { t, l } = useLanguage()
  const reduce = useReducedMotion()

  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:min-h-[100svh] lg:pb-28">
      {/* fundo */}
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-[-10%] left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue/20 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          {site.availability.enabled && (
            <motion.p
              {...item(0)}
              className="inline-flex items-center gap-2 rounded-full border border-terminal/25 bg-terminal/10 px-3 py-1 text-xs font-medium text-terminal"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-terminal opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-terminal" />
              </span>
              {l(site.availability.label)}
            </motion.p>
          )}

          <motion.p {...item(0.05)} className="mt-6 font-mono text-sm text-muted">
            {t.hero.greeting}
          </motion.p>
          <motion.h1
            {...item(0.1)}
            className="text-gradient mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            ANTONI CUNHA
          </motion.h1>
          <motion.p {...item(0.18)} className="mt-4 text-lg font-medium text-blue-light sm:text-xl">
            {t.hero.title}
          </motion.p>
          <motion.p {...item(0.26)} className="mt-6 max-w-xl leading-relaxed text-muted">
            {t.hero.text}
          </motion.p>

          <motion.div {...item(0.34)} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink
              href="#projects"
              icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
            >
              {t.hero.ctaProjects}
            </ButtonLink>
            {site.resume.url && (
              <ButtonLink
                href={site.resume.url}
                variant="secondary"
                external={!site.resume.download}
                download={site.resume.download || undefined}
                icon={
                  site.resume.download ? (
                    <Download className="size-4" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="size-4" aria-hidden="true" />
                  )
                }
              >
                {site.resume.download ? t.hero.ctaResume : t.hero.ctaResumeView}
              </ButtonLink>
            )}
          </motion.div>

          <motion.ul {...item(0.42)} className="mt-8 flex items-center gap-2">
            <li>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-11 items-center justify-center rounded-xl text-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-11 items-center justify-center rounded-xl text-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                <GithubIcon className="size-5" />
              </a>
            </li>
            <li className="ml-2 h-px w-12 bg-line" aria-hidden="true" />
            <li className="ml-2 font-mono text-xs text-muted">{l(site.location)}</li>
          </motion.ul>
        </div>

        <motion.div {...item(0.3)}>
          <TerminalCard />
        </motion.div>
      </div>
    </section>
  )
}
