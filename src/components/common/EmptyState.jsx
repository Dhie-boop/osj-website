import { cx } from '../../lib/format'

/** Honest placeholder for content that does not exist yet. */
export default function EmptyState({ label = 'Nothing here yet', title, description, children, tone = 'light', className }) {
  const dark = tone === 'dark'
  return (
    <div
      className={cx(
        'rounded-[var(--radius-card)] border border-dashed px-6 py-10 sm:px-10 sm:py-12',
        dark ? 'border-offwhite/25 bg-offwhite/[0.03]' : 'border-grey-500/60 bg-white/60',
        className,
      )}
    >
      <p className={cx('text-xs font-semibold tracking-[0.16em] uppercase', dark ? 'text-navy-300' : 'text-muted')}>
        {label}
      </p>
      <h3 className={cx('mt-3 text-xl font-semibold', dark && 'text-offwhite')}>{title}</h3>
      {description && (
        <p className={cx('mt-2 max-w-2xl leading-relaxed', dark ? 'text-grey' : 'text-muted')}>{description}</p>
      )}
      {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
    </div>
  )
}
