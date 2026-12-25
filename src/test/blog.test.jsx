import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import PageLayout from '../components/layout/PageLayout'
import ArticlePage from '../pages/ArticlePage'
import BlogPage from '../pages/BlogPage'
import { relatedArticles } from '../lib/blog'
import { articleFixtures } from './fixtures'
import { renderRoute } from './renderRoute'

const fixtureRoutes = [
  {
    element: <PageLayout />,
    children: [
      { path: 'blog', element: <BlogPage articles={articleFixtures} /> },
      { path: 'blog/:slug', element: <ArticlePage articles={articleFixtures} /> },
    ],
  },
]

describe('blog', () => {
  it('shows an empty state while no articles are published', async () => {
    renderRoute('/blog')
    expect(await screen.findByText('The first articles are being written')).toBeInTheDocument()
  })

  it('shows the featured article and the remaining articles', async () => {
    renderRoute('/blog', fixtureRoutes)
    const featured = await screen.findByRole('region', { name: 'Featured article' })
    expect(within(featured).getByRole('heading', { name: 'Fixture: Git basics' })).toBeInTheDocument()
    expect(within(featured).getByRole('link', { name: /Read article/ })).toHaveAttribute('href', '/blog/fixture-git-basics')
    expect(screen.getByRole('heading', { level: 3, name: 'Fixture: Python loops' })).toBeInTheDocument()
  })

  it('filters by category through the URL', async () => {
    const user = userEvent.setup()
    const { router } = renderRoute('/blog', fixtureRoutes)
    await user.click(await screen.findByRole('button', { name: /^Programming/ }))

    expect(router.state.location.search).toBe('?category=programming')
    expect(screen.getByRole('button', { name: /^Programming/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { level: 2, name: 'Programming' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Fixture: Branching' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /^Community Updates/ }))
    expect(screen.getByText(/No Community Updates articles have been published yet/)).toBeInTheDocument()
  })

  it('renders the article layout with sharing links and related articles', async () => {
    renderRoute('/blog/fixture-git-basics', fixtureRoutes)
    expect(await screen.findByRole('heading', { level: 1, name: 'Fixture: Git basics' })).toBeInTheDocument()
    expect(screen.getByText('git init')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', expect.stringContaining('linkedin.com'))
    const related = screen.getByRole('region', { name: 'Related articles' })
    expect(within(related).getAllByRole('article')[0]).toHaveTextContent('Fixture: Branching')
  })

  it('orders related articles by category, then by date', () => {
    const [first] = articleFixtures
    expect(relatedArticles(first, articleFixtures).map((article) => article.slug)).toEqual([
      'fixture-more-git',
      'fixture-python',
    ])
  })
})
