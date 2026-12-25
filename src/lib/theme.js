/**
 * Light and dark theme.
 * The theme lives in the data-theme attribute on <html>. An inline script in
 * index.html sets it before first paint, using the same storage key and rules.
 */
export const THEME_STORAGE_KEY = 'osj-theme'

const THEME_COLOURS = { light: '#1F2E4A', dark: '#0F141C' }

/** The visitor's saved choice, or null when they have not made one. */
export function getStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // Storage can be blocked by browser privacy settings.
  }
}

export function systemThemeQuery() {
  return window.matchMedia?.('(prefers-color-scheme: dark)') ?? null
}

export function resolveTheme() {
  return getStoredTheme() ?? (systemThemeQuery()?.matches ? 'dark' : 'light')
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOURS[theme])
}

export function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // The choice still applies until the page is reloaded.
  }
}
