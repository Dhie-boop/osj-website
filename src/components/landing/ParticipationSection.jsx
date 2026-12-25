import { participationRoles } from '../../content/landing'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function ParticipationSection() {
  return (
    <Section id="participate" labelledBy="participate-title">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeading
            id="participate-title"
            eyebrow="Community participation"
            title="There is a place for you here"
            description="Open source needs far more than code. Whatever your skills, you can help build something meaningful."
          />
        </Reveal>
        <Button to="/community#join" variant="secondary" className="self-start lg:self-auto">
          Register your interest
        </Button>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {participationRoles.map((item, index) => (
          <Reveal as="li" key={item.role} className="card card-interactive p-6">
            <p className="text-xs font-semibold text-navy-300">{String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-4 text-lg font-bold tracking-tight">{item.role}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.contribution}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
