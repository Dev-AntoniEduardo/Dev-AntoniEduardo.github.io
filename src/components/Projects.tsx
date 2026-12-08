import { ArrowUpRight, Lock } from 'lucide-react'
import { projects, type Project, type ProjectStatus } from '../data/projects'
import { useLanguage } from '../hooks/useLanguage'
import { GithubIcon } from './ui/BrandIcons'
import { buttonClass } from './ui/Button'
import { Section } from './ui/Section'
import { StatusDot, type Tone } from './ui/StatusDot'

const tone: Record<ProjectStatus, Tone> = { live: 'ok', 'in-progress': 'wip', planned: 'muted' }

function ProjectRow({ project }: { project: Project }) {
  const { t, l } = useLanguage()
  return (
    <article className="grid gap-6 border-b border-line py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        width={1200}
        height={675}
        className="aspect-[16/9] w-full rounded-lg border border-line bg-bg-2 object-cover"
      />

      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted">{project.index}</span>
          <StatusDot tone={tone[project.status]} label={t.projects.statuses[project.status]} />
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
        {project.subtitle && <p className="mt-1 text-sm text-muted">{l(project.subtitle)}</p>}
        <p className="mt-4 leading-relaxed text-fg/80">{l(project.description)}</p>

        <dl className="mt-6 grid grid-cols-[4.5rem_1fr] items-start gap-x-4 text-sm">
          <dt className="pt-1 font-mono text-xs text-muted">{t.projects.stack}</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-fg/80">
                  {tech}
                </li>
              ))}
            </ul>
          </dd>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
              <GithubIcon className="size-4" />
              {t.projects.code}
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 text-sm text-muted">
              <Lock className="size-3.5" aria-hidden="true" />
              {t.projects.repoUnavailable}
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-blue-light hover:underline"
            >
              {t.projects.demo}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
        {project.note && <p className="mt-3 text-xs text-muted">{l(project.note)}</p>}
      </div>
    </article>
  )
}

export function Projects() {
  const { t } = useLanguage()
  return (
    <Section id="projects" index="04" label={t.projects.label} lead={t.projects.lead}>
      <div className="border-t border-line">
        {projects.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </div>
    </Section>
  )
}
