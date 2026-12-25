/**
 * Appointed team members only. This list is empty until appointments are made.
 * {
 *   id: 'firstname-lastname',
 *   name: 'Full Name',
 *   position: 'Community Director',
 *   bio: 'Short biography.',
 *   background: 'Professional background.',
 *   photo: '/team/firstname-lastname.webp',   // optional, served from /public
 *   linkedin: 'https://www.linkedin.com/in/…', // optional
 *   github: 'https://github.com/…',            // optional
 * }
 */
export const teamMembers = []

/**
 * Proposed organisational structure. Every unit is proposed until someone is
 * appointed to it. Then set `status: 'appointed'` and `holder` to the member's id.
 */
export const organisationalStructure = {
  governance: {
    id: 'governing-board',
    name: 'Governing Board',
    status: 'proposed',
    responsibility: 'Provides oversight, accountability and strategic direction.',
  },
  executive: {
    id: 'executive-director',
    name: 'Executive Director / Community Director',
    status: 'proposed',
    responsibility: 'Leads day-to-day operations and represents the community.',
  },
  units: [
    {
      id: 'programmes-training',
      name: 'Programmes and Training',
      status: 'proposed',
      responsibility: 'Designs and delivers learning paths, workshops and mentorship.',
    },
    {
      id: 'technology-projects',
      name: 'Technology and Projects',
      status: 'proposed',
      responsibility: 'Coordinates community projects, repositories and technical standards.',
    },
    {
      id: 'community-events',
      name: 'Community and Events',
      status: 'proposed',
      responsibility: 'Organises meetups and events and supports members.',
    },
    {
      id: 'partnerships-finance',
      name: 'Partnerships and Finance',
      status: 'proposed',
      responsibility: 'Builds partnerships and manages resources responsibly.',
    },
  ],
}

export const volunteerAreas = [
  { name: 'Technical mentorship', text: 'Guide newcomers through code, tools and their first contributions.' },
  { name: 'Workshop facilitation', text: 'Lead or co-lead hands-on sessions on Git, programming and open source.' },
  { name: 'Community coordination', text: 'Welcome new members and keep conversations helpful and inclusive.' },
  { name: 'Documentation', text: 'Write guides, tutorials and onboarding material for the community.' },
  { name: 'Event organisation', text: 'Plan logistics, venues and schedules for meetups and workshops.' },
  { name: 'Partnerships', text: 'Connect the community with organisations that share its goals.' },
]
