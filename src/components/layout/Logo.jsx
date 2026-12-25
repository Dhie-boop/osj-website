import { Link } from 'react-router'
import { site } from '../../content/site'
import { cx } from '../../lib/format'

/**
 * Official artwork in both colourways. CSS picks the one for the current
 * theme, so the right logo shows from the first paint.
 */
function ThemedImage({ name, className, ...props }) {
  return (
    <>
      <img src={`/${name}.webp`} className={cx(className, 'dark:hidden')} {...props} />
      <img src={`/${name}-dark.webp`} className={cx(className, 'hidden dark:block')} {...props} />
    </>
  )
}

/** The full official logo: symbol, OSJ and the organisation name. */
export function FullLogo({ className }) {
  return (
    <ThemedImage
      name="osj-logo"
      alt={`${site.name} logo`}
      width="893"
      height="365"
      loading="lazy"
      className={className}
    />
  )
}

/** Brand link to the landing page: the official symbol with the site name. */
export default function Logo({ onNavigate }) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      aria-label={`${site.name}, home`}
      className="group inline-flex min-w-0 items-center gap-3 rounded-lg py-1"
    >
      <ThemedImage name="osj-mark" alt="" width="160" height="160" className="size-11 shrink-0" />
      <span className="truncate text-[1.05rem] font-bold tracking-tight text-navy">{site.name}</span>
    </Link>
  )
}
