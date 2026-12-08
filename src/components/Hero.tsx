import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { ButtonLink } from './ui/Button'
import { StatusDot } from './ui/StatusDot'
import { ProfileCard } from './ProfileCard'

export function Hero() {
  const { t, l } = useLanguage()
  const reduce = useReducedMotion()
  const resumeLabel = site.resume.download ? t.resume.download : t.resume.view

  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] as const },
  })

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16">
        <motion.div {...enter(0)}>
          {site.availability.enabled && <StatusDot tone="ok" label={l(site.availability.label)} />}

          <h1
            id="hero-title"
            className="mt-6 text-[2.75rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          >
            ANTONI CUNHA
          </h1>
          <p className="mt-5 text-lg font-medium text-fg/85 sm:text-xl">{t.hero.title}</p>
          <p className="mt-6 max-w-[60ch] leading-relaxed text-muted">{t.hero.text}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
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
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  )
                }
              >
                {resumeLabel}
              </ButtonLink>
            )}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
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
        </motion.div>

        <motion.div {...enter(0.1)}>
          <ProfileCard />
        </motion.div>
      </div>
    </section>
  )
}
