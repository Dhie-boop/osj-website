import { useRef, useState } from 'react'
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

/**
 * Interactive First Contribution South Sudan journey. It follows the WAI-ARIA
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
          eyebrow="First Contribution South Sudan"
          title="Your First Open Source Contribution Starts Here"
          description="Step through the journey of a first contribution. Each stage shows what you will see and do on a typical open-source project."
        />
      </Reveal>

      <div className="mt-12">
        <div
          role="tablist"
          aria-label="Contribution stages"
          aria-orientation="horizontal"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {contributionStages.map((item, index) => {
            const selected = index === activeIndex
            const complete = index < activeIndex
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
                className={cx(
                  'relative overflow-hidden rounded-xl border px-4 pt-3 pb-4 text-left transition-colors duration-200',
                  selected ? 'border-navy bg-navy text-offwhite' : 'border-grey bg-offwhite text-navy hover:border-navy-300',
                )}
              >
                <span className={cx('block text-xs font-semibold', selected ? 'text-navy-300 dark:text-navy-100' : 'text-muted')}>
                  Stage {index + 1}
                  {complete && <span> · done</span>}
                </span>
                <span className="mt-1 block font-semibold">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cx(
                    'absolute inset-x-0 bottom-0 h-1 transition-colors',
                    selected ? 'bg-navy-300' : complete ? 'bg-navy' : 'bg-transparent',
                  )}
                />
              </button>
            )
          })}
        </div>

        <div
          id={`journey-panel-${stage.id}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${stage.id}`}
          tabIndex={0}
          className="mt-6 grid gap-8 rounded-[var(--radius-card)] border border-grey bg-offwhite p-5 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12"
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
                <Button size="sm" to="/community#first-contribution">
                  Start the full journey →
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
