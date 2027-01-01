// Switches between light and dark and remembers the choice. The layout applies
// a saved choice before the first paint.
function toggleTheme() {
  const root = document.documentElement
  const current = root.dataset.theme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage is blocked: the choice lasts until the page reloads.
  }
}

export default function ThemeButton({ label }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm font-medium hover:border-accent hover:text-accent"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
      </svg>
      {label}
    </button>
  )
}
