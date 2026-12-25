import { describe, expect, it } from 'vitest'
import { workspace } from '../content/landing'
import { runCommand } from './terminal'

const text = (result) => result.lines.map((line) => line.text)

describe('runCommand', () => {
  it('prints the Python example output', () => {
    expect(text(runCommand('python src/community.py', workspace))).toEqual([
      'Open Source Juba: learn',
      'Open Source Juba: collaborate',
      'Open Source Juba: contribute',
    ])
  })

  it('prints the JavaScript example output', () => {
    expect(text(runCommand('node src/welcome.js', workspace))[0]).toBe('Welcome, new contributor!')
  })

  it('runs the simulated test suite', () => {
    expect(text(runCommand('pytest', workspace)).at(-1)).toContain('1 passed')
    expect(text(runCommand('python -m pytest', workspace)).at(-1)).toContain('1 passed')
  })

  it('reports the untracked file in git status', () => {
    const output = text(runCommand('git status', workspace))
    expect(output[0]).toBe(`On branch ${workspace.branch}`)
    expect(output.join('\n')).toContain('src/welcome.js')
  })

  it('lists directories and prints files', () => {
    expect(text(runCommand('ls', workspace))[0]).toContain('src/')
    expect(text(runCommand('ls src', workspace))[0]).toBe('community.py  welcome.js')
    expect(text(runCommand('cat LICENSE', workspace)).length).toBeGreaterThan(1)
    expect(runCommand('cat missing.txt', workspace).lines[0].tone).toBe('error')
  })

  it('never executes input and rejects unknown commands', () => {
    const result = runCommand('rm -rf /', workspace)
    expect(result.lines[0].tone).toBe('error')
    expect(result.lines[0].text).toContain('not available in this demo')
    expect(text(runCommand('echo <script>alert(1)</script>', workspace))).toEqual(['<script>alert(1)</script>'])
  })

  it('rejects running a file with the wrong interpreter', () => {
    expect(runCommand('node src/community.py', workspace).lines[0].tone).toBe('error')
    expect(runCommand('python nope.py', workspace).lines[0].tone).toBe('error')
  })

  it('signals clear and ignores blank input', () => {
    expect(runCommand('clear', workspace).clear).toBe(true)
    expect(runCommand('   ', workspace).lines).toEqual([])
  })
})
