import { useRef, useState } from 'react'
import { Check, CircleDot, GitBranch, GitPullRequest, MessagesSquare } from 'lucide-react'
import { contributionStages } from '../../content/landing'
import { cx } from '../../lib/format'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { ChangeDemo, CollaborateDemo, FindIssueDemo, PullRequestDemo } from './journey/StageDemos'

const STAGE_DEMOS = {
  find: FindIssueDemo,
  change: ChangeDemo,
  'pull-request': PullRequestDemo,
  collaborate: CollaborateDemo,
}

const STAGE_ICONS = {
  find: CircleDot,
  change: GitBranch,
  'pull-request': GitPullRequest,
  collaborate: MessagesSquare,
}

/**
 * Interactive first contribution journey. It follows the WAI-ARIA
 * tabs pattern: arrow keys, Home and End move between stages.
 */
export default function ContributionJourney() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const stage = contributionStages[activeIndex]
  const Demo = STAGE_DEMOS[stage.id]
  const lastIndex = contributionStages.length - 1

  const select = (index, { focus = false } = {}) => {
    setActiveIndex(index)
    if (focus) tabRefs.current[index]?.focus()
  }

  const onTabKeyDown = (event) => {
    const keys = {
      ArrowRight: (activeIndex + 1) % contributionStages.length,
      ArrowDown: (activeIndex + 1) % contributionStages.length,
      ArrowLeft: (activeIndex - 1 + contributionStages.length) % contributionStages.length,
      ArrowUp: (activeIndex - 1 + contributionStages.length) % contributionStages.length,
      Home: 0,
      End: lastIndex,
    }
    if (event.key in keys) {
      event.preventDefault()
      select(keys[event.key], { focus: true })
    }
  }

  return (
    <Section id="first-contribution" labelledBy="journey-title" tone="white">
      <Reveal>
        <SectionHeading
          id="journey-title"
          title="Your First Open Source Contribution Starts Here"
          description="Step through the journey of a first contribution. Each stage shows what you will see and do on a typical open-source project."
        />
      </Reveal>

      <div className="mt-12 rounded-[var(--radius-card)] border border-grey bg-offwhite">
        <div
          role="tablist"
          aria-label="Contribution stages"
          aria-orientation="horizontal"
          className="grid grid-cols-[1fr_1fr_1fr_auto] border-b border-grey px-5 py-5 sm:grid-cols-4 sm:px-8 sm:py-7"
        >
          {contributionStages.map((item, index) => {
            const selected = index === activeIndex
            const complete = index < activeIndex
            const Icon = complete ? Check : STAGE_ICONS[item.id]
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                id={`journey-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`journey-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={onTabKeyDown}
                className="group relative flex flex-col items-start justify-start rounded-lg text-left"
              >
                {index < lastIndex && (
                  <span aria-hidden="true" className="absolute top-[1.3125rem] right-3 left-14 h-0.5 overflow-hidden rounded-full bg-grey">
                    <span
                      className={cx(
                        'block h-full origin-left bg-navy transition-transform duration-500 motion-reduce:transition-none',
                        complete ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={cx(
                    'flex size-11 items-center justify-center rounded-full border transition-colors duration-300',
                    selected || complete
                      ? 'border-navy bg-navy text-offwhite dark:text-white'
                      : 'border-grey bg-white text-muted group-hover:border-navy-300 group-hover:text-navy',
                    selected && 'ring-4 ring-navy-300/30',
                  )}
                >
                  <Icon size={19} strokeWidth={complete ? 2.5 : 2} />
                </span>
                {/* On phones only the icons show: the panel below names the stage. */}
                <span className="max-sm:sr-only sm:mt-4 sm:block sm:pr-4">
                  <span className="block text-xs text-muted">
                    Stage {index + 1}
                    {complete && <span className="sr-only">, completed</span>}
                  </span>
                  <span
                    className={cx(
                      'mt-1 block leading-snug transition-colors',
                      selected ? 'font-bold text-navy' : 'text-muted group-hover:text-navy',
                    )}
                  >
                    {item.label}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div
          id={`journey-panel-${stage.id}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${stage.id}`}
          tabIndex={0}
          className="grid gap-8 rounded-b-[var(--radius-card)] p-5 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12"
        >
          <div className="flex flex-col">
            <p className="text-xs font-semibold text-muted">
              Stage {activeIndex + 1} of {contributionStages.length}
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">{stage.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{stage.description}</p>
            <p className="mt-7 text-sm font-semibold text-navy">You will learn</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stage.learn.map((skill) => (
                <li key={skill} className="rounded-full border border-grey bg-white px-3 py-1 text-sm">
                  {skill}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => select(activeIndex - 1)}
                disabled={activeIndex === 0}
              >
                ← Previous stage
              </Button>
              {activeIndex < lastIndex ? (
                <Button size="sm" onClick={() => select(activeIndex + 1)}>
                  Next stage →
                </Button>
              ) : (
                <Button size="sm" to="/community#join">
                  Join the Community
                </Button>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
              Simulated interface · example repository
            </p>
            <Demo />
          </div>
        </div>
      </div>
    </Section>
  )
}
