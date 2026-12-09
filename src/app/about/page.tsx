import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { AboutSection } from "@/components/sections/about"

const title = "About"
const description =
  "Economics graduate and former Lumen account executive, top 2 of 10 reps at 108% of quota. Now building AI workflow tools and looking for implementation roles."

export const metadata: Metadata = pageMetadata(title, description, "/about")

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection as="h1" />
    </div>
  )
}
