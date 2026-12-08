import { Bot, Hammer, LineChart, Workflow } from "lucide-react"
import { SectionHeading } from "./section-heading"

const capabilities = [
  {
    title: "Business Operations",
    icon: Workflow,
    body: "Process improvement, stakeholder coordination, workflow design and business problem-solving.",
  },
  {
    title: "AI Implementation",
    icon: Bot,
    body: "LLM integrations, prompt engineering, AI-assisted workflows and automation.",
  },
  {
    title: "Commercial & Analytical Thinking",
    icon: LineChart,
    body: "Customer discovery, market research, business analysis and understanding customer requirements.",
  },
  {
    title: "Rapid Product Prototyping",
    icon: Hammer,
    body: "Next.js, React, TypeScript, APIs, GitHub and Vercel.",
  },
]

export function CapabilitiesSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="capabilities" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Capabilities" title="Core capabilities" as={as} className="mb-4" />
        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-10">
          Areas I&apos;ve worked in professionally or through hands-on projects, and
          continue to develop.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map(({ title, icon: Icon, body }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <Icon size={20} className="text-primary mb-4" aria-hidden="true" />
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
