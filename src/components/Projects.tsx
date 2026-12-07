import { ExternalLink, Lock } from 'lucide-react'
import { projects, type Project, type ProjectStatus } from '../data/projects'
import { useLanguage } from '../hooks/useLanguage'
import { GithubIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const statusStyle: Record<ProjectStatus, string> = {
  live: 'border-terminal/30 bg-terminal/10 text-terminal',
  'in-progress': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  planned: 'border-blue/30 bg-blue/10 text-blue-light',
}

function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useLanguage()
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/40 hover:shadow-[0_20px_60px_-20px] hover:shadow-blue/30">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/5 bg-bg-2">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          width={1200}
          height={675}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 font-mono text-xs font-semibold text-white/70">{project.index}</span>
        <span
          className={`absolute top-3 right-3 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur ${statusStyle[project.status]}`}
        >
          {t.projects.status[project.status]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {project.subtitle && <p className="mt-1 text-xs font-medium text-blue-light">{l(project.subtitle)}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted">{l(project.description)}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-fg/80 ring-1 ring-white/5">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white/[0.06] px-4 text-sm font-medium transition-colors hover:bg-blue hover:text-white"
            >
              <GithubIcon className="size-4" />
              {t.projects.github}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-white/10 px-4 text-sm text-muted"
            >
              <Lock className="size-3.5" aria-hidden="true" />
              {t.projects.repoUnavailable}
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium text-blue-light hover:bg-white/5"
            >
              {t.projects.demo}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
        {project.note && <p className="mt-3 text-xs text-muted/80">{l(project.note)}</p>}
      </div>
    </article>
  )
}

export function Projects() {
  const { t } = useLanguage()
  return (
    <Section
      id="projects"
      eyebrow={t.projects.eyebrow}
      title={t.projects.title}
      subtitle={t.projects.subtitle}
      className="bg-bg-2/60"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
