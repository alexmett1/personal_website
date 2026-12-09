import type { Metadata } from "next"
import { ContactSection } from "@/components/sections/contact"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Alex Mettenheimer about Implementation Associate, Deployment Specialist and Customer Success Engineer roles. Email, LinkedIn or GitHub.",
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection as="h1" />
    </div>
  )
}
