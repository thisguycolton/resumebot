export default function Footer({ person, ui }) {
  const linkClass = 'font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline-white'

  return (
    <footer id="contact" className="bg-blue text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">{ui.footer_heading}</h2>
        <ul className="mt-8 flex flex-col gap-4 text-lg sm:flex-row sm:gap-10">
          <li><a className={linkClass} href={person.email_href}>{person.email}</a></li>
          <li><a className={linkClass} href={person.github_url} target="_blank" rel="noopener noreferrer">{ui.github_button}</a></li>
          {person.linkedin_url && (
            <li><a className={linkClass} href={person.linkedin_url} target="_blank" rel="noopener noreferrer">{ui.linkedin_label}</a></li>
          )}
        </ul>
      </div>
    </footer>
  )
}
