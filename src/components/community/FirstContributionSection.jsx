import { communityContent } from '../../content/community'
import Badge from '../common/Badge'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function FirstContributionSection() {
  const { title, description, steps } = communityContent.firstContribution
  return (
    <Section id="first-contribution" labelledBy="first-contribution-title" tone="dark">
      <Reveal>
        <SectionHeading id="first-contribution-title" tone="dark" eyebrow="Beginner journey" title={title} description={description}>
          <Badge variant="dark" className="mt-6">
            Proposed programme
          </Badge>
        </SectionHeading>
      </Reveal>

      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.title}
            className="flex min-w-0 flex-col rounded-[var(--radius-card)] border border-white/10 bg-charcoal-800 p-6"
          >
            <p className="text-xs font-semibold text-navy-300">Step {index + 1}</p>
            <h3 className="mt-3 text-lg font-semibold text-offwhite">{step.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-grey">{step.text}</p>
            <p className="mt-5 truncate rounded-lg bg-charcoal-900 px-3 py-2 font-mono text-xs text-grey-100" title={step.example}>
              {step.example}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
