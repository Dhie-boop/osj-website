import EmptyState from '../components/common/EmptyState'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import Section from '../components/common/Section'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import OrganizationalStructure from '../components/team/OrganizationalStructure'
import TeamMemberCard from '../components/team/TeamMemberCard'
import VolunteerSection from '../components/team/VolunteerSection'
import { teamMembers } from '../content/team'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function TeamPage() {
  useDocumentTitle('Team')

  return (
    <>
      <PageHero
        eyebrow="Team"
        title="The People Behind the Community"
        description="Communities are built by people. Knowledge grows when it is shared, and the best software comes from collaboration. Open Source Juba will be led by people who believe in all three."
      />

      <Section id="leadership" labelledBy="leadership-title" tone="white">
        <Reveal>
          <SectionHeading id="leadership-title" eyebrow="Leadership" title="Leadership team" />
        </Reveal>
        <div className="mt-12">
          {teamMembers.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <li key={member.id}>
                  <TeamMemberCard member={member} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              label="Appointments pending"
              title="Leadership appointments have not been announced yet"
              description="Open Source Juba is in its founding stage. Team members will be introduced here, with their roles and backgrounds, once they are formally appointed."
            >
              <Button to="#volunteer" size="sm" variant="secondary">
                Explore volunteer roles
              </Button>
            </EmptyState>
          )}
        </div>
      </Section>

      <Section id="structure" labelledBy="structure-title">
        <Reveal>
          <SectionHeading
            id="structure-title"
            eyebrow="Organisational structure"
            title="How the organisation is proposed to work"
            description="This structure is a proposal. It shows how responsibilities are expected to be shared as Open Source Juba grows."
          />
        </Reveal>
        <div className="mt-14">
          <OrganizationalStructure />
        </div>
      </Section>

      <VolunteerSection />
    </>
  )
}
