import Button from '../components/common/Button'
import CallToAction from '../components/common/CallToAction'
import ContributionJourney from '../components/landing/ContributionJourney'
import EventsSection from '../components/landing/EventsSection'
import FocusAreasSection from '../components/landing/FocusAreasSection'
import HeroSection from '../components/landing/HeroSection'
import PartnersSection from '../components/landing/PartnersSection'
import ProjectsSection from '../components/landing/ProjectsSection'
import TechnologySection from '../components/landing/TechnologySection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function LandingPage() {
  useDocumentTitle()

  return (
    <>
      <HeroSection />
      <ContributionJourney />
      <TechnologySection />
      <FocusAreasSection />
      <ProjectsSection />
      <EventsSection />
      <PartnersSection />
      <CallToAction
        id="final-cta"
        eyebrow="Build with us"
        title="The Future of Technology in South Sudan Is Something We Can Build Together."
        description="Whether you are writing your first line of code or leading engineering teams, there is a place for you in Open Source Juba."
      >
        <Button to="/community#join" variant="light">
          Join the Community
        </Button>
        <Button to="/#partners" variant="outlineLight">
          Partner With Us
        </Button>
      </CallToAction>
    </>
  )
}
