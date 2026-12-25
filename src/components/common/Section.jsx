import { cx } from '../../lib/format'
import Container from './Container'

const TONES = {
  default: '',
  white: 'bg-white border-y border-grey-100',
  dark: 'surface-dark bg-charcoal text-grey-100',
  navy: 'surface-dark bg-navy text-navy-100',
}

/** A page section with consistent vertical rhythm. */
export default function Section({ id, labelledBy, tone = 'default', className, containerClassName, children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('py-20 sm:py-24 lg:py-28', TONES[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
