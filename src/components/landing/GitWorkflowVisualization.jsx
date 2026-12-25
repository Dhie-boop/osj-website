import { communityWorkflow } from '../../content/landing'

/** The open-source contribution workflow drawn as a vertical pipeline. */
export default function GitWorkflowVisualization() {
  return (
    <figure className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-grey-100 px-5 py-3">
        <span className="font-mono text-xs font-semibold text-navy">contribution-workflow</span>
        <span className="text-xs text-muted">{communityWorkflow.length} steps</span>
      </div>
      <ol className="px-5 py-6 sm:px-7">
        {communityWorkflow.map((item, index) => {
          const last = index === communityWorkflow.length - 1
          return (
            <li key={item.step} className="relative flex gap-4 pb-6 last:pb-0">
              {!last && <span aria-hidden="true" className="absolute top-8 bottom-1 left-[0.9rem] w-px bg-grey" />}
              <span
                className={`relative z-10 flex size-[1.85rem] shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  last ? 'border-navy bg-navy text-offwhite' : 'border-grey bg-offwhite text-navy'
                }`}
              >
                {index + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="font-semibold text-navy">{item.step}</p>
                <p className="mt-1 truncate font-mono text-xs text-muted">{item.command}</p>
              </div>
            </li>
          )
        })}
      </ol>
      <figcaption className="sr-only">
        The contribution workflow: {communityWorkflow.map((item) => item.step).join(', then ')}.
      </figcaption>
    </figure>
  )
}
