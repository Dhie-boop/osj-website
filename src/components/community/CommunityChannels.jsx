import { communityContent } from '../../content/community'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export default function CommunityChannels({ channels = communityContent.channels }) {
  return (
    <Section id="channels" labelledBy="channels-title" tone="white">
      <Reveal>
        <SectionHeading
          id="channels-title"
          eyebrow="Community channels"
          title="Where the community connects"
          description="Our official channels for discussion, collaboration and announcements."
        />
      </Reveal>
      <div className="mt-12">
        {channels.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.href}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-interactive block h-full p-6"
                >
                  <span className="block text-lg font-bold text-navy">{channel.name}</span>
                  <span className="mt-1 block text-muted">{channel.description}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            label="Coming soon"
            title="Community channels have not been launched yet"
            description="Links to our official discussion spaces, GitHub organisation and announcement channels will appear here once they are established. Register below to hear when they open."
          />
        )}
      </div>
    </Section>
  )
}
