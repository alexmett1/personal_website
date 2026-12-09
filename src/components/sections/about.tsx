import { SectionHeading } from "./section-heading"

export function AboutSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="about" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="About" title="About me" as={as} />
        <div className="max-w-2xl space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            I studied economics at Penn State, then started my career in B2B technology
            sales at Lumen Technologies. As an account executive, I hit 108% of a $10K
            monthly new-MRR quota and finished top 2 of 10 reps.
          </p>
          <p>
            The parts I liked most were customer discovery, prospect research and working
            with engineering, product and legal teams to move deals forward. They got me
            interested in how businesses run, and where technology can improve their processes.
          </p>
          <p>
            I&apos;ve since been building hands-on skills in AI implementation, automation
            and business analysis through independent projects. Outwrite taught me that AI
            output needs guardrails and a human check. Its checks catch generic drafts but
            can&apos;t verify facts, and it has no outside users yet.
          </p>
          <p className="text-foreground">
            I&apos;m looking to join an early-stage startup in an entry-level or
            associate-level role. I want to apply my commercial experience, grow my technical
            and analytical skills, and take on more ownership of business problems. Roles I&apos;m
            targeting include Implementation Associate, Deployment Specialist, AI Operations
            Associate, Business Operations Associate and Founder&apos;s Associate.
          </p>
        </div>
      </div>
    </section>
  )
}
