import Link from "next/link"
import { GraduationCap } from "lucide-react"
import { SectionHeading } from "./section-heading"

const lumenMetrics = [
  { value: "108%", label: "of a $10K monthly new-MRR quota" },
  { value: "Top 2", label: "of 10 reps" },
  { value: "$30K+", label: "quarterly new MRR, all self-sourced" },
]

const lumenBullets = [
  "As an SDR, booked 144 discovery meetings, hitting my 18-per-month quota every month, and generated $5K in quarterly self-sourced MRR.",
  "As an AE, ran full-cycle B2B deals from pipeline I sourced myself.",
  "Managed pipeline and revenue forecasts in Salesforce.",
]

export function ExperienceSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="experience" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Experience" title="Professional experience" as={as} />

        <div className="space-y-6">
          <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="text-sm font-medium text-primary">2026</p>
            <h3 className="mt-1 text-xl font-semibold text-foreground">
              Job search and independent projects
            </h3>
            <div className="mt-4 space-y-3 text-muted-foreground leading-relaxed max-w-3xl">
              <p>
                Lumen eliminated my role in a January 2026 reduction in force, after
                I&apos;d been through six rounds of layoffs.
              </p>
              <p>
                I built{" "}
                <Link
                  href="/work/outwrite"
                  className="font-medium text-primary underline-offset-4 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Outwrite
                </Link>{" "}
                to write outreach to hiring managers in my own voice. By my estimate, it
                saves me about 2 hours a day.
              </p>
            </div>
          </article>

          <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="text-sm font-medium text-primary">Jul 2023 – Jan 2026</p>
            <h3 className="mt-1 text-xl font-semibold text-foreground">Lumen Technologies</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sales Development Representative (Jul 2023 – Mar 2024)
              <span aria-hidden="true"> → </span>
              <span className="sr-only">, then </span>
              Acquisition Account Executive (Mar 2024 – Jan 2026)
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {lumenMetrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-1 rounded-lg border border-border bg-background px-5 py-4">
                  <dt className="text-sm text-muted-foreground">{m.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight text-primary">{m.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 space-y-2 text-muted-foreground leading-relaxed max-w-3xl">
              {lumenBullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </article>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-6 py-4">
            <GraduationCap size={18} className="text-primary shrink-0" aria-hidden="true" />
            <p className="text-sm text-foreground">
              <span className="font-medium">B.S. Economics</span>
              <span className="text-muted-foreground"> · Penn State University · May 2023</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
