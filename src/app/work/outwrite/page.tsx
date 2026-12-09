import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Github, PlayCircle } from "lucide-react"
import { outwrite } from "@/lib/projects"

const title = "Outwrite case study"
const description =
  "Outwrite drafts outreach in the sender's own voice. The bottleneck, design trade-offs, guardrails, testing and honest status of an independent AI project."

export const metadata: Metadata = pageMetadata(title, description, "/work/outwrite")

const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

const workflow = [
  { step: "My Voice", text: "Add samples of your own writing. Outwrite turns them into a profile you review and approve." },
  { step: "Prospects", text: "Add the person and your research notes. These are the only facts a draft may use." },
  { step: "Composer", text: "Pick a prospect, message type and objective. Edit the draft and check the feedback." },
  { step: "Library", text: "Save, search, copy and reuse drafts. You send them yourself." },
]

const decisions = [
  {
    title: "Your own samples are the style source",
    text: "A standard chatbot's output sounds the same for everyone who uses it. Outwrite sends your samples and approved profile with every request.",
  },
  {
    title: "Data stays in the browser",
    text: "No accounts, database or payments. Prospect notes leave the device only for a live request. The cost: one device per workspace.",
  },
  {
    title: "A server route holds the key",
    text: "The OpenAI key never reaches the browser, and validation and rate limits run in one place.",
  },
  {
    title: "Cost and latency are bounded, not measured",
    text: "Default model gpt-4.1-mini, a 45-second timeout and a 700-token cap per draft. A global cap of 500 requests a day bounds spend. I haven't measured cost per draft or latency yet.",
  },
  {
    title: "What I didn't build",
    text: "Email sending, CRM sync, multi-user accounts and analytics.",
  },
]

const guardrails = [
  { risk: "Invented facts", control: "Prompt rules forbid invented news, metrics, funding, hiring, tools, contacts and prior conversations. Pain points must be phrased as questions." },
  { risk: "Fake personalization", control: "Each detail shown under the draft must appear word for word in it, or the server drops it." },
  { risk: "Instructions hidden in notes", control: "User data goes to the model as JSON inside a reference block it is told never to obey." },
  { risk: "Off-voice drafts", control: "The profile must be approved before the Composer uses it, and the samples are always sent too." },
  { risk: "Generic or overlong drafts", control: "15 local checks: length, placeholders, generic and hype phrases, calls to action, personalization, subject line." },
  { risk: "Bad or oversized input", control: "Every field is type- and length-checked. Requests over 100 KB are rejected." },
  { risk: "Abuse and runaway cost", control: "5 requests a minute and 40 a day per IP, 500 a day in total, shared across servers." },
  { risk: "Model refusal or timeout", control: "The user sees a readable error and keeps the current draft." },
]

const next = [
  "Get 5 to 10 salespeople and job seekers to use it, and record minutes per message before and after.",
  "Log token usage and response time per request, to get a real cost per draft.",
  "Add a check that flags claims the prospect notes don't support.",
]

export default function OutwriteCaseStudy() {
  return (
    <article className="px-6 pt-32 pb-24">
      <div className="max-w-3xl mx-auto">
        <Link href="/#work" className={linkClass}>
          <ArrowLeft size={14} aria-hidden="true" /> All work
        </Link>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.14em] text-primary">Case study · Independent project</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Outwrite: outreach in your own voice
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          A local-first workspace that drafts cold emails, follow-ups and LinkedIn notes from
          samples of your own writing.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          <a href={outwrite.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Try the demo <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {outwrite.githubUrl && (
            <a href={outwrite.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Code <Github size={14} aria-hidden="true" />
              <span className="sr-only"> on GitHub (opens in a new tab)</span>
            </a>
          )}
          {outwrite.walkthroughUrl && (
            <a href={outwrite.walkthroughUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Walkthrough video <PlayCircle size={14} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          In the demo, select &ldquo;Try with sample data&rdquo;, then &ldquo;Write draft&rdquo;.
        </p>

        {outwrite.images?.[0] && <Figure image={outwrite.images[0]} />}

        <Section number="1" title="The bottleneck">
          <p>
            Outwrite is for people who write a lot of one-to-one outreach, such as salespeople
            and job seekers. I use it for my own outreach.
          </p>
          <p>
            The step it replaces is drafting with a standard chatbot. That output reads like
            everyone else&apos;s, so it doesn&apos;t sound like a person wrote it.
          </p>
          <p>
            By my estimate, Outwrite saves me about 2 hours a day. That is my own estimate, not a
            measurement.
          </p>
        </Section>

        <Section number="2" title="Design decisions and trade-offs">
          <ol className="grid gap-3 sm:grid-cols-2">
            {workflow.map((w, i) => (
              <li key={w.step} className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-medium text-foreground">
                  {i + 1}. {w.step}
                </p>
                <p className="mt-1 text-sm">{w.text}</p>
              </li>
            ))}
          </ol>
          <dl className="space-y-4">
            {decisions.map((d) => (
              <div key={d.title}>
                <dt className="font-medium text-foreground">{d.title}</dt>
                <dd className="mt-1">{d.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section number="3" title="Guardrails and failure modes">
          <dl className="divide-y divide-border rounded-xl border border-border bg-card">
            {guardrails.map((g) => (
              <div key={g.risk} className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6">
                <dt className="font-medium text-foreground">{g.risk}</dt>
                <dd>{g.control}</dd>
              </div>
            ))}
          </dl>
          <p>
            <span className="font-medium text-foreground">Where a person reviews:</span> none of
            the checks can verify facts. The draft panel tells the user to check every claim, and
            nothing is ever sent automatically.
          </p>
          {outwrite.images?.[1] && <Figure image={outwrite.images[1]} />}
        </Section>

        <Section number="4" title="Measured outcome">
          <p>
            None yet. Outwrite has no outside users, and it doesn&apos;t record usage, cost or
            latency.
          </p>
          <p>
            What exists today: a public live demo, 61 automated tests, and CI that runs typecheck,
            lint, tests and a production build on every push to main.
          </p>
        </Section>

        <Section title="Testing">
          <p>
            61 Vitest tests cover storage and recovery from corrupt data, input validation, every
            quality check, the demo-mode drafter, and the AI routes end to end with a mocked
            provider. That includes rate limits, oversized input, and a prompt-injection attempt
            staying inside the reference block.
          </p>
        </Section>

        <Section title="What I'd do next">
          <ul className="space-y-2">
            {next.map((n) => (
              <li key={n} className="flex gap-3">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </article>
  )
}

function Section({ number, title, children }: { number?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {number && <span className="text-primary">{number}. </span>}
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  )
}

function Figure({ image }: { image: { src: string; alt: string; caption: string } }) {
  return (
    <figure className="mt-10">
      <Image
        src={image.src}
        alt={image.alt}
        width={1465}
        height={812}
        sizes="(min-width: 768px) 768px, 100vw"
        className="w-full rounded-xl border border-border"
      />
      <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>
    </figure>
  )
}
