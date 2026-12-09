import { socials } from "@/lib/site"

export function ContactSection({ as: Tag = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" className="px-6 py-20 md:py-28">
      <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-card px-6 py-12 sm:px-12 sm:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary mb-3">Contact</p>
        <Tag className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Hiring for implementation or deployment?
        </Tag>
        <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">
          I&apos;m looking for Implementation Associate, Deployment Specialist and Customer
          Success Engineer roles at early-stage AI startups. I&apos;m based in
          Philadelphia and open to relocation.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {socials.map(({ href, icon: Icon, label, detail }) => {
            const external = !href.startsWith("mailto:")
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Icon size={18} className="text-primary shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground group-hover:text-primary">
                      {label}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{detail}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
