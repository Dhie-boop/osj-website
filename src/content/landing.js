/**
 * Content for the landing page's interactive demonstrations and sections.
 * The developer workspace is an example repository. It teaches open-source
 * workflows and does not stand for a real Open Source Juba project.
 */

export const heroContent = {
  eyebrow: 'Open Source Community · South Sudan',
  title: 'Building Together.',
  titleEmphasis: 'Contributing Globally.',
  description:
    'Open Source Juba is a community-driven initiative empowering developers, students and young innovators in South Sudan to learn, collaborate and contribute to open-source software projects around the world.',
}

/** Example repository shown in the developer workspace. */
export const workspace = {
  repository: 'open-source-juba',
  branch: 'first-contribution',
  defaultFile: 'src/community.py',
  commits: [
    { hash: '3e8b1f2', message: 'Add tests for community script' },
    { hash: '9c41d07', message: 'Add community script' },
    { hash: '5a2f6e9', message: 'Add contributing guide' },
    { hash: '1d7c3b4', message: 'Initial commit' },
  ],
  testOutput: [
    { text: '======== test session starts ========', tone: 'muted' },
    { text: 'collected 1 item' },
    { text: '' },
    { text: 'tests/test_community.py .      [100%]' },
    { text: '' },
    { text: '======== 1 passed in 0.02s ========', tone: 'success' },
  ],
  files: [
    {
      path: 'README.md',
      language: 'markdown',
      command: 'cat README.md',
      content: `# open-source-juba

An example repository that shows how
open-source collaboration works.

## Getting started

    git clone https://github.com/<you>/open-source-juba.git
    cd open-source-juba
    python src/community.py

## Contributing

Read CONTRIBUTING.md before opening a pull request.`,
    },
    {
      path: 'CONTRIBUTING.md',
      language: 'markdown',
      command: 'cat CONTRIBUTING.md',
      content: `# Contributing

1. Find an issue labelled \`good first issue\`.
2. Fork the repository and create a branch.
3. Make your change and run the tests.
4. Open a pull request explaining your change.

Be kind, ask questions and review generously.`,
    },
    {
      path: 'src/community.py',
      language: 'python',
      command: 'python src/community.py',
      output: ['Open Source Juba: learn', 'Open Source Juba: collaborate', 'Open Source Juba: contribute'],
      content: `def build_community():
    skills = ["learn", "collaborate", "contribute"]

    for skill in skills:
        print(f"Open Source Juba: {skill}")

build_community()`,
    },
    {
      path: 'src/welcome.js',
      language: 'javascript',
      command: 'node src/welcome.js',
      output: ['Welcome, new contributor!', '1. find an issue', '2. make a change', '3. open a pull request'],
      gitStatus: 'untracked',
      content: `const steps = ["find an issue", "make a change", "open a pull request"];

function welcome(name) {
  console.log(\`Welcome, \${name}!\`);

  steps.forEach((step, index) => {
    console.log(\`\${index + 1}. \${step}\`);
  });
}

welcome("new contributor");`,
    },
    {
      path: 'tests/test_community.py',
      language: 'python',
      command: 'pytest',
      content: `from src.community import build_community


def test_build_community(capsys):
    build_community()
    output = capsys.readouterr().out

    assert "Open Source Juba: contribute" in output`,
    },
    {
      path: 'LICENSE',
      language: 'plaintext',
      command: 'cat LICENSE',
      content: `This example repository exists to demonstrate
open-source workflows.

Real open-source projects publish a licence that
says how others may use, change and share the code.
Common choices include MIT, Apache-2.0 and GPL-3.0.`,
    },
  ],
}

export const communityWorkflow = [
  { step: 'Find an issue', command: 'label: good first issue' },
  { step: 'Fork a repository', command: 'gh repo fork' },
  { step: 'Make changes', command: 'git commit -m "Fix typo"' },
  { step: 'Submit a pull request', command: 'gh pr create' },
  { step: 'Collaborate globally', command: 'review → merge' },
]

