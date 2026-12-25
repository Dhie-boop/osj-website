import { partners } from '../../content/listings'
import { site } from '../../content/site'
import Button from '../common/Button'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'

/** How to start a partnership conversation, using only real contact channels. */
export function PartnershipContact() {
  if (site.contactEmail) {
    return (
      <Button href={`mailto:${site.contactEmail}?subject=${encodeURIComponent('Partnership enquiry')}`} size="sm">
        Email us about partnering
      </Button>
    )
  }
  return (
    <p className="text-sm leading-relaxed text-muted">
      A partnership contact will be published here once our official email is established.
    </p>
  )
}

function PartnerCard({ partner }) {
  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-interactive flex h-full flex-col items-start gap-4 p-6"
    >
      {partner.logo ? (
        <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" decoding="async" className="h-10 w-auto" />
      ) : (
        <span className="text-lg font-bold text-navy">{partner.name}</span>
      )}
      {partner.description && <span className="text-sm leading-relaxed text-muted">{partner.description}</span>}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

const PARTNERSHIP_AREAS = ['Venues and infrastructure', 'Mentorship and expertise', 'Learning resources', 'Programme support']

export default function PartnersSection({ items = partners }) {
  return (
    <Section id="partners" labelledBy="partners-title" tone="white">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="partners-title"
            eyebrow="Partnerships"
            title="Partner with a growing developer community"
            description="We are looking for organisations that share our commitment to open technology and opportunity for young people in South Sudan."
          />
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {PARTNERSHIP_AREAS.map((area) => (
              <li key={area} className="rounded-xl border border-grey bg-offwhite px-4 py-3 text-sm font-medium text-navy">
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          {items.length > 0 ? (
            <>
              <h3 className="mb-5 text-lg font-semibold">Confirmed partners</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {items.map((partner) => (
                  <li key={partner.id}>
                    <PartnerCard partner={partner} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              label="Confirmed partners"
              title="No partnerships have been confirmed yet"
              description="Only confirmed partners will appear here. If your organisation would like to support open-source learning in South Sudan, we would welcome the conversation."
            />
          )}
          <div className="mt-6">
            <PartnershipContact />
          </div>
        </div>
      </div>
    </Section>
  )
}
