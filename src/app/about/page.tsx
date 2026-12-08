import type { Metadata } from "next"
import { AboutSection } from "@/components/sections/about"
import { CapabilitiesSection } from "@/components/sections/capabilities"

export const metadata: Metadata = {
  title: "About",
  description:
    "Alex Mettenheimer's background in economics and B2B technology sales, and current focus on business operations, AI implementation and product execution.",
}

export default function AboutPage() {
  return (
    <div className="pt-16 divide-y divide-border">
      <AboutSection as="h1" />
      <CapabilitiesSection />
    </div>
  )
}
