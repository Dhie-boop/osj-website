/** Renders structured article blocks. Text is escaped by React and HTML is never injected. */
export default function ArticleBody({ blocks }) {
  return (
    <div className="space-y-6 text-lg leading-[1.8] text-charcoal">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={index} className="pt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                {block.text}
              </h2>
            )
          case 'list':
            return (
              <ul key={index} className="list-disc space-y-2 pl-6 marker:text-navy-300">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )
          case 'code':
            return (
              <pre
                key={index}
                className="surface-dark overflow-x-auto rounded-xl bg-charcoal px-5 py-4 font-mono text-sm leading-relaxed text-grey-100"
              >
                <code>{block.code}</code>
              </pre>
            )
          case 'quote':
            return (
              <blockquote key={index} className="border-l-4 border-navy pl-5 text-2xl leading-relaxed font-light text-navy italic">
                {block.text}
              </blockquote>
            )
          default:
            return <p key={index}>{block.text}</p>
        }
      })}
    </div>
  )
}
