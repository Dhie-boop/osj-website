/**
 * The four organisational programmes. All of them are proposed: none has
 * launched yet. Change `status` to 'active' only when a programme is running.
 */
export const programmes = [
  {
    id: 'open-source-academy',
    index: '01',
    name: 'Open Source Academy',
    status: 'proposed',
    summary:
      'Structured learning paths in Git, GitHub, programming fundamentals and open-source collaboration, so beginners can contribute with confidence.',
    details: [
      'Practical workshops in version control, code review and project workflows.',
      'Guided learning paths from first commit to regular contributor.',
      'Mentorship from experienced developers and maintainers.',
    ],
  },
  {
    id: 'developer-connect',
    index: '02',
    name: 'Developer Connect',
    status: 'proposed',
    summary:
      'Meetups, technical discussions and peer networks that connect South Sudanese developers with each other and with the global open-source community.',
    details: [
      'Regular developer meetups and technical talks.',
      'Peer learning groups organised around shared interests.',
      'Introductions to international open-source communities and maintainers.',
    ],
  },
  {
    id: 'innovation-challenge',
    index: '03',
    name: 'Open Source Juba Innovation Challenge',
    status: 'proposed',
    summary:
      'Collaborative challenges where teams design and build open-source solutions to real problems faced by communities in South Sudan.',
    details: [
      'Problem statements shaped with local communities and organisations.',
      'Team-based building with mentorship throughout.',
      'Solutions released under open-source licences so others can build on them.',
    ],
  },
  {
    id: 'open-source-for-south-sudan',
    index: '04',
    name: 'Open Source for South Sudan',
    status: 'proposed',
    summary:
      'Advocacy and practical support for the adoption of open-source software across education, civil society, public services and local businesses.',
    details: [
      'Awareness of open-source tools that reduce cost and dependency.',
      'Support for organisations adopting and maintaining open-source software.',
      'Documentation and localisation efforts that make tools more accessible.',
    ],
  },
]
