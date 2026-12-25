import Container from './Container'

/** Opening section for the inner pages. */
export default function PageHero({ eyebrow, title, description, children, aside }) {
  return (
    <section aria-labelledby="page-title" className="pt-14 pb-16 sm:pt-20 sm:pb-20">
      <Container className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 id="page-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed font-light text-charcoal sm:text-xl">{description}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </Container>
    </section>
  )
}
