import GeographicScope from '../components/about/GeographicScope'
import MissionVision from '../components/about/MissionVision'
import OurStory from '../components/about/OurStory'
import ProgrammeDetails from '../components/about/ProgrammeDetails'
import ValuesSection from '../components/about/ValuesSection'
import Button from '../components/common/Button'
import CallToAction from '../components/common/CallToAction'
import PageHero from '../components/common/PageHero'
import { aboutContent } from '../content/about'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function AboutPage() {
  useDocumentTitle('About Us')
  const { hero } = aboutContent

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description}>
        <Button to="/community#join">Join the Community</Button>
        <Button to="#programmes" variant="secondary">
          View programmes
        </Button>
      </PageHero>
      <MissionVision />
      <OurStory />
      <ValuesSection />
      <ProgrammeDetails />
      <GeographicScope />
      <CallToAction
        id="about-cta"
        eyebrow="Get involved"
        title="Help shape Open Source Juba from the very beginning."
        description="The community is being built now. Early members will help decide what it becomes."
      >
        <Button to="/community#join" variant="light">
          Join the Community
        </Button>
        <Button to="/team#volunteer" variant="outlineLight">
          Volunteer with us
        </Button>
      </CallToAction>
    </>
  )
}
