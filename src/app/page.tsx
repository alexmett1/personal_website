import { HeroSection } from "@/components/sections/hero"
import { ExperienceSection } from "@/components/sections/experience"
import { WorkSection } from "@/components/sections/work"
import { ApproachSection } from "@/components/sections/approach"
import { AboutSection } from "@/components/sections/about"
import { ContactSection } from "@/components/sections/contact"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="divide-y divide-border">
        <ExperienceSection />
        <WorkSection />
        <ApproachSection />
        <AboutSection />
      </div>
      <ContactSection />
    </>
  )
}
