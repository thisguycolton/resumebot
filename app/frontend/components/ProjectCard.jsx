import ButtonLink from './ButtonLink'
import WeekChart from './WeekChart'

const BLOCKS = {
  blue: 'bg-blue text-white',
  purple: 'bg-purple text-white',
  green: 'bg-green text-night',
  orange: 'bg-orange text-night',
}

function Apps({ apps }) {
  return (
    <ul className="grid w-full grid-cols-3 gap-3 sm:gap-6">
      {apps.map(({ name, kind, icon }) => (
        <li key={name} className="text-center">
          <img src={icon} alt="" width="432" height="432" loading="lazy" decoding="async" className="mx-auto w-full max-w-36" />
          <p className="mt-2 text-xs font-bold sm:text-sm">{name}</p>
          <p className="text-xs sm:text-sm">{kind}</p>
        </li>
      ))}
    </ul>
  )
}

function Visual({ project }) {
  const block = BLOCKS[project.color]

  if (project.screenshot) {
    return (
      <div className={`overflow-hidden pl-6 pt-6 sm:pl-10 sm:pt-10 ${block}`}>
        <img
          src={project.screenshot}
          alt={project.screenshot_alt}
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] size-full rounded-tl-xl object-cover object-left-top shadow-2xl"
        />
      </div>
    )
  }

  return (
    <div className={`flex items-center p-5 sm:p-8 ${block}`}>
      {project.chart ? <WeekChart chart={project.chart} /> : <Apps apps={project.apps ?? []} />}
    </div>
  )
}

// Cards with a screenshot span the page, picture beside text. The others sit
// two to a row, picture on top.
export default function ProjectCard({ project, ui }) {
  const wide = Boolean(project.screenshot)
  const links = [
    [project.live_url, ui.live_button],
    [project.app_store_url, ui.app_store_button],
    [project.code_url, ui.code_button],
  ].filter(([href]) => href)

  return (
    <article
      className={`overflow-hidden rounded-3xl border border-line bg-surface ${wide ? 'grid lg:col-span-2 lg:grid-cols-[1.15fr_1fr]' : 'flex flex-col'}`}
    >
      <Visual project={project} />

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div>
          {project.badge && (
            <p className={`mb-3 inline-block rounded-full px-3 py-1 text-sm font-semibold ${BLOCKS[project.color]}`}>{project.badge}</p>
          )}
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.name}</h3>
          <p className="mt-3 text-lg text-muted">{project.description}</p>
        </div>

        <div>
          <h4 className="sr-only">{ui.features_heading}</h4>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="sr-only">{ui.stack_heading}</h4>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md border border-line bg-page px-2 py-0.5 text-sm text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {links.map(([href, label], index) => (
              <ButtonLink key={href} href={href} variant={index === 0 ? 'primary' : 'secondary'} external>{label}</ButtonLink>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
