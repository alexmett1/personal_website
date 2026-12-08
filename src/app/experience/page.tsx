import type { Metadata } from "next"
import { ExperienceSection } from "@/components/sections/experience"

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Alex Mettenheimer's professional experience at Lumen Technologies and education in economics at Penn State University.",
}

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <ExperienceSection as="h1" />
    </div>
  )
}
