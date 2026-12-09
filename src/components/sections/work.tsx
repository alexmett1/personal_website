import { projects } from "@/lib/projects"
import { ProjectCard } from "./project-card"
import { SectionHeading } from "./section-heading"

export function WorkSection() {
  return (
    <section id="work" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Work" title="Selected work" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
