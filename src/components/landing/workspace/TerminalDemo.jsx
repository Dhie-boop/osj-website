import { useEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2 } from 'lucide-react'
import { cx } from '../../../lib/format'

const TONE_CLASSES = {
  default: 'text-grey-100',
  muted: 'text-grey-500',
  success: 'text-[#a9c4ee]',
  error: 'text-[#e3b5bd]',
}

const QUICK_COMMANDS = ['python src/community.py', 'node src/welcome.js', 'pytest', 'git status', 'help']

/**
 * Presentational terminal. It renders the history and passes typed commands
 * up. The parent interprets them and never executes anything.
 */
export default function TerminalDemo({ prompt, history, onCommand, expanded, onToggleExpanded }) {
  const [input, setInput] = useState('')
  const [recallIndex, setRecallIndex] = useState(null)
  const logRef = useRef(null)
  const inputRef = useRef(null)

  const pastCommands = history.filter((entry) => entry.command).map((entry) => entry.command)

  // Keep the newest output in view inside the terminal only, without scrolling the page.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [history, expanded])

  const submit = (event) => {
    event.preventDefault()
    onCommand(input)
    setInput('')
    setRecallIndex(null)
  }

  const recall = (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    if (pastCommands.length === 0) return
    event.preventDefault()
    const last = pastCommands.length - 1
    let next
    if (event.key === 'ArrowUp') next = recallIndex === null ? last : Math.max(0, recallIndex - 1)
    else next = recallIndex === null || recallIndex >= last ? null : recallIndex + 1
    setRecallIndex(next)
    setInput(next === null ? '' : pastCommands[next])
  }

  return (
    <section aria-label="Simulated terminal" className="border-t border-white/10 bg-charcoal-900">
      <div className="flex items-center justify-between gap-3 border-b border-white/5 px-3 py-1.5">
        <p className="font-mono text-[0.7rem] font-semibold tracking-[0.14em] text-grey-500 uppercase">Terminal</p>
        <button
          type="button"
          onClick={onToggleExpanded}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse terminal' : 'Expand terminal'}
          className="inline-flex size-8 items-center justify-center rounded-md text-grey hover:bg-white/5 hover:text-white"
        >
          {expanded ? <Minimize2 aria-hidden="true" size={14} /> : <Maximize2 aria-hidden="true" size={14} />}
        </button>
      </div>

      {/* Clicking the log focuses the prompt, as a real terminal would. */}
      <div
        ref={logRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className={cx(
          'overflow-y-auto px-4 py-3 font-mono text-[0.78rem] leading-relaxed transition-[height] duration-300',
          expanded ? 'h-80' : 'h-40',
        )}
      >
        <div role="log" aria-live="polite" aria-label="Terminal output">
        {history.map((entry) => (
          <div key={entry.id} className="mb-1.5">
            {entry.command !== undefined && (
              <p className="break-words whitespace-pre-wrap text-grey-100">
                <span className="text-navy-300 select-none">{prompt} </span>
                {entry.command}
              </p>
            )}
            {entry.lines.map((item, index) => (
              <p
                key={index}
                className={cx('min-h-[1.3em] whitespace-pre-wrap [overflow-wrap:anywhere]', TONE_CLASSES[item.tone ?? 'default'])}
              >
                {item.text}
              </p>
            ))}
          </div>
        ))}
        </div>

        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 text-navy-300 select-none">
            {prompt}
            <span className="sr-only"> Type a command, for example help</span>
          </label>
          <input
            ref={inputRef}
            id="terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={recall}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-base text-white caret-white outline-none placeholder:text-grey-500/80 focus-visible:outline-none sm:text-[0.78rem]"
            placeholder="type help"
          />
        </form>
      </div>

      <div className="flex gap-1.5 overflow-x-auto border-t border-white/5 px-3 py-2" role="group" aria-label="Suggested commands">
        {QUICK_COMMANDS.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => onCommand(command)}
            className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.7rem] whitespace-nowrap text-grey transition-colors hover:border-white/30 hover:text-white"
          >
            {command}
          </button>
        ))}
      </div>
    </section>
  )
}
