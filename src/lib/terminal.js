/**
 * Simulated terminal for the landing-page workspace.
 *
 * It never evaluates input. Each command is matched against a fixed set of
 * known commands, and its output comes from the static workspace content.
 * Everything else returns a "not available in this demo" message.
 */

const line = (text, tone = 'default') => ({ text, tone })

export const AVAILABLE_COMMANDS = [
  ['python src/community.py', 'Run the Python example'],
  ['node src/welcome.js', 'Run the JavaScript example'],
  ['pytest', 'Run the test suite'],
  ['git status', 'Show the working tree status'],
  ['git log', 'Show recent commits'],
  ['git branch', 'List branches'],
  ['ls [folder]', 'List files'],
  ['cat <file>', 'Print a file'],
  ['echo <text>', 'Print text'],
  ['clear', 'Clear the terminal'],
]

function findFile(workspace, path) {
  const normalised = path.replace(/^\.\//, '')
  return workspace.files.find((file) => file.path === normalised)
}

function listDirectory(workspace, directory = '') {
  const prefix = directory.replace(/^\.\/?/, '').replace(/\/$/, '')
  const entries = new Set()

  for (const file of workspace.files) {
    if (prefix && !file.path.startsWith(`${prefix}/`)) continue
    const rest = prefix ? file.path.slice(prefix.length + 1) : file.path
    const [head, ...tail] = rest.split('/')
    entries.add(tail.length ? `${head}/` : head)
  }

  if (entries.size === 0) {
    return [line(`ls: cannot access '${directory}': No such file or directory`, 'error')]
  }
  return [line([...entries].sort().join('  '))]
}

function runProgram(workspace, interpreter, path, extension) {
  if (!path) {
    return [line(`usage: ${interpreter} <file${extension}>`, 'error')]
  }
  const file = findFile(workspace, path)
  if (!file) {
    return [line(`${interpreter}: can't open file '${path}': No such file or directory`, 'error')]
  }
  if (!file.path.endsWith(extension)) {
    return [line(`${interpreter}: '${path}' is not a ${extension} file`, 'error')]
  }
  if (!file.output) {
    return [line(`Nothing to run in ${file.path}. Try "pytest" to run the tests.`, 'muted')]
  }
  return file.output.map((text) => line(text))
}

function gitCommand(workspace, args) {
  const [subcommand] = args
  const untracked = workspace.files.filter((file) => file.gitStatus === 'untracked')

  switch (subcommand) {
    case 'status':
      return [
        line(`On branch ${workspace.branch}`),
        ...(untracked.length
          ? [
              line('Untracked files:'),
              line('  (use "git add <file>..." to include in what will be committed)', 'muted'),
              ...untracked.map((file) => line(`        ${file.path}`, 'error')),
            ]
          : [line('nothing to commit, working tree clean')]),
      ]
    case 'log':
      return workspace.commits.map((commit, index) =>
        line(`${commit.hash} ${index === 0 ? `(HEAD -> ${workspace.branch}) ` : ''}${commit.message}`),
      )
    case 'branch':
      return [line(`* ${workspace.branch}`, 'success'), line('  main')]
    case undefined:
      return [line('usage: git <status | log | branch>', 'muted')]
    default:
      return [line(`git ${subcommand} is not available in this demo. Try: git status, git log, git branch`, 'muted')]
  }
}

/**
 * Interprets one command line.
 * @returns {{ lines: Array<{text: string, tone: string}>, clear?: boolean }}
 */
export function runCommand(input, workspace) {
  const trimmed = input.trim()
  if (!trimmed) return { lines: [] }

  const [command, ...args] = trimmed.split(/\s+/)

  switch (command) {
    case 'help':
      return {
        lines: [
          line('Commands available in this demo:', 'muted'),
          ...AVAILABLE_COMMANDS.map(([name, description]) => line(`  ${name.padEnd(26)}${description}`)),
        ],
      }
    case 'clear':
      return { lines: [], clear: true }
    case 'pwd':
      return { lines: [line(`~/${workspace.repository}`)] }
    case 'ls':
      return { lines: listDirectory(workspace, args[0]) }
    case 'cat': {
      if (!args[0]) return { lines: [line('usage: cat <file>', 'error')] }
      const file = findFile(workspace, args[0])
      if (!file) return { lines: [line(`cat: ${args[0]}: No such file or directory`, 'error')] }
      return { lines: file.content.split('\n').map((text) => line(text)) }
    }
    case 'echo':
      return { lines: [line(args.join(' '))] }
    case 'python':
    case 'python3':
      if (args[0] === '-m' && args[1] === 'pytest') return { lines: workspace.testOutput }
      return { lines: runProgram(workspace, command, args[0], '.py') }
    case 'node':
      return { lines: runProgram(workspace, command, args[0], '.js') }
    case 'pytest':
      return { lines: workspace.testOutput }
    case 'git':
      return { lines: gitCommand(workspace, args) }
    default:
      return {
        lines: [line(`${command}: command not available in this demo. Type "help" to see what you can run.`, 'error')],
      }
  }
}
