import { useMemo } from 'react'
import { highlight } from '../../../lib/highlight'

/**
 * Syntax colours. These are tints of the brand palette on the charcoal
 * editor surface, so the code reads well without adding new hues.
 */
const TOKEN_CLASSES = {
  keyword: 'text-[#8fb0e6] font-semibold',
  builtin: 'text-[#b9c6dd]',
  function: 'text-white font-medium',
  string: 'text-[#c9d3e3] italic',
  number: 'text-[#a9b8d0]',
  comment: 'text-grey-500 italic',
  plain: 'text-grey',
}

/** Read-only, highlighted code with line numbers. */
export default function CodeView({ file }) {
  const lines = useMemo(() => highlight(file.content, file.language), [file])

  return (
    <div className="h-full overflow-auto py-4 text-[0.8rem] leading-6 sm:text-[0.84rem]">
      <pre className="min-w-max font-mono" aria-label={`Contents of ${file.path}`}>
        <code>
          {lines.map((tokens, index) => (
            <span key={index} className="flex">
              <span aria-hidden="true" className="w-11 shrink-0 pr-4 text-right text-grey-500/70 select-none">
                {index + 1}
              </span>
              <span className="pr-6">
                {tokens.length === 0
                  ? ' '
                  : tokens.map((token, tokenIndex) => (
                      <span key={tokenIndex} className={TOKEN_CLASSES[token.type]}>
                        {token.text}
                      </span>
                    ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
