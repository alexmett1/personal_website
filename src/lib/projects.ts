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
  /** Path to a screenshot in /public, e.g. "/projects/cold-dm-kit.png". */
  image?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    title: "Cold DM Kit",
    problem:
      "Writing personalized cold outreach by hand is slow and hard to keep consistent.",
    solution:
      "An AI-assisted outreach drafting tool built to experiment with prompt engineering and subscription gating logic.",
    stack: ["Next.js", "OpenAI API", "Stripe", "Clerk"],
    liveUrl: "https://colddm-kit.vercel.app/",
    featured: true,
  },
  {
    title: "Content AI Script Generator",
    problem:
      "Turning ideas into structured short-form scripts takes repeated manual drafting.",
    solution:
      "An AI-assisted script generation tool built to experiment with prompt engineering and structured content output.",
    stack: ["Next.js", "OpenAI API", "Tailwind"],
    liveUrl: "https://content-scripting-saas.vercel.app/",
    featured: true,
  },
  {
    title: "Daily Goals App",
    solution:
      "A minimalist daily task tracker built to explore state management patterns and local persistence.",
    stack: ["React", "TypeScript", "Local Storage"],
    liveUrl: "https://daily-goals-app-tau.vercel.app/",
    featured: false,
  },
  {
    title: "Workout Tracker",
    solution:
      "A workout logging app with calendar view, built as a PWA to experiment with offline-first architecture.",
    stack: ["React", "TypeScript", "PWA"],
    liveUrl: "https://workout-tracker-weld-iota.vercel.app/",
    featured: false,
  },
  {
    title: "Body Fat Tracker",
    solution:
      "A body composition visualization tool built to explore charting libraries and data-driven UI patterns.",
    stack: ["Next.js", "Chart.js", "Tailwind"],
    liveUrl: "https://b-fanalysis-vibe-code.vercel.app/",
    featured: false,
  },
]
