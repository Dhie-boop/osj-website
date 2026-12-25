import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './renderRoute'

const PAGES = [
  ['/', /Building Together\. Contributing Globally\./],
  ['/about', /Building a Stronger Open-Source Community in South Sudan/],
  ['/team', /The People Behind the Community/],
  ['/community', /Learn, Connect and Contribute Together/],
  ['/blog', /Ideas, Knowledge and Stories from the Open-Source Community/],
]

describe('routing', () => {
  it.each(PAGES)('renders %s with its page heading', async (path, heading) => {
    renderRoute(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('shows a not-found page for unknown routes', async () => {
    renderRoute('/does-not-exist')
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })

  it('shows a not-found page for unknown articles', async () => {
    renderRoute('/blog/unknown-article')
    expect(await screen.findByRole('heading', { level: 1, name: 'Article not found' })).toBeInTheDocument()
  })
})

describe('primary navigation', () => {
  it('contains only About Us, Team, Community and Blog, with no Home item', async () => {
    renderRoute('/')
    const [nav] = await screen.findAllByRole('navigation', { name: 'Main' })
    const labels = within(nav).getAllByRole('link').map((link) => link.textContent)
    expect(labels).toEqual(['About Us', 'Team', 'Community', 'Blog'])
    expect(screen.queryByRole('link', { name: /^home$/i })).not.toBeInTheDocument()
  })

  it('uses the logo as the only link home', async () => {
    renderRoute('/team')
    const logo = await screen.findByRole('link', { name: 'Open Source Juba, home' })
    expect(logo).toHaveAttribute('href', '/')
  })

  it('marks the current page as active', async () => {
    renderRoute('/community')
    const [nav] = await screen.findAllByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Community' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Team' })).not.toHaveAttribute('aria-current')
  })

  it('navigates between pages from the header and back home via the logo', async () => {
    const user = userEvent.setup()
    const { router } = renderRoute('/')
    const [nav] = await screen.findAllByRole('navigation', { name: 'Main' })
    await user.click(within(nav).getByRole('link', { name: 'About Us' }))
    expect(router.state.location.pathname).toBe('/about')
    await user.click(screen.getByRole('link', { name: 'Open Source Juba, home' }))
    expect(router.state.location.pathname).toBe('/')
  })

  it('opens and closes the mobile menu from the keyboard', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const toggle = await screen.findByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const panel = document.getElementById(toggle.getAttribute('aria-controls'))
    expect(panel).toBeVisible()
    expect(within(panel).getAllByRole('link')).toHaveLength(4)

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('closes the mobile menu after choosing a page', async () => {
    const user = userEvent.setup()
    const { router } = renderRoute('/')
    await user.click(await screen.findByRole('button', { name: 'Open menu' }))
    const panel = document.getElementById('mobile-navigation')
    await user.click(within(panel).getByRole('link', { name: 'Blog' }))
    expect(router.state.location.pathname).toBe('/blog')
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('footer', () => {
  it('has the wordmark, page links and copyright', async () => {
    renderRoute('/')
    const footer = await screen.findByRole('contentinfo')
    const footerNav = within(footer).getByRole('navigation', { name: 'Explore' })
    expect(within(footerNav).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/about',
      '/team',
      '/community',
      '/blog',
    ])
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Open Source Juba. All rights reserved.`)
    expect(within(footer).getAllByText('Open Source Juba', { exact: false }).length).toBeGreaterThan(0)
  })

  it('does not invent contact details or social accounts', async () => {
    renderRoute('/')
    const footer = await screen.findByRole('contentinfo')
    expect(within(footer).queryByRole('link', { name: /@/ })).not.toBeInTheDocument()
    expect(footer.querySelector('a[href^="mailto:"]')).toBeNull()
    expect(footer).toHaveTextContent('Our official social channels will be listed here once established.')
  })
})
