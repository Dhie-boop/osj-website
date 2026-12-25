/**
 * Organisation-wide facts.
 *
 * Everything here must be real. Fields that are `null` or empty arrays have not
 * been established yet. The interface shows an honest empty state for them, so
 * when a real value exists, filling it in here updates every page.
 */
export const site = {
  name: 'Open Source Juba',
  shortName: 'OSJ',
  tagline: 'Building Together. Contributing Globally.',
  status: 'proposed', // 'proposed' | 'established'

  /** Official contact email, e.g. 'hello@example.org'. Not yet established. */
  contactEmail: null,

  /**
   * Official social accounts. Add an entry only once the account exists:
   * { label: 'GitHub', href: 'https://github.com/<org>' }
   * Supported labels: GitHub, LinkedIn, Facebook, X.
   */
  socialLinks: [],
}

/** Primary navigation. The logo is the only link to the landing page. */
export const primaryNavigation = [
  { label: 'About Us', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Community', to: '/community' },
  { label: 'Blog', to: '/blog' },
]
