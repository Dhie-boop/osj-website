import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import CodeEditorDemo from '../components/landing/CodeEditorDemo'
import ContributionJourney from '../components/landing/ContributionJourney'
import GitBranchVisualization from '../components/landing/GitBranchVisualization'
import EventsSection from '../components/landing/EventsSection'
import PartnersSection from '../components/landing/PartnersSection'
import ProjectsSection from '../components/landing/ProjectsSection'
import { upcomingEvents } from '../lib/events'

const withRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('developer workspace', () => {
  it('switches files in the explorer', async () => {
    const user = userEvent.setup()
    render(<CodeEditorDemo />)
    expect(screen.getByLabelText('Contents of src/community.py')).toHaveTextContent('def build_community():')

    const explorer = screen.getAllByRole('navigation', { name: 'Example repository files' })[1]
    await user.click(within(explorer).getByRole('button', { name: /welcome\.js/ }))
    expect(screen.getByLabelText('Contents of src/welcome.js')).toHaveTextContent('function welcome(name)')
  })

  it('runs the active file in the simulated terminal', async () => {
    const user = userEvent.setup()
    render(<CodeEditorDemo />)
    await user.click(screen.getByRole('button', { name: /^Run/ }))
    const log = screen.getByRole('log', { name: 'Terminal output' })
    expect(log).toHaveTextContent('python src/community.py')
    expect(log).toHaveTextContent('Open Source Juba: contribute')
  })

  it('accepts typed commands, recalls history and clears', async () => {
    const user = userEvent.setup()
    render(<CodeEditorDemo />)
    const input = screen.getByRole('textbox', { name: /type a command/i })
    await user.type(input, 'git branch{Enter}')
    const log = screen.getByRole('log', { name: 'Terminal output' })
    expect(log).toHaveTextContent('* first-contribution')

    await user.type(input, '{ArrowUp}')
    expect(input).toHaveValue('git branch')

    await user.clear(input)
    await user.type(input, 'clear{Enter}')
    expect(log).toBeEmptyDOMElement()
  })

  it('runs suggested commands and expands the terminal', async () => {
    const user = userEvent.setup()
    render(<CodeEditorDemo />)
    await user.click(screen.getByRole('button', { name: 'pytest' }))
    expect(screen.getByRole('log', { name: 'Terminal output' })).toHaveTextContent('1 passed')

    const expand = screen.getByRole('button', { name: 'Expand terminal' })
    await user.click(expand)
    expect(screen.getByRole('button', { name: 'Collapse terminal' })).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('contribution journey', () => {
  it('moves between stages with buttons and tabs', async () => {
    const user = userEvent.setup()
    withRouter(<ContributionJourney />)
    expect(screen.getByRole('tab', { name: /Find an issue/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Fix broken link in installation guide')

    await user.click(screen.getByRole('button', { name: /Next stage/ }))
    expect(screen.getByRole('tab', { name: /Make a change/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('git switch -c fix-installation-link')

    await user.click(screen.getByRole('tab', { name: /Collaborate and learn/ }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Merged fix-installation-link into main')
    expect(screen.getByRole('link', { name: /Start the full journey/ })).toHaveAttribute('href', '/community#first-contribution')
  })

  it('supports arrow, Home and End keys between tabs', async () => {
    const user = userEvent.setup()
    withRouter(<ContributionJourney />)
    screen.getByRole('tab', { name: /Find an issue/ }).focus()

    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: /Make a change/ })).toHaveFocus()
    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: /Collaborate and learn/ })).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: /Find an issue/ })).toHaveFocus()
    await user.keyboard('{ArrowLeft}{Home}')
    expect(screen.getByRole('tab', { name: /Find an issue/ })).toHaveAttribute('aria-selected', 'true')
  })

  it('disables Previous on the first stage', () => {
    withRouter(<ContributionJourney />)
    expect(screen.getByRole('button', { name: /Previous stage/ })).toBeDisabled()
  })
})

describe('git branch visualisation', () => {
  it('shows details for the selected commit', async () => {
    const user = userEvent.setup()
    render(<GitBranchVisualization />)
    expect(screen.getByRole('heading', { name: 'Merge pull request: first-contribution' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Add welcome script/ }))
    expect(screen.getByRole('heading', { name: 'Add welcome script' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Add welcome script/ })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('content-driven sections', () => {
  it('show empty states instead of invented projects, events and partners', () => {
    withRouter(
      <>
        <ProjectsSection items={[]} />
        <EventsSection items={[]} />
        <PartnersSection items={[]} />
      </>,
    )
    expect(screen.getByText('The first community projects have not started yet')).toBeInTheDocument()
    expect(screen.getByText('No events have been scheduled yet')).toBeInTheDocument()
    expect(screen.getByText('No partnerships have been confirmed yet')).toBeInTheDocument()
  })

  it('render real entries when they exist', () => {
    withRouter(
      <>
        <ProjectsSection
          items={[{ id: 'p', name: 'Fixture project', description: 'D', category: 'Education', technologies: ['Python'], repository: 'https://example.test/repo', status: 'Active' }]}
        />
        <EventsSection
          items={[{ id: 'e', title: 'Fixture workshop', type: 'Workshop', date: '2999-01-01', location: 'Juba', description: 'D' }]}
        />
      </>,
    )
    expect(screen.getByRole('heading', { name: 'Fixture project' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Fixture workshop' })).toBeInTheDocument()
  })

  it('hides past events', () => {
    const list = [
      { id: 'old', date: '2020-01-01' },
      { id: 'later', date: '2030-06-01' },
      { id: 'soon', date: '2030-01-01' },
    ]
    expect(upcomingEvents(list, '2026-12-23').map((event) => event.id)).toEqual(['soon', 'later'])
  })
})
