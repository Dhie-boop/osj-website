export const blogContent = {
  hero: {
    eyebrow: 'Blog',
    title: 'Ideas, Knowledge and Stories from the Open-Source Community',
    description:
      'Tutorials, community updates and perspectives on open source and technology in South Sudan.',
  },
}

export const categories = [
  { id: 'open-source', name: 'Open Source' },
  { id: 'programming', name: 'Programming' },
  { id: 'git-and-github', name: 'Git and GitHub' },
  { id: 'developer-tutorials', name: 'Developer Tutorials' },
  { id: 'community-updates', name: 'Community Updates' },
  { id: 'technology-and-innovation', name: 'Technology and Innovation' },
]

/**
 * Published articles, newest first. Empty until real articles are written.
 * The body is an array of blocks, so authors never need raw HTML.
 *
 * {
 *   slug: 'getting-started-with-git',
 *   title: 'Getting Started with Git',
 *   excerpt: 'A one or two sentence summary.',
 *   category: 'git-and-github',                 // a category id from above
 *   author: { name: 'Author Name', role: 'Optional role' },
 *   publishedAt: '2027-01-15',                  // ISO date
 *   readingMinutes: 6,
 *   featured: true,                             // optional, at most one
 *   cover: { src: '/blog/cover.webp', alt: 'Description of the image' }, // optional
 *   body: [
 *     { type: 'paragraph', text: '…' },
 *     { type: 'heading', text: '…' },
 *     { type: 'list', items: ['…', '…'] },
 *     { type: 'code', language: 'bash', code: 'git init' },
 *     { type: 'quote', text: '…' },
 *   ],
 * }
 */
export const articles = []
