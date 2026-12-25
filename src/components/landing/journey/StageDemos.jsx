/**
 * Simulated GitHub-style screens for each stage of the contribution journey.
 * The repository, issues and people are illustrative examples. They are not
 * real Open Source Juba activity.
 */
import { cx } from '../../../lib/format'

const REPO = 'example-org/community-handbook'

function Label({ children, strong }) {
  return (
    <span
      className={cx(
        'inline-flex rounded-full border px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap',
        strong ? 'border-navy bg-navy text-offwhite' : 'border-grey bg-grey-100 text-charcoal',
      )}
    >
      {children}
    </span>
  )
}

function Frame({ title, children }) {
  return (
    <div className="overflow-hidden rounded-xl border border-grey bg-white">
      <div className="flex items-center gap-2 border-b border-grey bg-offwhite px-4 py-2.5 font-mono text-xs text-muted">
        <span className="truncate">{REPO}</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-navy">{title}</span>
      </div>
      {children}
    </div>
  )
}

const ISSUES = [
  { number: 42, title: 'Fix broken link in installation guide', labels: ['good first issue', 'documentation'], selected: true },
  { number: 37, title: 'Add Arabic translation for welcome page', labels: ['good first issue', 'translation'] },
  { number: 31, title: 'Improve error message when config is missing', labels: ['enhancement'] },
]

export function FindIssueDemo() {
  return (
    <Frame title="Issues">
      <div className="border-b border-grey-100 px-4 py-3">
        <p className="truncate rounded-lg border border-grey bg-offwhite px-3 py-2 font-mono text-xs text-muted">
          is:issue is:open label:&quot;good first issue&quot;
        </p>
      </div>
      <ul>
        {ISSUES.map((issue) => (
          <li
            key={issue.number}
            className={cx(
              'flex flex-col gap-2 border-b border-grey-100 px-4 py-3.5 last:border-b-0',
              issue.selected && 'bg-navy-100/50',
            )}
          >
            <p className="text-sm font-semibold text-navy">
              {issue.title} <span className="font-normal text-muted">#{issue.number}</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {issue.labels.map((label) => (
                <Label key={label} strong={label === 'good first issue'}>
                  {label}
                </Label>
              ))}
            </div>
            {issue.selected && (
              <p className="rounded-lg border border-grey bg-white px-3 py-2 text-xs text-charcoal">
                <span className="font-semibold">you</span> commented: &ldquo;I&rsquo;d like to work on this one.&rdquo;
              </p>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

export function ChangeDemo() {
  return (
    <div className="space-y-3">
      <div className="surface-dark rounded-xl bg-charcoal px-4 py-3 font-mono text-xs leading-relaxed text-grey-100">
        <p className="[overflow-wrap:anywhere]">
          <span className="text-navy-300">$</span> git switch -c fix-installation-link
        </p>
        <p className="text-grey-500">Switched to a new branch &apos;fix-installation-link&apos;</p>
      </div>
      <Frame title="docs/installation.md">
        <div className="overflow-x-auto font-mono text-xs leading-6">
          <p className="min-w-max px-4 text-muted">@@ -12,3 +12,3 @@</p>
          <p className="min-w-max px-4 text-charcoal">&nbsp; ## Next steps</p>
          <p className="min-w-max bg-danger-soft px-4 text-danger-strong">
            <span aria-label="removed line">-</span> See the [setup guide](htps://example.org/setup).
          </p>
          <p className="min-w-max bg-navy-100 px-4 text-navy">
            <span aria-label="added line">+</span> See the [setup guide](https://example.org/setup).
          </p>
        </div>
      </Frame>
      <div className="surface-dark rounded-xl bg-charcoal px-4 py-3 font-mono text-xs leading-relaxed text-grey-100">
        <p className="[overflow-wrap:anywhere]">
          <span className="text-navy-300">$</span> git commit -am &quot;Fix broken link in installation guide&quot;
        </p>
        <p className="text-grey-500">[fix-installation-link 7b3e2a1] 1 file changed, 1 insertion(+), 1 deletion(-)</p>
      </div>
    </div>
  )
}

export function PullRequestDemo() {
  return (
    <Frame title="Pull request">
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Label strong>Open</Label>
          <p className="text-sm font-semibold text-navy">Fix broken link in installation guide</p>
        </div>
        <p className="font-mono text-xs [overflow-wrap:anywhere] text-muted">
          main <span aria-label="receives changes from">←</span> fix-installation-link
        </p>
        <div className="rounded-lg border border-grey p-3 text-sm leading-relaxed">
          <p className="font-semibold text-navy">Description</p>
          <p className="mt-1 text-charcoal">
            Corrects the protocol in the setup guide link, which was returning an error. Fixes #42.
          </p>
        </div>
        <ul className="divide-y divide-grey-100 rounded-lg border border-grey text-sm">
          {['Tests', 'Lint', 'Docs build'].map((check) => (
            <li key={check} className="flex items-center justify-between gap-3 px-3 py-2">
              <span>{check}</span>
              <span className="font-mono text-xs font-semibold text-navy">✓ passed</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

const CONVERSATION = [
  { author: 'maintainer', text: 'Thank you! Could you also check the same link in the README?' },
  { author: 'you', text: 'Good catch. Fixed in the latest commit.' },
  { author: 'maintainer', text: 'Looks great. Approving and merging.', approved: true },
]

export function CollaborateDemo() {
  return (
    <Frame title="Conversation">
      <ol className="space-y-3 p-4">
        {CONVERSATION.map((comment, index) => (
          <li
            key={index}
            className={cx('rounded-lg border px-3 py-2.5 text-sm', comment.author === 'you' ? 'ml-6 border-navy-300 bg-navy-100/50' : 'mr-6 border-grey')}
          >
            <p className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-navy">
              {comment.author}
              {comment.approved && <Label>approved</Label>}
            </p>
            <p className="mt-1 text-charcoal">{comment.text}</p>
          </li>
        ))}
        <li className="surface-dark rounded-lg bg-navy px-3 py-2.5 text-center font-mono text-xs font-semibold text-offwhite">
          Merged fix-installation-link into main
        </li>
      </ol>
    </Frame>
  )
}

