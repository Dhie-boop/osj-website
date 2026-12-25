export const communityContent = {
  hero: {
    eyebrow: 'Community',
    title: 'Learn, Connect and Contribute Together',
    description:
      'Open Source Juba is for anyone who wants to learn, build and contribute to open-source software, from people writing their first line of code to experienced engineers.',
  },
  audiences: [
    { name: 'Beginner developers', text: 'Learn the fundamentals with support and patience.' },
    { name: 'Experienced developers', text: 'Mentor others and lead meaningful projects.' },
    { name: 'University students', text: 'Gain practical experience beyond the classroom.' },
    { name: 'Designers', text: 'Bring usability and accessibility to open projects.' },
    { name: 'Technical writers', text: 'Make projects understandable and welcoming.' },
    { name: 'Open-source contributors', text: 'Share your experience of global projects.' },
    { name: 'Technology enthusiasts', text: 'Explore, ask questions and grow with us.' },
  ],
  activities: [
    { name: 'Open-source workshops', text: 'Hands-on sessions on Git, GitHub and contributing to real projects.', format: 'Hands-on' },
    { name: 'Developer meetups', text: 'Informal gatherings to share work, ideas and experiences.', format: 'In person' },
    { name: 'Mentorship sessions', text: 'Guidance from experienced developers, one to one or in small groups.', format: 'Small groups' },
    { name: 'Collaborative projects', text: 'Build open-source software together around shared problems.', format: 'Team-based' },
    { name: 'Technical discussions', text: 'Conversations on tools, practices and emerging technologies.', format: 'Online & in person' },
    { name: 'Innovation challenges', text: 'Time-boxed challenges that turn ideas into working prototypes.', format: 'Team-based' },
  ],
  firstContribution: {
    title: 'First Contribution South Sudan',
    description:
      'A proposed beginner journey that takes you from no experience with open source to your first merged pull request, one practical step at a time.',
    steps: [
      { title: 'Learn Git and GitHub', text: 'Understand repositories, commits, branches and how GitHub supports collaboration.', example: 'git init · git add · git commit' },
      { title: 'Understand open-source licences', text: 'Learn what licences such as MIT, Apache-2.0 and GPL allow, and why they matter.', example: 'LICENSE' },
      { title: 'Find beginner-friendly issues', text: 'Search for labels like "good first issue" and choose a task that fits your skills.', example: 'is:issue is:open label:"good first issue"' },
      { title: 'Make a contribution', text: 'Fork the project, create a branch, make a focused change and run the tests.', example: 'git switch -c fix-typo' },
      { title: 'Submit a pull request', text: 'Push your branch and describe your change clearly in a pull request.', example: 'git push origin fix-typo' },
      { title: 'Collaborate with maintainers', text: 'Respond to feedback, improve your work and learn from the review.', example: 'Review requested → Approved → Merged' },
    ],
  },
  /**
   * Established community channels only. Add an entry once a channel exists:
   * { name: 'GitHub', description: 'Projects and discussions', href: 'https://…' }
   */
  channels: [],
  membership: {
    interests: [
      'Software development',
      'Web development',
      'Mobile development',
      'Data science',
      'Design (UI/UX)',
      'Technical writing',
      'Testing and quality assurance',
      'DevOps and infrastructure',
      'Community and events',
      'Other',
    ],
    experienceLevels: [
      'Beginner: just getting started',
      'Intermediate: built a few projects',
      'Advanced: professional experience',
      'Not technical: supporting the community',
    ],
  },
}
