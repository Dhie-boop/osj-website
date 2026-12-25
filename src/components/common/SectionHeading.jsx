import { cx } from '../../lib/format'

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as: Heading = 'h2',
  className,
  children,
}) {
  const dark = tone === 'dark'
  return (
    <div className={cx('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cx('eyebrow mb-4', dark && 'text-navy-300')}>{eyebrow}</p>}
      <Heading
        id={id}
        className={cx(
          'text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]',
          dark && 'text-offwhite',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cx('mt-5 text-lg leading-relaxed font-light', dark ? 'text-grey' : 'text-charcoal')}>{description}</p>
      )}
      {children}
    </div>
  )
}
