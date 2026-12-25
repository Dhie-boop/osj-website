import { cx } from '../../lib/format'

/** Toggle buttons for the blog categories. `null` means all categories. */
export default function CategoryFilter({ categories, active, counts, onChange }) {
  const options = [{ id: null, name: 'All articles' }, ...categories]
  return (
    <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option.id === active
        const count = option.id === null ? counts.all : (counts[option.id] ?? 0)
        return (
          <button
            key={option.id ?? 'all'}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={cx(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              selected ? 'border-navy bg-navy text-offwhite' : 'border-grey bg-white text-charcoal hover:border-navy-300',
            )}
          >
            {option.name}
            <span className={cx('ml-2 text-xs', selected ? 'text-navy-300 dark:text-navy-100' : 'text-muted')}>{count}</span>
          </button>
        )
      })}
    </div>
  )
}
