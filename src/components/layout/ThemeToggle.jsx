import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'
  const Icon = dark ? Sun : Moon

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-navy transition-colors hover:bg-grey-100"
    >
      <Icon aria-hidden="true" size={20} />
    </button>
  )
}
