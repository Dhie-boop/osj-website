/** Validation and submission for the community membership form. */

export const EMPTY_MEMBERSHIP = {
  fullName: '',
  email: '',
  location: '',
  interest: '',
  experience: '',
  github: '',
  reason: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const GITHUB_PATTERN = /^(?:https?:\/\/(?:www\.)?github\.com\/)?[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/?$/

export function validateMembership(values) {
  const errors = {}

  if (values.fullName.trim().length < 2) errors.fullName = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (!values.location.trim()) errors.location = 'Enter your city or country.'
  if (!values.interest) errors.interest = 'Choose an area of interest.'
  if (!values.experience) errors.experience = 'Choose your experience level.'
  if (values.github.trim() && !GITHUB_PATTERN.test(values.github.trim())) {
    errors.github = 'Enter a GitHub username or a github.com profile link.'
  }
  if (values.reason.trim().length < 20) errors.reason = 'Tell us a little more: at least 20 characters.'

  return errors
}

/** The configured endpoint, or null when no backend exists yet. */
export const membershipEndpoint = import.meta.env.VITE_MEMBERSHIP_ENDPOINT?.trim() || null

/** Sends the registration as JSON. Rejects on network or HTTP errors. */
export async function submitMembership(values, endpoint = membershipEndpoint) {
  if (!endpoint) throw new Error('No membership endpoint is configured.')

  const payload = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) throw new Error(`Registration failed with status ${response.status}.`)
}
