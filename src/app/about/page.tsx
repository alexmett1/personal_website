import type { Metadata } from "next"
import { AboutSection } from "@/components/sections/about"

export const metadata: Metadata = {
  title: "About",
  description:
    "Economics graduate and former Lumen account executive, top 2 of 10 reps at 108% of quota. Now building AI workflow tools and looking for implementation roles.",
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection as="h1" />
    </div>
  )
}
