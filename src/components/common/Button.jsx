import { Link } from 'react-router'
import { cx } from '../../lib/format'

const VARIANTS = {
  primary: 'bg-navy text-offwhite hover:bg-navy-700 border border-navy',
  secondary: 'bg-white text-navy border border-grey hover:border-navy',
  light: 'bg-offwhite text-navy border border-offwhite hover:bg-white',
  outlineLight: 'bg-transparent text-offwhite border border-offwhite/40 hover:border-offwhite hover:bg-offwhite/5',
}

const SIZES = {
  md: 'px-5 py-3 text-[0.95rem]',
  sm: 'px-4 py-2 text-sm',
}

/**
 * One button style for the whole site. It renders a router Link when given
 * `to`, an anchor when given `href`, and a native button otherwise.
 */
export default function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = cx(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:\/\//.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
