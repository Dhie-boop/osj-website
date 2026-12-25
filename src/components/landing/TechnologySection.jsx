import { technologies } from '../../content/landing'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import GitBranchVisualization from './GitBranchVisualization'

export default function TechnologySection() {
  return (
    <Section id="technology" labelledBy="technology-title">
      <Reveal>
        <SectionHeading
          id="technology-title"
          eyebrow="Technology ecosystem"
          title="The tools behind modern open-source software"
          description="These are the technologies you are likely to meet in open-source projects. You do not need to know them all to start. Everyone begins somewhere."
        />
      </Reveal>

      <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-grey bg-grey min-[440px]:grid-cols-2 lg:grid-cols-4">
        {technologies.map((tech) => (
          <li key={tech.name} className="group bg-white p-6 transition-colors hover:bg-offwhite">
            <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-muted uppercase">{tech.role}</p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">{tech.name}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{tech.description}</p>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <h3 className="text-2xl font-bold tracking-tight">How branches come together</h3>
        <p className="mt-3 mb-8 max-w-2xl leading-relaxed text-muted">
          Git lets many people work on the same project at once. Select a commit to follow a contribution from its own
          branch back into main.
        </p>
        <GitBranchVisualization />
      </Reveal>
    </Section>
  )
}
