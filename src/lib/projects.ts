/**
 * The Outwrite repo is private: github.com/alexmett1/outwrite returns 404 to
 * signed-out visitors. Set to true only after the repo is made public.
 */
export const showOutwriteRepo = false

export interface Project {
  title: string
  /** Brief business problem the project addresses. */
  problem?: string
  /** What was built. */
  solution: string
  stack: string[]
  liveUrl: string
  githubUrl?: string
  caseStudyUrl?: string
  /** Path to a screenshot in /public, e.g. "/projects/outwrite.png". */
  image?: string
}

export const projects: Project[] = [
  {
    title: "Outwrite",
    problem:
      "AI-written sales outreach tends to sound generic, not like the salesperson sending it.",
    solution:
      "A local-first outbound workspace that learns a writing profile from your own samples, then drafts cold emails, follow-ups and LinkedIn messages in that voice, with quality checks and a saved-draft library. Includes a demo mode that runs without an API key.",
    stack: ["Next.js", "TypeScript", "OpenAI API", "Tailwind", "Vitest"],
    liveUrl: "https://outwrite-rho.vercel.app/",
    githubUrl: showOutwriteRepo ? "https://github.com/alexmett1/outwrite" : undefined,
  },
]
