import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, FileText } from "lucide-react"

export const metadata: Metadata = {
  title: "Case Study · Nearby Whiteboarding Session",
  description:
    "Whiteboarding notes, user flow, early concepts, and product summary from our design session with Akhil.",
}

const META = [
  { label: "Session", value: "Whiteboarding with Akhil" },
  { label: "Primary users", value: "Working professionals & students away" },
  { label: "Secondary users", value: "Business owners & 50+ parents" },
  { label: "Constraints", value: "3-month build · Low cost" },
]

const PAIN_POINTS = [
  { text: "No regular communication", imp: false },
  { text: "Missing daily updates", imp: false },
  { text: "Busy work schedules", imp: false },
  { text: "Emotionally heavy worry", imp: false },
  { text: "Daily help & assistance", imp: false },
  { text: "Emergency help", imp: true },
]

const SOLUTIONS = [
  {
    title: "Daily regular check-in",
    detail: "One calm question each morning so adult children know things are okay without calling repeatedly.",
    tone: "bg-sun-soft text-[#946105]",
  },
  {
    title: "Health & routine reminders",
    detail: "Gentle nudges for tablets, water, stretching, and walks with simple streak tracking.",
    tone: "bg-moss-soft text-moss",
  },
  {
    title: "Emergency SOS",
    detail: "Marked most important—one unmistakable button that calls and alerts primary and secondary family.",
    tone: "bg-clay-soft text-clay-deep",
  },
  {
    title: "Family & privacy",
    detail: "Primary and secondary family roles paired with explicit privacy so parents share on their terms.",
    tone: "bg-lilac text-[#6D47A1]",
  },
]

const FLOW_STEPS = [
  "Download app",
  "Onboarding",
  "Create profile",
  "Invitation",
  "Privacy",
]

const EARLY_FRAMES = [
  {
    title: "Parent dashboard",
    items: ["Greeting", "How are you feeling", "Medication reminder", "Emergency reminder", "Personalise notification"],
  },
  {
    title: "Check up",
    items: ["Note", "Feeling", "Voice"],
  },
  {
    title: "Call",
    items: ["Check in", "Reminders"],
  },
  {
    title: "Emergency",
    items: ["One-tap SOS", "Family escalation"],
  },
]

const SUMMARY_NOTES = [
  {
    title: "Reassurance over surveillance (Privacy)",
    body: "A central topic with Akhil was keeping parents dignified. Parents control what gets shared—mood, routine completions, or a quick voice note—so the app feels warm rather than invasive.",
  },
  {
    title: "Can it work without an app?",
    body: "On the flow board we questioned whether 50+ parents even need a full onboarding wall. Sending an SMS invite link that opens directly into a single check-in card removes login friction.",
  },
  {
    title: "One screen, one question, one action",
    body: "Early AI explorations (CareLink) packed health vitals, activity counters, and multiple CTAs onto one view. We stripped away cognitive load in favor of one primary check-in card and calm pastel cues.",
  },
  {
    title: "Primary & secondary family safety net",
    body: "Beyond the primary adult child living in another city, a secondary family member or nearby contact handles missed check-ins through calm escalation: gentle chime, direct call, then family alert.",
  },
  {
    title: "Mirrored onboarding on both sides",
    body: "Building both Child and Parent flows uncovered gaps on the parent side—letting Mom confirm who her child is, how she is greeted, and when her morning reminder chimes.",
  },
  {
    title: "Built for the 3-month, low-cost constraint",
    body: "Scoping to daily check-ins, voice notes, routine reminders, and one-tap SOS keeps engineering lean and inexpensive while solving the highest-stress pain point first.",
  },
]

