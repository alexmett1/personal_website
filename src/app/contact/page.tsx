import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { ContactSection } from "@/components/sections/contact"

const title = "Contact"
const description =
  "Contact Alex Mettenheimer about Implementation Associate, Deployment Specialist and Customer Success Engineer roles. Email, LinkedIn or GitHub."

export const metadata: Metadata = pageMetadata(title, description, "/contact")

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection as="h1" />
    </div>
  )
}
