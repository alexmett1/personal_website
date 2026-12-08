import type { Metadata } from "next"
import { WorkSection } from "@/components/sections/work"

export const metadata: Metadata = {
  title: "Work",
  description:
    "AI-powered applications and prototypes built by Alex Mettenheimer, including Outwrite and Cold DM Kit.",
}

export default function WorkPage() {
  return (
    <div className="pt-16">
      <WorkSection as="h1" />
    </div>
  )
}
