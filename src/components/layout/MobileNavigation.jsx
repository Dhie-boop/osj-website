import { useEffect, useRef } from 'react'
import { primaryNavigation } from '../../content/site'
import NavItem from './NavItem'

/**
 * Disclosure panel holding the same four links as the desktop navigation.
 * It is always in the DOM, so the toggle's aria-controls points at a real element.
 */
export default function MobileNavigation({ id, open, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (open) panelRef.current?.querySelector('a')?.focus()
  }, [open])

  return (
    <nav id={id} ref={panelRef} aria-label="Main" hidden={!open} className="border-t border-grey-100 px-2 pt-2 pb-3 md:hidden">
      <ul className="grid gap-1">
        {primaryNavigation.map((item) => (
          <li key={item.to}>
            <NavItem to={item.to} layout="stacked" onNavigate={onClose}>
              {item.label}
            </NavItem>
          </li>
        ))}
      </ul>
    </nav>
  )
}
