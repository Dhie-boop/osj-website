import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from '../lib/theme'
import { renderRoute } from './renderRoute'

const theme = () => document.documentElement.dataset.theme

function mockSystemTheme(dark) {
  vi.stubGlobal('matchMedia', () => ({ matches: dark, addEventListener() {}, removeEventListener() {} }))
}

beforeEach(() => localStorage.clear())
afterEach(() => {
  localStorage.clear()
  vi.unstubAllGlobals()
})

describe('dark mode', () => {
  it('follows the device setting by default', async () => {
    mockSystemTheme(true)
    renderRoute('/does-not-exist')
    expect(await screen.findByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
    expect(theme()).toBe('dark')
  })

  it('toggles the theme and remembers the choice', async () => {
    mockSystemTheme(false)
    const user = userEvent.setup()
    renderRoute('/does-not-exist')
    await user.click(await screen.findByRole('button', { name: 'Switch to dark mode' }))
    expect(theme()).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(theme()).toBe('light')
  })

  it('prefers a saved choice over the device setting', async () => {
    mockSystemTheme(true)
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    renderRoute('/does-not-exist')
    expect(await screen.findByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
    expect(theme()).toBe('light')
  })
})
