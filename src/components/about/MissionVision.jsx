import { aboutContent } from '../../content/about'
import Reveal from '../common/Reveal'
import Section from '../common/Section'

function Statement({ id, label, text, dark }) {
  return (
    <Reveal
      as="article"
      id={id}
      aria-labelledby={`${id}-title`}
      className={`flex h-full flex-col rounded-[var(--radius-card)] p-8 sm:p-10 ${
        dark ? 'surface-dark bg-navy text-navy-100' : 'card'
      }`}
    >
      <h2 id={`${id}-title`} className={`eyebrow ${dark ? 'text-navy-300' : ''}`}>
        {label}
      </h2>
      <p className={`mt-6 text-2xl leading-snug sm:text-[1.7rem] ${dark ? 'text-offwhite' : 'text-navy'}`}>
        {text}
      </p>
    </Reveal>
  )
}

export default function MissionVision() {
  return (
    <Section className="!py-16 sm:!py-20">
      <div className="grid gap-5 lg:grid-cols-2">
        <Statement id="mission" label="Our mission" text={aboutContent.mission} dark />
        <Statement id="vision" label="Our vision" text={aboutContent.vision} />
      </div>
    </Section>
  )
}
