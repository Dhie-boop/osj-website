/**
 * A deliberately small syntax highlighter for the workspace demo.
 * It only tokenises the few languages shown on the site. Its output is plain
 * data (never HTML), so React escapes everything it renders.
 */

const PYTHON_RULES = [
  ['comment', /#.*/y],
  ['string', /[fFrRbB]?("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/y],
  ['keyword', /\b(?:def|class|return|for|in|if|elif|else|while|import|from|as|with|assert|pass|and|or|not|None|True|False)\b/y],
  ['builtin', /\b(?:print|len|range|open)\b/y],
  ['function', /\b[A-Za-z_]\w*(?=\()/y],
  ['number', /\b\d+(?:\.\d+)?\b/y],
]

const JAVASCRIPT_RULES = [
  ['comment', /\/\/.*/y],
  ['string', /`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y],
  ['keyword', /\b(?:const|let|var|function|return|if|else|for|of|in|new|class|import|export|from|default|async|await|true|false|null|undefined)\b/y],
  ['builtin', /\b(?:console|Math|JSON|Array|Object)\b/y],
  ['function', /\b[A-Za-z_$][\w$]*(?=\()/y],
  ['number', /\b\d+(?:\.\d+)?\b/y],
]

const MARKDOWN_RULES = [
  ['keyword', /^#{1,6} .*/y],
  ['string', /^ {4}.*/y],
  ['string', /`[^`]*`/y],
  ['builtin', /^\d+\.(?= )/y],
]

const RULES = {
  python: PYTHON_RULES,
  javascript: JAVASCRIPT_RULES,
  markdown: MARKDOWN_RULES,
  plaintext: [],
}

function tokeniseLine(line, rules) {
  const tokens = []
  let plain = ''
  let index = 0

  while (index < line.length) {
    let matched = null
    for (const [type, pattern] of rules) {
      pattern.lastIndex = index
      const match = pattern.exec(line)
      if (match && match[0].length > 0) {
        matched = { type, text: match[0] }
        break
      }
    }

    if (matched) {
      if (plain) tokens.push({ type: 'plain', text: plain })
      plain = ''
      tokens.push(matched)
      index += matched.text.length
    } else {
      plain += line[index]
      index += 1
    }
  }

  if (plain) tokens.push({ type: 'plain', text: plain })
  return tokens
}

/** Returns one array of `{ type, text }` tokens per source line. */
export function highlight(code, language = 'plaintext') {
  const rules = RULES[language] ?? []
  return code.split('\n').map((line) => tokeniseLine(line, rules))
}
