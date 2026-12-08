import type { Metadata } from "next"
import { ContactSection } from "@/components/sections/contact"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Alex Mettenheimer by email, LinkedIn or GitHub.",
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection as="h1" />
    </div>
  )
}
