import { projects } from '../../content/listings'
import Badge from '../common/Badge'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export function ProjectCard({ project }) {
  return (
    <article className="card card-interactive flex h-full flex-col p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">{project.category}</p>
        <Badge>{project.status}</Badge>
      </div>
      <h3 className="mt-4 text-xl font-bold tracking-tight">{project.name}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-md bg-grey-100 px-2 py-0.5 text-xs text-charcoal">
            {tech}
          </li>
        ))}
      </ul>
      {project.repository && (
        <a
          href={project.repository}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-6 self-start font-semibold text-navy"
        >
          View repository<span className="sr-only"> for {project.name} (opens in a new tab)</span> →
        </a>
      )}
    </article>
  )
}

export default function ProjectsSection({ items = projects }) {
  return (
    <Section id="projects" labelledBy="projects-title" tone="white">
      <Reveal>
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Community projects"
          description="Open-source projects built and maintained by Open Source Juba contributors."
        />
      </Reveal>
      <div className="mt-12">
        {items.length > 0 ? (
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            label="No projects yet"
            title="The first community projects have not started yet"
            description="Projects will be listed here, with their repositories and status, once they are created. If you have an idea for a project that could help communities in South Sudan, we would like to hear it."
          >
            <Button to="/community#join" size="sm">
              Join and propose an idea
            </Button>
          </EmptyState>
        )}
      </div>
    </Section>
  )
}
