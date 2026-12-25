import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import PublicFooter from './PublicFooter'
import PublicHeader from './PublicHeader'
import ScrollManager from './ScrollManager'

export default function PageLayout() {
  const mainRef = useRef(null)
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)

  // After client-side navigation, move focus to the new page's content so
  // keyboard and screen-reader users start at the top of it.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy px-5 py-3 font-semibold text-offwhite focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <PublicHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <PublicFooter />
      <ScrollManager />
    </div>
  )
}
