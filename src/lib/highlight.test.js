import { describe, expect, it } from 'vitest'
import { highlight } from './highlight'

describe('highlight', () => {
  it('keeps every character of the source', () => {
    const code = 'def build():\n    print(f"hi {x}")  # note'
    const lines = highlight(code, 'python')
    expect(lines.map((tokens) => tokens.map((token) => token.text).join('')).join('\n')).toBe(code)
  })

  it('classifies Python keywords, strings and comments', () => {
    const [tokens] = highlight('for skill in skills:  # loop', 'python')
    const types = Object.fromEntries(tokens.map((token) => [token.text, token.type]))
    expect(types.for).toBe('keyword')
    expect(types['# loop']).toBe('comment')
  })

  it('treats JavaScript template literals as strings', () => {
    const [tokens] = highlight('console.log(`Hi ${name}`)', 'javascript')
    expect(tokens.find((token) => token.type === 'string').text).toBe('`Hi ${name}`')
  })
})
