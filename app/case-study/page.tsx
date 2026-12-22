import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Whiteboarding Notes · Nearby",
  description: "Simple case study notes from our whiteboarding session with Akhil.",
}

export default function CaseStudyPage() {
  return (
    <div className="min-h-svh bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-[680px] items-center justify-between px-5 py-4 text-sm">
          <Link href="/" className="font-medium text-neutral-900 underline underline-offset-4">
            Back to prototype
          </Link>
          <div className="flex items-center gap-4 text-neutral-600">
            <Link href="/" className="hover:text-neutral-900">
              v1
            </Link>
            <Link href="/v2" className="hover:text-neutral-900">
              v2
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[680px] px-5 py-12">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Nearby — Whiteboarding Notes
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
            Notes from a whiteboarding session with Akhil on helping adults stay close to ageing parents who live in
            another city. We talked through more details in the room than what is written on the board, so the extra
            context and final summary are documented below too.
          </p>
        </header>

        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Problem statement</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">
            Many adults live in a different city from their ageing parents. They worry, but they do not always know
            what is going on. Design something that helps.
          </p>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Who it is for</h2>
          <p className="mt-1 text-sm text-neutral-500">Users we mapped during the first round</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>
              <span className="font-medium text-neutral-900">Primary users:</span> working professionals and students
              living away from home.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Secondary users:</span> business owners and 50+ parents.
            </li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Assumptions and constraints</h2>
          <p className="mt-1 text-sm text-neutral-500">Starting boundaries we agreed on</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>Parents are 50+ and live in a different city or state from their children.</li>
            <li>Both have smartphones (with a lightweight SMS/call option discussed if a parent avoids apps).</li>
            <li>Built within a 3-month window and kept inexpensive to run.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Pain points</h2>
          <p className="mt-1 text-sm text-neutral-500">What makes distance hard day to day</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>No regular communication and missing daily updates.</li>
            <li>Busy work schedules make checking in every few hours hard.</li>
            <li>Emotionally heavy—children worry quietly, and parents do not want to disturb them.</li>
            <li>Needing small daily assistance without turning life into a checklist.</li>
            <li>
              <span className="font-medium text-neutral-900">Emergency help (most important):</span> reaching family
              immediately if something goes wrong.
            </li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">What we decided to include</h2>
          <p className="mt-1 text-sm text-neutral-500">Core features shaped from the pain points</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>One simple daily check-in so parents can share how they feel in a tap.</li>
            <li>Gentle reminders for medicines, water, and a short walk.</li>
            <li>Voice notes for days when typing feels tedious.</li>
            <li>One-tap SOS and call button for emergencies.</li>
            <li>Primary and secondary family contacts, with privacy controls owned by the parent.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">User flow and early screens</h2>
          <p className="mt-1 text-sm text-neutral-500">From install to daily use</p>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
            Flow: Download app → Onboarding → Create profile → Invite → Privacy.
          </p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-700">
            We also wrote down a key question on the board: can it work without the parent setting up a complex
            account? Using an invite link (or falling back to an SMS reply) keeps onboarding effortless for parents,
            while keeping notification preferences personal.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>Parent dashboard — greeting, mood check, medication reminder, emergency shortcut.</li>
            <li>Check-in — mood, quick note, or voice message.</li>
            <li>Routine &amp; reminders — medicines, walk, and simple streaks.</li>
            <li>Emergency — one button to call and alert family.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Whiteboard and early explorations</h2>
          <p className="mt-1 text-sm text-neutral-500">Snapshots from the session and first layout drafts</p>

          <div className="mt-5 space-y-8">
            <figure>
              <div className="overflow-hidden rounded-md border border-neutral-200">
                <Image
                  src="/case-study/board-discovery.png"
                  alt="Whiteboard notes covering problem statement, users, assumptions, pain points, and solution"
                  width={1160}
                  height={930}
                  sizes="(max-width: 720px) 100vw, 680px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-xs text-neutral-500">
                Discovery board — problem statement, users, assumptions, and pain points.
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden rounded-md border border-neutral-200">
                <Image
                  src="/case-study/board-flow.png"
                  alt="Whiteboard user flow and screen frame sketches"
                  width={964}
                  height={1278}
                  sizes="(max-width: 720px) 100vw, 680px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-xs text-neutral-500">
                Flow board — onboarding sequence, screen list, and notification settings.
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden rounded-md border border-neutral-200">
                <Image
                  src="/case-study/board-concepts.jpg"
                  alt="Early UI exploration CareLink before simplifying into Nearby"
                  width={928}
                  height={1158}
                  sizes="(max-width: 720px) 100vw, 680px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-xs text-neutral-500">
                Early layout exploration (CareLink) before simplifying the screens.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Summary</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Things discussed with Akhil beyond what is on the board
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>
              <span className="font-medium text-neutral-900">Respectful, not tracking:</span> parents choose what they
              send—a mood tap, a medicine check, or a voice note—rather than feeling monitored.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Both sides need onboarding:</span> we built both the
              child&apos;s setup and Mom&apos;s own setup so parents can pick which child gets updates and when their
              morning chime goes off.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Calm escalation if missed:</span> if a check-in is missed,
              start with a gentle reminder, then a call, and only then notify another family member or nearby contact.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Simpler than early drafts:</span> the first mockups had
              too many numbers and buttons on one screen; we cut that down to one calm check-in card and a short daily
              routine list to fit the 3-month, low-cost goal.
            </li>
          </ul>
        </section>

        <footer className="mt-12 flex items-center gap-6 border-t border-neutral-200 pt-6 text-sm">
          <Link href="/" className="font-medium text-neutral-900 underline underline-offset-4">
            Open prototype
          </Link>
          <Link href="/v2" className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900">
            Open v2
          </Link>
        </footer>
      </main>
    </div>
  )
}