/** Stages of the interactive First Contribution South Sudan journey. */
export const contributionStages = [
  {
    id: 'find',
    label: 'Find an issue',
    title: 'Start with a beginner-friendly issue',
    description:
      'Maintainers label approachable tasks such as "good first issue" or "documentation". Pick one, read the discussion and leave a comment so others know you are working on it.',
    learn: ['Reading issue trackers', 'Understanding labels', 'Asking good questions'],
  },
  {
    id: 'change',
    label: 'Make a change',
    title: 'Fork, branch and make your change',
    description:
      'Fork the repository, create a branch for your work and make a focused change. Run the tests locally before you commit, and keep each commit message clear and specific.',
    learn: ['Forking and branching', 'Writing commits', 'Running tests locally'],
  },
  {
    id: 'pull-request',
    label: 'Submit a pull request',
    title: 'Open a pull request',
    description:
      'Push your branch and open a pull request that explains what you changed and why. Link the issue it resolves, then wait for the automated checks to run.',
    learn: ['Describing changes', 'Linking issues', 'Reading CI results'],
  },
  {
    id: 'collaborate',
    label: 'Collaborate and learn',
    title: 'Respond to review and learn from it',
    description:
      'Maintainers may ask questions or request changes. Reply thoughtfully, push follow-up commits and celebrate when your contribution is merged. Then pick your next issue.',
    learn: ['Receiving feedback', 'Iterating on code', 'Becoming a regular contributor'],
  },
]

export const technologies = [
  { name: 'Git', role: 'Version control', description: 'Track changes and collaborate on the same codebase safely.' },
  { name: 'GitHub', role: 'Collaboration', description: 'Host repositories, discuss issues and review pull requests.' },
  { name: 'Python', role: 'Language', description: 'Readable and versatile. Used for scripting, data and the web.' },
  { name: 'JavaScript', role: 'Language', description: 'Runs the interactive web, in the browser and on servers.' },
  { name: 'Linux', role: 'Operating system', description: 'The open-source foundation behind most servers and tools.' },
  { name: 'PostgreSQL', role: 'Database', description: 'A dependable open-source relational database.' },
  { name: 'React', role: 'Interface library', description: 'Build user interfaces from reusable components.' },
  { name: 'Django', role: 'Web framework', description: 'A Python framework for building secure web applications.' },
]

/**
 * Commit history for the branch visualisation. `lane` 0 is main and lane 1 is
 * the feature branch. `parents` drive the connecting lines.
 */
export const gitHistory = [
  { id: 'a1f3c09', lane: 0, parents: [], message: 'Initial commit', explanation: 'The project begins on the main branch, the shared and stable line of history.' },
  { id: 'b72e4d1', lane: 0, parents: ['a1f3c09'], message: 'Add contributing guide', explanation: 'Maintainers document how others can take part. Clear guidelines invite new contributors.' },
  { id: 'c9d0a55', lane: 1, parents: ['b72e4d1'], message: 'Add welcome script', explanation: 'A contributor creates the first-contribution branch, so their work stays separate from main.' },
  { id: 'd4b8e26', lane: 0, parents: ['b72e4d1'], message: 'Update README', explanation: 'Meanwhile, someone else improves main. Branches let both pieces of work happen at once.' },
  { id: 'e15f7b3', lane: 1, parents: ['c9d0a55'], message: 'Add tests for welcome script', explanation: 'The contributor adds tests, so reviewers can trust that the change works.' },
  { id: 'f6a2c81', lane: 0, parents: ['d4b8e26', 'e15f7b3'], message: 'Merge pull request: first-contribution', explanation: 'After review, the pull request is merged and the contribution becomes part of main.' },
]

/** Areas of interest. None of these is a completed or active project. */
export const focusAreas = [
  { name: 'Education', prompt: 'Open learning resources and tools that work in low-connectivity classrooms.' },
  { name: 'Agriculture', prompt: 'Information tools that help farmers with weather, markets and crop planning.' },
  { name: 'Healthcare', prompt: 'Lightweight systems for health information, records and community outreach.' },
  { name: 'Financial inclusion', prompt: 'Accessible tools that support savings groups, small businesses and digital payments.' },
  { name: 'Transportation and logistics', prompt: 'Mapping, routing and coordination tools for moving people and goods.' },
  { name: 'Environment', prompt: 'Data and monitoring tools for climate, water and natural resources.' },
  { name: 'Civic technology', prompt: 'Open tools that improve access to public information and services.' },
]

export const participationRoles = [
  { role: 'Developers', contribution: 'Write code, fix bugs and build features across open-source projects.' },
  { role: 'University students', contribution: 'Turn classroom knowledge into real-world experience and a public portfolio.' },
  { role: 'Designers', contribution: 'Shape usable, accessible interfaces and clear visual communication.' },
  { role: 'Technical writers', contribution: 'Explain complex ideas clearly through guides, tutorials and articles.' },
  { role: 'Testers', contribution: 'Find issues early, write test cases and improve software quality.' },
  { role: 'Documentation contributors', contribution: 'Improve READMEs, translate content and help newcomers get started.' },
  { role: 'Project maintainers', contribution: 'Guide projects, review contributions and mentor new contributors.' },
  { role: 'Technology enthusiasts', contribution: 'Join discussions, share ideas and help grow the community.' },
]
