import { aboutContent } from '../../content/about'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function ValuesSection() {
  return (
    <Section id="values" labelledBy="values-title" tone="dark">
      <Reveal>
        <SectionHeading
          id="values-title"
          tone="dark"
          eyebrow="Our values"
          title="The principles that guide how we work"
        />
      </Reveal>
      <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {aboutContent.values.map((value) => (
          <li key={value.name} className="bg-charcoal p-7">
            <h3 className="text-xl font-bold tracking-tight text-offwhite">{value.name}</h3>
            <p className="mt-2 leading-relaxed text-grey">{value.text}</p>
          </li>
        ))}
        <li className="flex items-end bg-navy p-7">
          <p className="text-sm text-navy-100">
            {aboutContent.values.length} values,
            <br />
            one community.
          </p>
        </li>
      </ul>
    </Section>
  )
}
