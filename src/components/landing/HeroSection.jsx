import { heroContent } from '../../content/landing'
import Button from '../common/Button'
import Container from '../common/Container'
import CodeEditorDemo from './CodeEditorDemo'

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] [background-image:linear-gradient(var(--line-soft)_1px,transparent_1px),linear-gradient(90deg,var(--line-soft)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <Container className="relative grid items-center gap-14 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-12">
        <div>
          <p className="eyebrow mb-6">{heroContent.eyebrow}</p>
          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1.02] font-bold tracking-[-0.025em] sm:text-6xl lg:text-7xl xl:text-[4.4rem]"
          >
            <span className="block text-[0.8em] leading-[1.15] font-light">{heroContent.title}</span>{' '}
            <span className="block">{heroContent.titleEmphasis}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed font-light text-charcoal sm:text-xl">{heroContent.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/community#join">Join the Community</Button>
            <Button to="/about#mission" variant="secondary">
              Explore Our Mission
            </Button>
          </div>
        </div>

        <div className="min-w-0">
          <CodeEditorDemo />
        </div>
      </Container>
    </section>
  )
}
