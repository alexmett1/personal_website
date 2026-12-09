import { Github, Linkedin, Mail } from "lucide-react"

export const RESUME_URL = "/Alex_Mettenheimer_Resume.pdf"

/** Shown in the hero status line. Primary target titles first. */
export const TARGET_ROLES = [
  "Implementation Associate",
  "Deployment Specialist",
  "Customer Success Engineer",
  "Business Operations Associate",
]

export const LOCATION = "Philadelphia, open to relocation"

export const socials = [
  {
    href: "mailto:alexjmettenheimer@gmail.com",
    icon: Mail,
    label: "Email",
    detail: "alexjmettenheimer@gmail.com",
  },
  {
    href: "https://www.linkedin.com/in/alex-mettenheimer-3332591bb",
    icon: Linkedin,
    label: "LinkedIn",
    detail: "linkedin.com/in/alex-mettenheimer",
  },
  {
    href: "https://github.com/alexmett1",
    icon: Github,
    label: "GitHub",
    detail: "github.com/alexmett1",
  },
]
