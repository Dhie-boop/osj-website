import { useState } from 'react'
import { gitHistory } from '../../content/landing'
import { cx } from '../../lib/format'

const ROW_HEIGHT = 56
const LANE_GAP = 30
const LANE_OFFSET = 22
const BRANCHES = ['main', 'first-contribution']
const LANE_COLOURS = ['var(--ink)', 'var(--color-navy-300)']

// Newest first, like `git log --graph`.
const commits = [...gitHistory].reverse()
const rowOf = new Map(commits.map((commit, index) => [commit.id, index]))
const laneX = (lane) => LANE_OFFSET + lane * LANE_GAP
const rowY = (row) => row * ROW_HEIGHT + ROW_HEIGHT / 2

/** Builds an SVG path from a commit to one of its parents. */
function edgePath(child, parent) {
  const x1 = laneX(child.lane)
  const y1 = rowY(rowOf.get(child.id))
  const x2 = laneX(parent.lane)
  const y2 = rowY(rowOf.get(parent.id))
  if (x1 === x2) return `M ${x1} ${y1} L ${x2} ${y2}`

  const bend = ROW_HEIGHT / 2
  // A merge curves next to the child. A new branch curves next to its parent.
  if (child.lane < parent.lane) {
    return `M ${x1} ${y1} C ${x1} ${y1 + bend}, ${x2} ${y1 + bend}, ${x2} ${y1 + ROW_HEIGHT} L ${x2} ${y2}`
  }
  return `M ${x1} ${y1} L ${x1} ${y2 - ROW_HEIGHT} C ${x1} ${y2 - bend}, ${x2} ${y2 - bend}, ${x2} ${y2}`
}

/** Interactive branch and commit graph. Select a commit to see what happened. */
export default function GitBranchVisualization() {
  const [selectedId, setSelectedId] = useState(commits[0].id)
  const selected = commits.find((commit) => commit.id === selectedId)
  const byId = new Map(commits.map((commit) => [commit.id, commit]))
  const graphWidth = LANE_OFFSET * 2 + LANE_GAP * (BRANCHES.length - 1)

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="min-w-0 border-b border-grey-100 p-4 sm:p-6 lg:border-r lg:border-b-0">
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          {BRANCHES.map((branch, lane) => (
            <span key={branch} className="inline-flex items-center gap-2 text-charcoal">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: LANE_COLOURS[lane] }} />
              {branch}
            </span>
          ))}
        </div>

        <div className="relative">
          <svg
            aria-hidden="true"
            width={graphWidth}
            height={commits.length * ROW_HEIGHT}
            className="absolute top-0 left-0"
          >
            {commits.flatMap((commit) =>
              commit.parents.map((parentId) => {
                const parent = byId.get(parentId)
                const colourLane = Math.max(commit.lane, parent.lane)
                return (
                  <path
                    key={`${commit.id}-${parentId}`}
                    d={edgePath(commit, parent)}
                    fill="none"
                    stroke={LANE_COLOURS[colourLane]}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )
              }),
            )}
            {commits.map((commit, row) => {
              const active = commit.id === selectedId
              return (
                <circle
                  key={commit.id}
                  cx={laneX(commit.lane)}
                  cy={rowY(row)}
                  r={active ? 8 : 6}
                  fill={active ? LANE_COLOURS[commit.lane] : 'var(--surface)'}
                  stroke={LANE_COLOURS[commit.lane]}
                  strokeWidth="2.5"
                />
              )
            })}
          </svg>

          <ol aria-label="Commit history, newest first" style={{ paddingLeft: graphWidth + 6 }}>
            {commits.map((commit) => {
              const active = commit.id === selectedId
              return (
                <li key={commit.id} style={{ height: ROW_HEIGHT }} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedId(commit.id)}
                    aria-pressed={active}
                    className={cx(
                      'flex w-full min-w-0 items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors',
                      active ? 'bg-navy-100' : 'hover:bg-grey-100',
                    )}
                  >
                    <span className="shrink-0 font-mono text-xs text-muted">{commit.id}</span>
                    <span className={cx('truncate text-sm', active ? 'font-semibold text-navy' : 'text-charcoal')}>
                      {commit.message}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <div className="flex flex-col bg-offwhite p-6 sm:p-8" aria-live="polite">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Selected commit</p>
        <p className="mt-4 font-mono text-sm text-navy">
          commit {selected.id}
          <span className="ml-2 rounded-full border border-grey bg-white px-2 py-0.5 text-xs">{BRANCHES[selected.lane]}</span>
        </p>
        <h3 className="mt-3 text-xl font-bold tracking-tight">{selected.message}</h3>
        <p className="mt-3 leading-relaxed text-muted">{selected.explanation}</p>
        <p className="mt-auto pt-6 font-mono text-xs text-muted">
          {selected.parents.length === 0
            ? 'No parent: the first commit'
            : `${selected.parents.length === 2 ? 'Parents' : 'Parent'}: ${selected.parents.join(', ')}`}
        </p>
      </div>
    </div>
  )
}
