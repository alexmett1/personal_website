import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "./section-heading"

interface EvidenceRow {
  claim: string
  evidence: string
  /** Leave unset until the linked artifact exists. */
  href?: string
}

const rows: EvidenceRow[] = [
  {
    claim: "I learn the customer's workflow first.",
    evidence: "Two and a half years of discovery calls and closing at Lumen.",
    href: "/#experience",
  },
  {
    claim: "I ship working tools and test them.",
    evidence: "Outwrite case study: a live demo backed by 61 automated tests. No outside users yet.",
    href: "/work/outwrite",
  },
  {
    claim: "I document deployments so they repeat.",
    evidence: "Support-ticket triage case: rollout plan, onboarding checklist and failure runbook. In progress.",
  },
  {
    claim: "I do the math before the build.",
    evidence: "Cost per 1,000 tickets and break-even volume, in the same triage case. In progress.",
  },
]

export function ApproachSection() {
  return (
    <section id="approach" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Approach" title="How I evaluate problems" className="mb-4" />
        <div className="max-w-2xl space-y-3 text-muted-foreground leading-relaxed mb-10">
          <p>
            Before I build, I find where time, margin or conversion is leaking. Then I
            decide whether the fix is a clearer process, better data, or automation.
          </p>
          <p>
            I use AI only when it removes repetitive work reliably, at a cost the
            workflow can carry.
          </p>
        </div>

        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {rows.map(({ claim, evidence, href }) => (
            <li key={claim} className="grid gap-1 px-6 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
              <p className="font-medium text-foreground">{claim}</p>
              {href ? (
                <Link
                  href={href}
                  className="group inline-flex items-start gap-1.5 text-muted-foreground hover:text-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{evidence}</span>
                  <ArrowRight size={16} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                </Link>
              ) : (
                <p className="text-muted-foreground">{evidence}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
