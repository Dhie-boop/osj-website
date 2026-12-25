import { useEffect } from 'react'
import { site } from '../content/site'

/** Sets the browser tab title for a page. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : `${site.name}: ${site.tagline}`
  }, [title])
}
