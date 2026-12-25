import { focusAreas } from '../../content/landing'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function FocusAreasSection() {
  return (
    <Section id="focus-areas" labelledBy="focus-areas-title" tone="dark">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="focus-areas-title"
            tone="dark"
            eyebrow="Local problems, global collaboration"
            title="Building Technology That Matters"
            description="Open source lets local developers solve local problems and share the results with the world. These are areas we hope the community will explore."
          />
          <p className="mt-8 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm leading-relaxed text-grey">
            <span className="font-semibold text-offwhite">Please note:</span> these are areas of interest, not completed or
            active projects. Real community projects will appear in the projects section below once they exist.
          </p>
        </Reveal>

        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10 sm:grid-cols-2">
          {focusAreas.map((area, index) => (
            <li
              key={area.name}
              className={`bg-charcoal p-6 transition-colors hover:bg-charcoal-800 ${
                index === focusAreas.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <p className="text-xs text-grey-500">Area of interest</p>
              <h3 className="mt-2 text-lg font-semibold text-offwhite">{area.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-grey">{area.prompt}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
