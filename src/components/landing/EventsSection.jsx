import { events } from '../../content/listings'
import { upcomingEvents } from '../../lib/events'
import { formatDate } from '../../lib/format'
import Badge from '../common/Badge'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

export function EventCard({ event }) {
  return (
    <article className="card flex h-full flex-col gap-5 p-6 sm:flex-row sm:gap-8">
      <div className="shrink-0 sm:w-36">
        <p className="text-sm font-semibold text-navy">
          <time dateTime={event.date}>{formatDate(event.date)}</time>
        </p>
        {event.time && <p className="mt-1 text-xs text-muted">{event.time}</p>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <Badge className="self-start">{event.type}</Badge>
        <h3 className="mt-3 text-xl font-bold tracking-tight">{event.title}</h3>
        <p className="mt-1 text-sm text-muted">{event.location}</p>
        <p className="mt-3 leading-relaxed text-muted">{event.description}</p>
        {event.registrationUrl && (
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-5 self-start font-semibold text-navy"
          >
            Register<span className="sr-only"> for {event.title} (opens in a new tab)</span> →
          </a>
        )}
      </div>
    </article>
  )
}

export default function EventsSection({ items = events }) {
  const upcoming = upcomingEvents(items)
  return (
    <Section id="events" labelledBy="events-title">
      <Reveal>
        <SectionHeading
          id="events-title"
          eyebrow="Events"
          title="Workshops, meetups and community activities"
          description="Hands-on workshops, developer meetups and community gatherings will be announced here."
        />
      </Reveal>
      <div className="mt-12">
        {upcoming.length > 0 ? (
          <ul className="grid gap-5 lg:grid-cols-2">
            {upcoming.map((event) => (
              <li key={event.id}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            label="No upcoming events"
            title="No events have been scheduled yet"
            description="Confirmed dates, venues and registration details will be published here. Register your interest to be part of the first activities."
          >
            <Button to="/community#join" size="sm" variant="secondary">
              Register your interest
            </Button>
          </EmptyState>
        )}
      </div>
    </Section>
  )
}
