import Button from '../components/common/Button'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import Section from '../components/common/Section'
import SectionHeading from '../components/common/SectionHeading'
import CommunityActivityCard from '../components/community/CommunityActivityCard'
import CommunityChannels from '../components/community/CommunityChannels'
import FirstContributionSection from '../components/community/FirstContributionSection'
import MembershipForm from '../components/community/MembershipForm'
import { communityContent } from '../content/community'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function CommunityPage() {
  useDocumentTitle('Community')
  const { hero, audiences, activities } = communityContent

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description}>
        <Button to="#join">Register your interest</Button>
        <Button to="#first-contribution" variant="secondary">
          First contribution journey
        </Button>
      </PageHero>

      <Section id="who-can-join" labelledBy="who-can-join-title" tone="white">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <SectionHeading
              id="who-can-join-title"
              eyebrow="Who can join?"
              title="Everyone who wants to learn and build"
              description="No experience is required. Curiosity and a willingness to collaborate are what matter."
            />
          </Reveal>
          <ul className="divide-y divide-grey border-y border-grey">
            {audiences.map((audience) => (
              <li key={audience.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6">
                <h3 className="text-lg font-bold tracking-tight sm:w-64 sm:shrink-0">{audience.name}</h3>
                <p className="text-muted">{audience.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="activities" labelledBy="activities-title">
        <Reveal>
          <SectionHeading
            id="activities-title"
            eyebrow="Community activities"
            title="Ways we plan to learn and build together"
            description="These are the activities the community intends to run. Dates will be announced on the landing page once they are confirmed."
          />
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => (
            <Reveal as="li" key={activity.name}>
              <CommunityActivityCard activity={activity} index={index} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <FirstContributionSection />
      <CommunityChannels />

      <Section id="join" labelledBy="join-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="join-title"
              eyebrow="Membership"
              title="Become a member"
              description="Tell us a little about yourself and what you would like to learn or contribute. Membership is free and open to everyone."
            />
          </div>
          <MembershipForm />
        </div>
      </Section>
    </>
  )
}
