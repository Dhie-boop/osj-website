import { Link } from 'react-router'
import { programmes } from '../../content/programmes'
import Badge from '../common/Badge'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export function ProgrammeCard({ programme }) {
  return (
    <article className="card card-interactive flex h-full flex-col p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-navy-300">{programme.index}</span>
        {programme.status === 'proposed' && <Badge variant="proposed">Proposed</Badge>}
      </div>
      <h3 className="mt-6 text-xl font-bold tracking-tight">{programme.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{programme.summary}</p>
      <Link
        to={`/about#${programme.id}`}
        className="link-underline mt-6 self-start font-semibold text-navy"
      >
        Learn more<span className="sr-only"> about {programme.name}</span> →
      </Link>
    </article>
  )
}

export default function ProgrammeSection() {
  return (
    <Section id="programmes" labelledBy="programmes-title">
      <Reveal>
        <SectionHeading
          id="programmes-title"
          eyebrow="Our programmes"
          title="Four programmes, one goal: a stronger developer community"
          description="These programmes are proposed and are being shaped with the community. Each one targets a different part of the journey, from learning to leading."
        />
      </Reveal>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {programmes.map((programme) => (
          <Reveal as="li" key={programme.id}>
            <ProgrammeCard programme={programme} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
