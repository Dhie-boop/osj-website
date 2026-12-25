import { volunteerAreas } from '../../content/team'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function VolunteerSection() {
  return (
    <Section id="volunteer" labelledBy="volunteer-title" tone="dark">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="volunteer-title"
            tone="dark"
            eyebrow="Volunteer"
            title="Lend your skills to the community"
            description="Open Source Juba will depend on people who give their time and expertise. If you would like to help, register your interest and tell us how you would like to contribute."
          />
          <Button to="/community#join" variant="light" className="mt-8">
            Register as a volunteer
          </Button>
        </Reveal>
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10 sm:grid-cols-2">
          {volunteerAreas.map((area) => (
            <li key={area.name} className="bg-charcoal p-6">
              <h3 className="text-lg font-semibold text-offwhite">{area.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-grey">{area.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
