import { projects } from "@/lib/projects"
import { ProjectCard } from "./project-card"
import { SectionHeading } from "./section-heading"

export function WorkSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  const featured = projects.filter((p) => p.featured)
  const additional = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Work" title="Selected work" as={as} />

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {additional.length > 0 && (
          <div className="mt-16">
            <h3 className="text-lg font-semibold text-foreground mb-2">Additional Projects</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Smaller builds used to learn new frameworks and patterns.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {additional.map((project) => (
                <ProjectCard key={project.title} project={project} compact />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
