import { SectionHeading } from "./section-heading"

export function AboutSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="about" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="About" title="About me" as={as} />
        <div className="max-w-2xl space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            I studied economics at Penn State, then spent two and a half years selling B2B
            technology at Lumen. As an account executive, I hit 108% of a $10K monthly
            new-MRR quota and finished top 2 of 10 reps.
          </p>
          <p>
            The part I liked most was the research: working out which prospects fit and
            building ideal customer profiles for our products.
          </p>
          <p>
            Lumen eliminated my role in a January 2026 reduction in force, after I&apos;d
            been through six rounds of layoffs. Since then, I&apos;ve been job searching
            and building.
          </p>
          <p>
            Building Outwrite for my own outreach taught me that AI output needs
            guardrails and a human check. Its checks catch generic drafts but can&apos;t
            verify facts. It has no outside users yet.
          </p>
          <p className="text-foreground">
            I want to help customers get live on AI products. The roles I&apos;m targeting:
            Implementation Associate, Deployment Specialist, AI Operations Associate,
            Customer Success Engineer and Solutions Associate. I&apos;m also open to
            Business Operations Associate, Founder&apos;s Associate and Strategy &amp;
            Operations Analyst roles.
          </p>
        </div>
      </div>
    </section>
  )
}
