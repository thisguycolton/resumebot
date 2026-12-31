import DemoVideo from '../components/DemoVideo'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import Section from '../components/Section'

export default function Home({ ui, person, video, projects_heading, projects, about }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {ui.skip_to_content}
      </a>

      <Header person={person} ui={ui} />

      <main id="main">
        <Hero person={person} ui={ui} />

        <DemoVideo video={video} />

        <Section id="projects" heading={projects_heading}>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} ui={ui} />
            ))}
          </div>
        </Section>

        <Section id="about" heading={about.heading}>
          <p className="max-w-4xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{about.body}</p>
        </Section>
      </main>

      <Footer person={person} ui={ui} />
    </>
  )
}
