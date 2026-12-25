import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { primaryNavigation, site } from '../../content/site'
import { FullLogo } from './Logo'

const footerLink =
  'w-fit rounded-sm text-charcoal/65 underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-navy hover:decoration-navy focus-visible:text-navy'

function ActionLink({ to, title, description }) {
  return (
    <Link
      to={to}
      className="group flex items-start justify-between gap-4 border-b border-grey/70 py-4 first:pt-0 last:border-0 last:pb-0"
    >
      <span>
        <span className="block text-lg font-medium tracking-tight text-charcoal transition-colors group-hover:text-navy">
          {title}
        </span>
        <span className="mt-1 block max-w-[22rem] text-sm leading-relaxed text-charcoal/60">{description}</span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="mt-1 size-5 shrink-0 text-navy transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.7}
      />
    </Link>
  )
}

export default function PublicFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-footer px-3 pt-10 pb-3 sm:px-5 sm:pt-14 lg:px-[3.5vw] lg:pt-20">
      <div className="mx-auto max-w-[1500px]">
        <div className="relative overflow-hidden rounded-t-[2rem] bg-offwhite px-6 pt-10 sm:rounded-t-[2.75rem] sm:px-10 sm:pt-12 lg:px-[8vw] lg:pt-14">
          <div className="relative z-10 grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.72fr_1fr_1.1fr] lg:gap-10">
            <div className="max-w-sm">
              <p className="text-xl font-semibold leading-snug tracking-tight text-charcoal sm:text-[1.35rem]">
                Open Source Juba is a community-driven initiative empowering South Sudanese developers to learn, build
                and contribute globally.
              </p>
            </div>

            <nav aria-label="Explore" className="flex flex-col items-start gap-3">
              <h2 className="mb-1 text-sm font-semibold text-charcoal">Explore</h2>
              {primaryNavigation.map((item) => (
                <Link key={item.to} to={item.to} className={`${footerLink} text-sm`}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col items-start gap-3">
              <h2 className="mb-1 text-sm font-semibold text-charcoal">Connect With Us</h2>
              {site.socialLinks.length > 0 ? (
                <ul className="flex flex-col items-start gap-3">
                  {site.socialLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${footerLink} text-sm`}>
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="max-w-[14rem] text-sm leading-relaxed text-charcoal/60">
                  Our official social channels will be listed here once established.
                </p>
              )}
            </div>

            <div>
              <h2 className="mb-4 text-sm font-semibold text-charcoal">Get Involved</h2>
              <ActionLink
                to="/community#join"
                title="Join the Community"
                description="Become part of a community learning and building with open source."
              />
              <ActionLink
                to="/community"
                title="Partner With Us"
                description="Collaborate with us to strengthen open-source development in South Sudan."
              />
            </div>
          </div>

          <div className="mt-16 flex justify-center pb-14 sm:mt-20 sm:pb-20">
            <FullLogo className="h-auto w-full max-w-[40rem]" />
          </div>
        </div>

        <div className="flex flex-col gap-3 px-2 py-5 text-xs text-charcoal/60 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="italic">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
