import { aboutContent } from '../../content/about'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function OurStory() {
  const { story } = aboutContent
  return (
    <Section id="story" labelledBy="story-title" tone="white">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="story-title" eyebrow="Our story" title="Why Open Source Juba exists" description={story.intro} />
        </Reveal>
        <ol className="divide-y divide-grey border-y border-grey">
          {story.motivations.map((item, index) => (
            <Reveal as="li" key={item.title} className="grid gap-2 py-7 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
              <span className="text-sm font-semibold text-navy-300">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
