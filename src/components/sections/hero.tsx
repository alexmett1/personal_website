import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RESUME_URL } from "@/lib/site"

export function HeroSection() {
  return (
    <section className="px-6 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
        <div className="order-2 md:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Open to early-stage startup opportunities
          </p>
          <h1 className="text-sm font-medium text-primary mb-3">Alex Mettenheimer</h1>
          <p className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-foreground max-w-2xl">
            I build practical solutions at the intersection of business, AI and operations.
          </p>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            An economics graduate and former account executive combining commercial
            experience, analytical thinking and hands-on technical execution. I&apos;m
            interested in solving complex business problems, improving workflows and
            helping ambitious teams scale.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href="/#work">
                Explore my work <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6 bg-card hover:bg-muted hover:text-foreground">
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                View résumé <FileText size={16} aria-hidden="true" />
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
            priority
            className="h-28 w-28 sm:h-36 sm:w-36 md:h-[280px] md:w-[280px] rounded-xl object-cover border border-border"
          />
        </div>
      </div>
    </section>
  )
}
