import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { ExperienceSection } from "@/components/sections/experience"

const title = "Experience"
const description =
  "Lumen Technologies, Jul 2023 to Jan 2026: 108% of a $10K monthly new-MRR quota and top 2 of 10 reps. B.S. Economics, Penn State."

export const metadata: Metadata = pageMetadata(title, description, "/experience")

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <ExperienceSection as="h1" />
    </div>
  )
}
