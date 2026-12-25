import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MembershipForm from '../components/community/MembershipForm'

async function fillValidForm(user) {
  await user.type(screen.getByLabelText(/^Full name/), 'Test Person')
  await user.type(screen.getByLabelText(/^Email/), 'person@example.com')
  await user.type(screen.getByLabelText(/^City or country/), 'Juba')
  await user.selectOptions(screen.getByLabelText(/^Area of interest/), 'Web development')
  await user.selectOptions(screen.getByLabelText(/^Technical skills/), 'Beginner: just getting started')
  await user.type(screen.getByLabelText(/^Why do you want to join/), 'I would like to learn open-source collaboration.')
}

describe('membership form', () => {
  afterEach(() => vi.restoreAllMocks())

  it('shows accessible errors and focuses the first invalid field', async () => {
    const user = userEvent.setup()
    render(<MembershipForm endpoint={null} />)
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please correct 6 fields')
    const name = screen.getByLabelText(/^Full name/)
    expect(name).toHaveFocus()
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveAccessibleDescription('Enter your full name.')

    await user.type(name, 'Test Person')
    expect(name).not.toHaveAttribute('aria-invalid')
  })

  it('never pretends to register when no endpoint is configured', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    render(<MembershipForm endpoint={null} />)
    expect(screen.getByText('Online registration is not open yet.')).toBeInTheDocument()

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))
    expect(screen.getByRole('status')).toHaveTextContent('they have not been sent')
    expect(screen.queryByText('Thank you for registering.')).not.toBeInTheDocument()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('submits to the endpoint and confirms only after success', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }))
    render(<MembershipForm endpoint="https://api.example.test/members" />)
    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByText('Thank you for registering.')).toBeInTheDocument()
    expect(fetchSpy).toHaveBeenCalledOnce()
    expect(JSON.parse(fetchSpy.mock.calls[0][1].body)).toMatchObject({ email: 'person@example.com', location: 'Juba' })
  })

  it('reports failures and keeps the entered details', async () => {
    const user = userEvent.setup()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 503 }))
    render(<MembershipForm endpoint="https://api.example.test/members" />)
    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Submit registration' }))

    expect(await screen.findByRole('status')).toHaveTextContent('your registration was not received')
    expect(screen.getByLabelText(/^Full name/)).toHaveValue('Test Person')
  })
})
