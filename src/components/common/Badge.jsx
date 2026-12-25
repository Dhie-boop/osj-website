import { cx } from '../../lib/format'

const VARIANTS = {
  neutral: 'border-grey bg-white text-charcoal',
  navy: 'border-navy bg-navy text-offwhite',
  proposed: 'border-dashed border-navy-300 bg-navy-100/60 text-navy',
  dark: 'border-offwhite/20 bg-offwhite/5 text-grey-100',
}

/** A small text label. Use variant "proposed" for anything not yet established. */
export default function Badge({ variant = 'neutral', className, children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide uppercase',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
