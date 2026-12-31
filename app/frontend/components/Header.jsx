import ThemeButton from './ThemeButton'

export default function Header({ person, ui }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="text-lg font-bold tracking-tight">{person.name}</a>
        <div className="flex items-center gap-6">
          <nav className="hidden sm:block">
            <ul className="flex gap-6 text-sm font-medium">
              {ui.nav.map(({ label, href }) => (
                <li key={href}><a className="hover:text-accent" href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <ThemeButton label={ui.theme_button} />
        </div>
      </div>
    </header>
  )
}
