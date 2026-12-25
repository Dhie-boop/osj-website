import { aboutContent } from '../../content/about'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function GeographicScope() {
  const { scope } = aboutContent
  return (
    <Section id="scope" labelledBy="scope-title" tone="white">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <SectionHeading id="scope-title" eyebrow="Geographic scope" title={scope.title} />
          {scope.text.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>

        {/* Concentric rings: Juba at the centre, reach widening outward. */}
        <Reveal as="ol" className="relative flex flex-col gap-4" aria-label="Intended reach">
          {scope.phases.map((phase, index) => (
            <li
              key={phase.label}
              className="card flex items-center gap-5 p-5"
              style={{ marginLeft: `${index * 1.25}rem` }}
            >
              <span
                aria-hidden="true"
                className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-navy-300"
              >
                {index >= 1 && <span className="absolute inset-1.5 rounded-full border border-navy-300" />}
                {index >= 2 && <span className="absolute inset-3 rounded-full border border-navy-300" />}
                <span className="size-2.5 rounded-full bg-navy" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">{phase.label}</p>
                <p className="text-lg font-bold text-navy">{phase.place}</p>
                <p className="text-sm text-muted">{phase.note}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
