import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  /** Use "h1" when the section is the main content of its own route. */
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({ eyebrow, title, as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10", className)}>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary mb-3">
        {eyebrow}
      </p>
      <Tag className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
        {title}
      </Tag>
    </div>
  )
}
