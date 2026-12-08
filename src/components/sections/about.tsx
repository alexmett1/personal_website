import { SectionHeading } from "./section-heading"

export function AboutSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="about" className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="About" title="About me" as={as} />
        <div className="max-w-2xl space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>
            My background is in economics and B2B technology sales, where I developed an
            understanding of customer needs, commercial strategy and cross-functional
            execution.
          </p>
          <p>
            Over time, I became increasingly interested in the systems behind business
            performance — how companies operate, how workflows can be improved and how
            technology can solve practical problems.
          </p>
          <p>
            I&apos;ve since been developing hands-on experience with AI, automation and
            product development through independently built applications.
          </p>
          <p className="text-foreground">
            I&apos;m looking to join an ambitious early-stage team where I can take
            ownership, learn quickly and contribute across business operations, AI
            implementation and product execution.
          </p>
        </div>
      </div>
    </section>
  )
}
