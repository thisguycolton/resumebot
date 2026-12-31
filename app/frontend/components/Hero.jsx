import ButtonLink from './ButtonLink'

export default function Hero({ person, ui }) {
  return (
    <section id="top" className="dot-grid border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24">
        <p className="inline-block rounded-full bg-purple px-4 py-1.5 text-base font-semibold text-white">{person.role}</p>
        <h1 className="mt-6 max-w-5xl text-5xl font-bold leading-[1.03] tracking-tight sm:text-7xl lg:text-8xl">
          {person.headline} <span className="text-accent">{person.headline_accent}</span>
        </h1>
        <p className="mt-6 text-xl font-medium sm:text-2xl">{person.skills}</p>
        <p className="mt-2 text-lg text-muted">
          {person.location} · {person.availability}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={person.email_href} variant="primary">{ui.email_button}</ButtonLink>
          <ButtonLink href={person.resume_path} download={person.resume_filename}>{ui.resume_button}</ButtonLink>
          <ButtonLink href={person.github_url} external>{ui.github_button}</ButtonLink>
        </div>
      </div>
    </section>
  )
}
