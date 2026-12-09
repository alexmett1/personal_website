import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import type { Project } from "@/lib/projects"

const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function ProjectCard({ project }: { project: Project }) {
  const lines = [
    { label: "Bottleneck", text: project.bottleneck },
    { label: "What I built", text: project.built },
    { label: "Guardrails", text: project.guardrails },
    { label: "Outcome", text: project.outcome },
  ]
  const image = project.images?.[0]

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card overflow-hidden md:col-span-2 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={1465}
          height={812}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="w-full h-full object-cover object-left-top border-b border-border md:border-b-0 md:border-r"
        />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>

        <dl className="mt-4 space-y-3">
          {lines.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-foreground leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li key={tech} className="text-xs px-2.5 py-1 rounded-full bg-accent-soft text-primary">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-2">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Try the demo <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> of {project.title} (opens in a new tab)</span>
          </a>
          {project.caseStudyUrl && (
            <Link href={project.caseStudyUrl} className={linkClass}>
              Case study <ArrowRight size={14} aria-hidden="true" />
              <span className="sr-only">: {project.title}</span>
            </Link>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Code <Github size={14} aria-hidden="true" />
              <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
