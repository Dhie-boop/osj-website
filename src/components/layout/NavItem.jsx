import { NavLink } from 'react-router'
import { cx } from '../../lib/format'

/** A primary navigation link. NavLink sets aria-current="page" when active. */
export default function NavItem({ to, children, layout = 'inline', onNavigate }) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(
          'relative rounded-full font-medium transition-colors duration-200',
          layout === 'inline' ? 'px-4 py-2 text-[0.95rem]' : 'block px-4 py-3 text-lg',
          isActive ? 'bg-navy-100 text-navy font-semibold' : 'text-charcoal hover:bg-grey-100 hover:text-navy',
        )
      }
    >
      {children}
    </NavLink>
  )
}
