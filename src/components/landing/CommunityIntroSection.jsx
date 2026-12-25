import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import GitWorkflowVisualization from './GitWorkflowVisualization'

const PILLARS = [
  { title: 'Learn in the open', text: 'Gain practical skills by working on real software alongside others.' },
  { title: 'Connect locally', text: 'Meet developers, students and mentors across Juba and South Sudan.' },
  { title: 'Contribute globally', text: 'Take part in international open-source projects and be visible in them.' },
]

export default function CommunityIntroSection() {
  return (
    <Section id="community-intro" labelledBy="community-intro-title" tone="white">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <SectionHeading
            id="community-intro-title"
            eyebrow="Who we are"
            title="A Community Built Around Open Source"
            description="Open Source Juba is being established to connect South Sudanese developers with the global open-source movement. We believe the best way to learn software development is to build real things in the open, with others, and to share what we learn."
          />
          <dl className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-l-2 border-navy pl-4">
                <dt className="font-semibold text-navy">{pillar.title}</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal>
          <GitWorkflowVisualization />
        </Reveal>
      </div>
    </Section>
  )
}
