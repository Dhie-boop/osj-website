import { afterEach, describe, expect, it, vi } from 'vitest'
import { EMPTY_MEMBERSHIP, submitMembership, validateMembership } from './membership'

const valid = {
  fullName: 'Test Person',
  email: 'person@example.com',
  location: 'Juba',
  interest: 'Web development',
  experience: 'Beginner: just getting started',
  github: '',
  reason: 'I want to learn how to contribute to open source.',
}

describe('validateMembership', () => {
  it('requires every mandatory field', () => {
    const errors = validateMembership(EMPTY_MEMBERSHIP)
    expect(Object.keys(errors).sort()).toEqual(['email', 'experience', 'fullName', 'interest', 'location', 'reason'])
  })

  it('accepts a complete registration', () => {
    expect(validateMembership(valid)).toEqual({})
  })

  it('validates email and optional GitHub formats', () => {
    expect(validateMembership({ ...valid, email: 'not-an-email' }).email).toBeDefined()
    expect(validateMembership({ ...valid, github: 'octocat' })).toEqual({})
    expect(validateMembership({ ...valid, github: 'https://github.com/octocat' })).toEqual({})
    expect(validateMembership({ ...valid, github: 'https://example.com/me' }).github).toBeDefined()
  })
})

describe('submitMembership', () => {
  afterEach(() => vi.restoreAllMocks())

  it('refuses to submit without an endpoint', async () => {
    await expect(submitMembership(valid, null)).rejects.toThrow('No membership endpoint')
  })

  it('posts trimmed JSON and rejects HTTP errors', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 201 }))
    await submitMembership({ ...valid, fullName: '  Test Person  ' }, 'https://api.example.test/members')
    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('https://api.example.test/members')
    expect(JSON.parse(options.body).fullName).toBe('Test Person')

    fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }))
    await expect(submitMembership(valid, 'https://api.example.test/members')).rejects.toThrow('500')
  })
})
