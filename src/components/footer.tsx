import { socials } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-border pt-8 pb-28 md:pb-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Alex Mettenheimer
        </p>
        <ul className="flex items-center gap-2">
          {socials.map(({ href, icon: Icon, label }) => {
            const external = !href.startsWith("mailto:")
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex p-2 rounded-md text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={label}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
