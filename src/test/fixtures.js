/** Test-only article fixtures. They never appear on the site. */
export const articleFixtures = [
  {
    slug: 'fixture-git-basics',
    title: 'Fixture: Git basics',
    excerpt: 'A fixture excerpt about Git.',
    category: 'git-and-github',
    author: { name: 'Fixture Author', role: 'Fixture role' },
    publishedAt: '2027-01-10',
    readingMinutes: 4,
    featured: true,
    body: [
      { type: 'paragraph', text: 'Fixture paragraph.' },
      { type: 'heading', text: 'Fixture heading' },
      { type: 'code', language: 'bash', code: 'git init' },
      { type: 'list', items: ['One', 'Two'] },
    ],
  },
  {
    slug: 'fixture-python',
    title: 'Fixture: Python loops',
    excerpt: 'A fixture excerpt about Python.',
    category: 'programming',
    author: { name: 'Fixture Author' },
    publishedAt: '2027-01-12',
    readingMinutes: 6,
    body: [{ type: 'paragraph', text: 'Loops.' }],
  },
  {
    slug: 'fixture-more-git',
    title: 'Fixture: Branching',
    excerpt: 'A fixture excerpt about branches.',
    category: 'git-and-github',
    author: { name: 'Fixture Author' },
    publishedAt: '2027-01-05',
    body: [{ type: 'paragraph', text: 'Branches.' }],
  },
]
