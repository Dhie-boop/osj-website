import { useCallback, useRef, useState } from 'react'
import { GitBranch, Maximize2, Minus, Play, X } from 'lucide-react'
import { workspace } from '../../content/landing'
import { runCommand } from '../../lib/terminal'
import CodeView from './workspace/CodeView'
import FileExplorer, { FileTabs } from './workspace/FileExplorer'
import TerminalDemo from './workspace/TerminalDemo'

const LANGUAGE_LABELS = { python: 'Python', javascript: 'JavaScript', markdown: 'Markdown', plaintext: 'Plain text' }
const PROMPT = `${workspace.repository} $`

/** Decorative macOS-style window controls: close, minimise and maximise. */
const WINDOW_CONTROLS = [
  { name: 'close', Icon: X, colour: 'bg-[#ff5f57]' },
  { name: 'minimise', Icon: Minus, colour: 'bg-[#febc2e]' },
  { name: 'maximise', Icon: Maximize2, colour: 'bg-[#28c840]' },
]

const INITIAL_HISTORY = [
  {
    id: 0,
    lines: [
      { text: 'Simulated terminal: commands are not executed.', tone: 'muted' },
      { text: 'Press Run, choose a suggestion or type "help".', tone: 'muted' },
    ],
  },
]

/**
 * Interactive developer workspace: file explorer, code editor and simulated
 * terminal. The terminal only interprets a fixed set of commands (lib/terminal).
 */
export default function CodeEditorDemo() {
  const [activePath, setActivePath] = useState(workspace.defaultFile)
  const [history, setHistory] = useState(INITIAL_HISTORY)
  const [terminalExpanded, setTerminalExpanded] = useState(false)
  const nextId = useRef(1)

  const activeFile = workspace.files.find((file) => file.path === activePath)
  const untrackedCount = workspace.files.filter((file) => file.gitStatus === 'untracked').length

  const execute = useCallback((command) => {
    const result = runCommand(command, workspace)
    if (result.clear) {
      setHistory([])
      return
    }
    const entry = { id: nextId.current++, command: command.trim(), lines: result.lines }
    setHistory((previous) => [...previous, entry])
  }, [])

  return (
    <div
      className="surface-dark overflow-hidden rounded-2xl border border-charcoal-900 bg-charcoal text-grey shadow-[0_30px_60px_-30px_rgb(31_46_74/0.55)]"
      aria-label="Interactive developer workspace demonstration"
      role="region"
    >
      {/* Window bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-charcoal-800 px-4 py-2.5">
        <div className="flex shrink-0 gap-2" aria-hidden="true">
          {WINDOW_CONTROLS.map(({ name, Icon, colour }) => (
            <span key={name} className={`flex size-3.5 items-center justify-center rounded-full text-black/60 ${colour}`}>
              <Icon size={9} strokeWidth={3} />
            </span>
          ))}
        </div>
        <p className="min-w-0 flex-1 truncate text-center font-mono text-xs text-grey-500">
          {workspace.repository} / {activeFile.path}
        </p>
        <span className="w-14 shrink-0" aria-hidden="true" />
      </div>

      <FileTabs files={workspace.files} activePath={activePath} onSelect={setActivePath} />

      <div className="grid sm:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="hidden border-r border-white/10 bg-charcoal-800/60 sm:block">
          <FileExplorer
            repository={workspace.repository}
            files={workspace.files}
            activePath={activePath}
            onSelect={setActivePath}
          />
        </div>

        <div className="flex min-w-0 flex-col">
          {/* Editor toolbar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-1.5">
            <p className="truncate font-mono text-xs text-grey-100">
              <span className="sr-only">Open file: </span>
              {activeFile.path}
            </p>
            <button
              type="button"
              onClick={() => execute(activeFile.command)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-offwhite px-2.5 py-1 text-xs font-semibold text-navy transition-colors hover:bg-white"
            >
              <Play aria-hidden="true" size={12} className="fill-current" />
              Run <span className="sr-only">{activeFile.command} in the terminal</span>
            </button>
          </div>

          <div className="h-64 sm:h-72">
            <CodeView file={activeFile} />
          </div>
        </div>
      </div>

      <TerminalDemo
        prompt={PROMPT}
        history={history}
        onCommand={execute}
        expanded={terminalExpanded}
        onToggleExpanded={() => setTerminalExpanded((value) => !value)}
      />

      {/* Status bar with git activity */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 bg-navy px-3 py-1.5 font-mono text-[0.7rem] text-navy-100">
        <span className="inline-flex items-center gap-1.5">
          <GitBranch aria-hidden="true" size={12} />
          <span className="sr-only">Current branch:</span>
          {workspace.branch}
        </span>
        <span>
          {untrackedCount} untracked {untrackedCount === 1 ? 'file' : 'files'}
        </span>
        <span className="ml-auto">{LANGUAGE_LABELS[activeFile.language]}</span>
      </div>
    </div>
  )
}
