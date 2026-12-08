import Image from "next/image"
import { ArrowUpRight, BookOpen, Github } from "lucide-react"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const links = [
    project.caseStudyUrl && { href: project.caseStudyUrl, label: "Case study", icon: BookOpen },
    { href: project.liveUrl, label: "Live demo", icon: ArrowUpRight },
    project.githubUrl && { href: project.githubUrl, label: "GitHub", icon: Github },
  ].filter((l): l is { href: string; label: string; icon: typeof ArrowUpRight } => Boolean(l))

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card overflow-hidden">
      {project.image && !compact && (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1200}
          height={750}
          className="w-full aspect-[16/10] object-cover border-b border-border"
        />
      )}
      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-6 sm:p-8")}>
        <h3 className={cn("font-semibold text-foreground", compact ? "text-base" : "text-xl")}>
          {project.title}
        </h3>

        {project.problem && !compact ? (
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Problem</dt>
              <dd className="mt-1 text-foreground leading-relaxed">{project.problem}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Solution</dt>
              <dd className="mt-1 text-muted-foreground leading-relaxed">{project.solution}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.solution}</p>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li key={tech} className="text-xs px-2.5 py-1 rounded-full bg-accent-soft text-primary">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-2">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {label} <Icon size={14} aria-hidden="true" />
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
