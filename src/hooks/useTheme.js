import { useEffect, useState } from 'react'
import { applyTheme, getStoredTheme, resolveTheme, storeTheme, systemThemeQuery } from '../lib/theme'

/** Current theme and a toggle. Follows the device setting until the visitor chooses. */
export function useTheme() {
  const [theme, setTheme] = useState(resolveTheme)

  useEffect(() => applyTheme(theme), [theme])

  useEffect(() => {
    const query = systemThemeQuery()
    const onChange = () => {
      if (!getStoredTheme()) setTheme(resolveTheme())
    }
    query?.addEventListener('change', onChange)
    return () => query?.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)
    setTheme(next)
  }

  return { theme, toggleTheme }
}
