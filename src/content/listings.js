/**
 * Real-world records. Each list starts empty on purpose: nothing here may be
 * invented. The landing page shows an empty state until real entries exist.
 */

/**
 * Community projects.
 * {
 *   id: 'project-slug',
 *   name: 'Project name',
 *   description: 'What it does and who it helps.',
 *   category: 'Education',
 *   technologies: ['Python', 'Django'],
 *   repository: 'https://github.com/<org>/<repo>',
 *   status: 'Planning' | 'In development' | 'Active' | 'Maintained' | 'Archived',
 * }
 */
export const projects = []

/**
 * Upcoming events only. Add an entry only once its date and venue are confirmed.
 * {
 *   id: 'event-slug',
 *   title: 'Introduction to Git workshop',
 *   type: 'Workshop' | 'Meetup' | 'Community activity',
 *   date: '2027-02-14',            // ISO date
 *   time: '10:00 – 13:00 EAT',     // optional
 *   location: 'Venue, Juba',       // or 'Online'
 *   description: 'Short description.',
 *   registrationUrl: 'https://…',  // optional
 * }
 */
export const events = []

/**
 * Confirmed partners only. A prospective partner must not be listed.
 * {
 *   id: 'partner-slug',
 *   name: 'Organisation name',
 *   url: 'https://…',
 *   logo: '/partners/logo.svg',    // optional, served from /public
 *   description: 'Nature of the partnership.',
 * }
 */
export const partners = []
