import Container from './Container'

/** Deep navy closing call to action. */
export default function CallToAction({ id = 'cta', eyebrow, title, description, children }) {
  return (
    <section aria-labelledby={`${id}-title`} className="px-3 py-8 sm:px-4">
      <div className="surface-dark relative mx-auto max-w-[98%] overflow-hidden rounded-[2rem] bg-navy py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-offwhite)_1px,transparent_1px),linear-gradient(90deg,var(--color-offwhite)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <Container className="relative text-center">
          {eyebrow && <p className="eyebrow mb-5 text-navy-300">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="mx-auto max-w-4xl text-3xl font-bold tracking-tight text-offwhite sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {title}
          </h2>
          {description && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed font-light text-navy-100">{description}</p>}
          {children && <div className="mt-10 flex flex-wrap justify-center gap-3">{children}</div>}
        </Container>
      </div>
    </section>
  )
}
