/**
 * The Outwrite repo is private: github.com/alexmett1/outwrite returns 404 to
 * signed-out visitors. Set to true only after the repo is made public.
 */
export const showOutwriteRepo = false

export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

export interface Project {
  title: string
  /** Four short lines shown on the card. */
  bottleneck: string
  built: string
  guardrails: string
  outcome: string
  stack: string[]
  liveUrl: string
  caseStudyUrl?: string
  githubUrl?: string
  /** A recorded walkthrough. Rendered only when set. */
  walkthroughUrl?: string
  /** Real screenshots only. The first one is shown on the card. */
  images?: ProjectImage[]
}

export const outwrite: Project = {
  title: "Outwrite",
  bottleneck: "Outreach drafted with a standard chatbot reads like everyone else's.",
  built:
    "A workspace that learns your voice from your own samples, then drafts cold emails, follow-ups and LinkedIn notes.",
  guardrails:
    "Prompt rules against invented facts, quoted-detail checks, 15 style checks, and nothing sends automatically.",
  outcome:
    "No outside users yet. By my estimate, it saves me about 2 hours a day writing to hiring managers.",
  stack: ["Next.js", "TypeScript", "OpenAI API", "Tailwind", "Vitest"],
  liveUrl: "https://outwrite-rho.vercel.app/",
  caseStudyUrl: "/work/outwrite",
  githubUrl: showOutwriteRepo ? "https://github.com/alexmett1/outwrite" : undefined,
  images: [
    {
      src: "/work/outwrite-composer.jpg",
      alt: "Outwrite Composer with a cold email to Maya Lindqvist at Northwind Freight, writing feedback, and the prospect details the draft used.",
      caption:
        "Composer after one click on “Try with sample data”. Demo mode (template draft, no AI); the prospect is fictional.",
    },
    {
      src: "/work/outwrite-voice-profile.jpg",
      alt: "Outwrite My Voice page showing an approved writing profile: tone, sentence length, greetings, calls to action, preferred expressions and expressions to avoid.",
      caption: "Writing profile built from three example samples by the local analyser.",
    },
  ],
}

export const projects: Project[] = [outwrite]
