import { organisationalStructure } from '../../content/team'
import { teamMembers } from '../../content/team'
import { cx } from '../../lib/format'
import Badge from '../common/Badge'

function Unit({ unit, emphasis }) {
  const holder = unit.status === 'appointed' ? teamMembers.find((member) => member.id === unit.holder) : null
  return (
    <div
      className={cx(
        'relative h-full rounded-2xl border p-5 text-left',
        unit.status === 'proposed' ? 'border-dashed border-navy-300 bg-white' : 'border-navy bg-white',
        emphasis && 'sm:p-6',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className={cx('font-bold tracking-tight', emphasis ? 'text-lg' : 'text-base')}>{unit.name}</h3>
        <Badge variant={unit.status === 'proposed' ? 'proposed' : 'navy'}>
          {unit.status === 'proposed' ? 'Proposed' : 'Appointed'}
        </Badge>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{unit.responsibility}</p>
      {holder && <p className="mt-3 text-sm font-semibold text-navy">{holder.name}</p>}
    </div>
  )
}

/** Proposed structure, drawn as a simple top-down chart. */
export default function OrganizationalStructure() {
  const { governance, executive, units } = organisationalStructure
  return (
    <figure>
      <div className="mx-auto max-w-md">
        <Unit unit={governance} emphasis />
      </div>
      <div aria-hidden="true" className="mx-auto h-8 w-px bg-navy-300" />
      <div className="mx-auto max-w-md">
        <Unit unit={executive} emphasis />
      </div>
      <div aria-hidden="true" className="mx-auto h-8 w-px bg-navy-300" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {units.map((unit, index) => (
          <li key={unit.id} className="relative lg:pt-8">
            {/* Each column draws its share of the horizontal connector (gap-4 = 1rem, so extend 0.5rem each side). */}
            <span
              aria-hidden="true"
              className={cx(
                'absolute top-0 hidden h-px bg-navy-300 lg:block',
                index === 0 ? 'left-1/2' : '-left-2',
                index === units.length - 1 ? 'right-1/2' : '-right-2',
              )}
            />
            <span aria-hidden="true" className="absolute top-0 left-1/2 hidden h-8 w-px bg-navy-300 lg:block" />
            <Unit unit={unit} />
          </li>
        ))}
      </ul>
      <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
        <Badge variant="proposed">Proposed</Badge>
        Positions marked as proposed have not been filled. They will be marked as appointed once confirmed.
      </figcaption>
    </figure>
  )
}
