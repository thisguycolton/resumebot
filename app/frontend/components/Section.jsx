// A titled block with consistent spacing and width.
export default function Section({ id, heading, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <h2 id={`${id}-heading`} className="mb-8 text-4xl font-bold tracking-tight sm:text-6xl">
        {heading}
      </h2>
      {children}
    </section>
  )
}
