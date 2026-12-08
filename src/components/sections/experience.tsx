import { GraduationCap } from "lucide-react"
import { SectionHeading } from "./section-heading"

const metrics = [
  { value: "108%", label: "Quota attainment" },
  { value: "$20K+", label: "Quarterly MRR" },
  { value: "Top 2", label: "Among 10 representatives" },
]

export function ExperienceSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="experience" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Experience" title="Professional experience" as={as} />

        <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-1 mb-8">
            <h3 className="text-xl font-semibold text-foreground">Lumen Technologies</h3>
            <p className="text-sm text-muted-foreground">
              Sales Development Representative
              <span aria-hidden="true"> → </span>
              <span className="sr-only"> then </span>
              Acquisition Account Executive
            </p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-3 mb-8">
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-1 rounded-lg border border-border bg-background px-5 py-4">
                <dt className="text-sm text-muted-foreground">{m.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-primary">{m.value}</dd>
              </div>
            ))}
          </dl>

          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            Managed full-cycle B2B customer acquisition, coordinated cross-functional
            stakeholders, identified customer requirements and developed a self-sourced
            pipeline.
          </p>
        </article>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-card px-6 py-4">
          <GraduationCap size={18} className="text-primary shrink-0" aria-hidden="true" />
          <p className="text-sm text-foreground">
            <span className="font-medium">B.S. Economics</span>
            <span className="text-muted-foreground"> — Penn State University</span>
          </p>
        </div>
      </div>
    </section>
  )
}