export default function CaseStudyPage() {
  return (
    <div className="min-h-svh bg-[#ECE7DF] text-ink">
      {/* Sticky header bar */}
      <header className="sticky top-0 z-30 border-b border-[#DFD7CB] bg-[#ECE7DF]">
        <div className="mx-auto flex max-w-[920px] items-center justify-between px-5 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-ink hover:text-espresso"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to prototype</span>
          </Link>
          <span className="hidden items-center gap-1.5 text-xs font-medium text-stone sm:inline-flex">
            <FileText className="size-3.5" />
            Whiteboarding case study
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/v2"
              className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink ring-1 ring-[#DFD7CB] transition-colors hover:bg-sand"
            >
              Prototype v2
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-transform active:scale-95"
            >
              Open prototype
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[920px] px-5 pt-10 pb-16">
        {/* Title & Context */}
        <section>
          <p className="text-xs font-semibold tracking-wide text-espresso uppercase">
            Nearby · Design Case Study
          </p>
          <h1 className="mt-2.5 text-[32px] leading-[1.15] font-bold tracking-tight text-ink sm:text-[38px]">
            Whiteboarding round: staying close to ageing parents from afar
          </h1>
          <p className="mt-3.5 max-w-[680px] text-[15px] leading-relaxed text-stone">
            A concise write-up of the whiteboarding session held with{" "}
            <span className="font-semibold text-ink">Akhil</span>. Alongside the notes captured directly on the
            board below, many deeper edge cases, trade-offs, and ideas were discussed in the session and are
            documented in the summary at the end.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {META.map((item) => (
              <div key={item.label} className="rounded-[14px] bg-white p-3.5">
                <p className="text-[11px] font-medium text-stone">{item.label}</p>
                <p className="mt-1 text-[13px] leading-snug font-semibold text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem Statement */}
        <section className="mt-10">
          <div className="rounded-[18px] bg-[#fee0c4] p-6">
            <p className="text-xs font-bold tracking-wide text-espresso uppercase">Problem Statement</p>
            <p className="mt-2 text-lg leading-relaxed font-semibold text-ink sm:text-[20px]">
              &ldquo;Many adults live in a different city from their ageing parents. They worry, but they do not
              always know what is going on. Design something that helps.&rdquo;
            </p>
          </div>
        </section>

        {/* Discovery Breakdown: Assumptions & Pain Points */}
        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[16px] bg-cream p-5">
            <h2 className="text-base font-bold text-ink">Assumptions &amp; Constraints</h2>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-stone">Assumptions</p>
                <ul className="mt-2 space-y-1.5 text-sm font-medium text-ink">
                  <li>50+ ageing parents</li>
                  <li>Parent and adult child live in different cities or states</li>
                  <li>Both sides have access to a smartphone</li>
                </ul>
              </div>
              <div className="border-t border-[#E8E0D5] pt-4">
                <p className="text-xs font-semibold text-stone">Constraints</p>
                <ul className="mt-2 space-y-1.5 text-sm font-medium text-ink">
                  <li>3-month build window</li>
                  <li>Less expensive &amp; lightweight to maintain</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[16px] bg-cream p-5">
            <h2 className="text-base font-bold text-ink">Pain Points Identified</h2>
            <ul className="mt-4 space-y-2">
              {PAIN_POINTS.map((p) => (
                <li
                  key={p.text}
                  className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-ink"
                >
                  <span>{p.text}</span>
                  {p.imp && (
                    <span className="rounded-full bg-clay px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Most important
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Solutions & Features */}
        <section className="mt-8">
          <h2 className="text-lg font-bold text-ink">Solution &amp; Feature Pillars</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SOLUTIONS.map((s) => (
              <div key={s.title} className="rounded-[16px] bg-white p-4.5">
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${s.tone}`}>
                  {s.title}
                </span>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-stone">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* User Flow & Early Sketching */}
        <section className="mt-10 rounded-[18px] bg-cream p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-ink">User Flow &amp; Early Screen Sketches</h2>
            <span className="rounded-full bg-[#fee0c4] px-3 py-1 text-xs font-semibold text-espresso">
              Key question: Without an app?
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {FLOW_STEPS.map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink">
                  {idx + 1}. {step}
                </span>
                {idx < FLOW_STEPS.length - 1 && <ArrowRight className="size-3.5 text-stone" />}
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {EARLY_FRAMES.map((frame) => (
              <div key={frame.title} className="rounded-[14px] bg-white p-3.5">
                <p className="text-xs font-bold text-ink">{frame.title}</p>
                <ul className="mt-2 space-y-1 text-xs text-stone">
                  {frame.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Original Whiteboard & Exploration Artifacts */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-ink">Whiteboard &amp; Early Concept Artifacts</h2>
          <p className="mt-1 text-sm text-stone">
            Raw boards from our working session and the initial AI layout explorations before refining the final
            prototype.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <figure className="overflow-hidden rounded-[16px] bg-white p-3">
              <Image
                src="/case-study/board-discovery.png"
                alt="Whiteboard discovery notes covering problem statement, users, assumptions, pain points, and solution"
                width={1160}
                height={930}
                sizes="(max-width: 768px) 100vw, 440px"
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="mt-2.5 px-1 text-xs font-medium text-stone">
                1. Discovery board — problem statement, user groups, assumptions, and pain points
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-[16px] bg-white p-3">
              <Image
                src="/case-study/board-flow.png"
                alt="Whiteboard user flow and wireframe screen notes"
                width={964}
                height={1278}
                sizes="(max-width: 768px) 100vw, 440px"
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="mt-2.5 px-1 text-xs font-medium text-stone">
                2. Flow board — onboarding sequence, screen inventory, and notification personalization
              </figcaption>
            </figure>
          </div>

          <figure className="mt-4 overflow-hidden rounded-[16px] bg-white p-3">
            <Image
              src="/case-study/board-concepts.jpg"
              alt="Early AI concept explorations (CareLink) showing initial dashboards and parent check-in screens"
              width={928}
              height={1158}
              sizes="(max-width: 768px) 100vw, 880px"
              className="mx-auto block h-auto w-full max-w-[640px] rounded-xl"
            />
            <figcaption className="mt-2.5 px-1 text-center text-xs font-medium text-stone">
              3. Early exploration (CareLink) — first visual pass before simplifying into the calm Nearby prototype
            </figcaption>
          </figure>
        </section>

        {/* Summary & Things Discussed Beyond the Board */}
        <section className="mt-10 rounded-[18px] bg-white p-6">
          <p className="text-xs font-bold tracking-wide text-espresso uppercase">
            Summary &amp; Beyond the Board
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-ink">
            Additional decisions documented from the discussion with Akhil
          </h2>
          <p className="mt-1.5 text-sm text-stone">
            Several important product decisions went beyond what fits on a quick whiteboard snapshot. Here is the
            consolidated summary reflected in the interactive prototype:
          </p>

          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {SUMMARY_NOTES.map((note, idx) => (
              <li key={note.title} className="rounded-[14px] bg-cream p-4">
                <p className="text-xs font-bold text-espresso">{String(idx + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-sm font-bold text-ink">{note.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">{note.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#fee0c4] px-5 py-4">
            <div>
              <p className="text-sm font-bold text-ink">Explore the resulting prototype</p>
              <p className="text-xs text-[#6E5644]">
                Switch between Rahul&apos;s phone and Mom&apos;s phone or jump to any screen from the dropdown.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/v2"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-cream"
              >
                Open v2
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-white transition-transform active:scale-95"
              >
                Open prototype
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
