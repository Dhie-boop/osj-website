import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

/**
 * Scroll behaviour for client-side navigation:
 * - a URL hash scrolls to its anchor, which is also correct on first load;
 * - moving to a different page (push or replace) starts at the top;
 * - back and forward (POP) keep the browser's native scroll restoration;
 * - search-parameter changes on the same page (e.g. blog filters) keep their place.
 * Only an anchor jump within the current page animates, and never with reduced motion.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPathname = useRef(null)

  useLayoutEffect(() => {
    const firstRender = previousPathname.current === null
    const pageChanged = !firstRender && previousPathname.current !== pathname
    previousPathname.current = pathname
    const behavior = firstRender || pageChanged || prefersReducedMotion() ? 'instant' : 'smooth'

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ block: 'start', behavior })
        return
      }
    }
    if (pageChanged && navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigationType])

  return null
}
