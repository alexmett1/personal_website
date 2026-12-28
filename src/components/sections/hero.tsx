import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RESUME_URL, TARGET_ROLES, LOCATION } from "@/lib/site"

export function HeroSection() {
  return (
    <section className="px-6 pt-12 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-5xl mx-auto grid gap-6 sm:gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-foreground">
            Alex Mettenheimer
          </h1>
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-foreground leading-relaxed max-w-2xl">
            I spent nearly three years in B2B sales at Lumen, finishing top 2 of 10 reps at
            108% of quota. Now I build AI workflow tools, and I want to help
            customers get live on AI products.
          </p>
          <p className="mt-4 sm:mt-6 text-sm text-muted-foreground leading-relaxed max-w-2xl">
            <span className="font-medium text-foreground">Open to:</span>{" "}
            {[...TARGET_ROLES, LOCATION].join(" · ")}
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <Button asChild size="lg" className="rounded-full px-5 sm:px-6">
              <Link href="/#work">
                See my work <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-5 sm:px-6 bg-card hover:bg-muted hover:text-foreground">
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                Resume (PDF) <FileText size={16} aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <Image
            src="/alex.jpg"
            alt="Portrait of Alex Mettenheimer"
            width={280}
            height={280}
            sizes="(min-width: 768px) 280px, (min-width: 640px) 144px, 80px"
            priority
            className="h-20 w-20 sm:h-36 sm:w-36 md:h-[280px] md:w-[280px] rounded-xl object-cover border border-border"
          />
        </div>
      </div>
    </section>
  )
}
