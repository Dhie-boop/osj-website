import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { primaryNavigation } from '../../content/site'
import Logo from './Logo'
import MobileNavigation from './MobileNavigation'
import NavItem from './NavItem'
import ThemeToggle from './ThemeToggle'

const MOBILE_MENU_ID = 'mobile-navigation'

export default function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const { pathname } = useLocation()

  // Close the menu after navigation.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMenuOpen(false)
  }

  // Escape closes the menu and returns focus to the toggle. So does a click outside it.
  useEffect(() => {
    if (!menuOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="mx-auto max-w-7xl rounded-2xl border border-grey bg-white/95 shadow-[0_6px_24px_-18px_rgb(31_46_74/0.5)] backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between gap-4 pr-2 pl-4 sm:pl-5">
          <Logo onNavigate={() => setMenuOpen(false)} />

          <div className="flex shrink-0 items-center gap-1">
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {primaryNavigation.map((item) => (
                  <li key={item.to}>
                    <NavItem to={item.to}>{item.label}</NavItem>
                  </li>
                ))}
              </ul>
            </nav>

            <ThemeToggle />

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-xl text-navy transition-colors hover:bg-grey-100 md:hidden"
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>

        <MobileNavigation id={MOBILE_MENU_ID} open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  )
}
