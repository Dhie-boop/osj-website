import { programmes } from '../../content/programmes'
import Badge from '../common/Badge'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function ProgrammeDetails() {
  return (
    <Section id="programmes" labelledBy="about-programmes-title">
      <Reveal>
        <SectionHeading
          id="about-programmes-title"
          eyebrow="Programmes"
          title="Our four proposed programmes"
          description="None of these programmes has launched yet. They describe what Open Source Juba intends to offer, and they will develop with input from the community."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {programmes.map((programme) => (
          <Reveal as="article" key={programme.id} id={programme.id} aria-labelledby={`${programme.id}-title`} className="card p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-navy-300">{programme.index}</span>
              {programme.status === 'proposed' && <Badge variant="proposed">Proposed</Badge>}
            </div>
            <h3 id={`${programme.id}-title`} className="mt-5 text-2xl font-bold tracking-tight">
              {programme.name}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{programme.summary}</p>
            <ul className="mt-6 space-y-2.5 border-t border-grey-100 pt-6">
              {programme.details.map((detail) => (
                <li key={detail} className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-navy" />
                  {detail}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
