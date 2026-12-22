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
            Nearby: Whiteboarding Notes
          </h1>
          <div className="mt-5 rounded-md border border-neutral-300 bg-neutral-50 p-4 text-[14.5px] leading-relaxed text-neutral-700">
            <p className="font-semibold text-neutral-900">
              What is documented here
            </p>
            <p className="mt-1.5">
              This covers what we did on the whiteboard with Akhil: the problem statement, user groups, assumptions,
              pain points, user flow, early screen ideas, and our first UI drafts.
            </p>
            <p className="mt-2">
              We also discussed a lot of great things in person that were not documented on the board at the time. Those
              extra points and how everything solves the problem are written in the summary at the end.
            </p>
          </div>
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
          <p className="mt-1 text-sm text-neutral-500">Users we listed in the first round</p>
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
          <p className="mt-1 text-sm text-neutral-500">Starting limits we kept in mind</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>Parents are 50+ and live in a different city or state from their children.</li>
            <li>Both sides have smartphones (we also noted an SMS or call option if a parent avoids apps).</li>
            <li>3 month build timeline and low cost to run.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Pain points</h2>
          <p className="mt-1 text-sm text-neutral-500">Why living far apart gets stressful</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>No regular communication and missing day to day updates.</li>
            <li>Work gets busy, so calling every few hours is not realistic.</li>
            <li>It feels emotionally heavy. Children worry quietly, and parents do not want to bother them.</li>
            <li>Small daily help is missing when everyone lives far away.</li>
            <li>
              <span className="font-medium text-neutral-900">Emergency help (most important):</span> reaching family
              right away if something goes wrong.
            </li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">What we put in the solution</h2>
          <p className="mt-1 text-sm text-neutral-500">Main parts we decided to build</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>One simple daily check-in so parents can tap once and let their child know how they feel.</li>
            <li>Friendly reminders for medicines, water, and a short walk.</li>
            <li>Voice notes for times when typing feels like too much.</li>
            <li>One clear Help button for emergencies.</li>
            <li>Primary and secondary family members, with privacy owned by the parent.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">User flow and early screens</h2>
          <p className="mt-1 text-sm text-neutral-500">From getting started to daily check-ins</p>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
            Flow: Download app → Onboarding → Create profile → Invite → Privacy.
          </p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-700">
            On the board we also asked: what if a parent does not want to set up another app? Using an invite link (or
            replying through a simple text message) makes it easier for them to get started while still keeping alerts
            personal.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>Parent dashboard: greeting, how are you feeling, medicine reminder, emergency shortcut.</li>
            <li>Check-in: quick mood tap, short note, or voice message.</li>
            <li>Routine and reminders: medicines, water, stretching, and walks.</li>
            <li>Emergency: one tap to call and alert the family.</li>
          </ul>
        </section>

        <section className="mt-8 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Whiteboard and early drafts</h2>
          <p className="mt-1 text-sm text-neutral-500">Photos from the whiteboard and first screen ideas</p>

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
                Discovery board: problem statement, users, assumptions, and pain points.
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
                Flow board: onboarding steps, early screen list, and notification settings.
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
                First UI draft (CareLink) before we simplified the screens.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-lg font-semibold text-neutral-900">Summary: how this solves the problem</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Closing the gap for adults who live far away, plus the extra points from our talk with Akhil
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-700">
            <li>
              <span className="font-medium text-neutral-900">Peace of mind without calling all day:</span> one morning
              check-in tap or short voice note tells the adult child that Mom is okay, taking away the constant worry
              during busy workdays.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Shared by choice, not tracked:</span> parents pick what
              they want to share (mood, medicine check, or a quick note) so it feels caring instead of intrusive.
            </li>
            <li>
              <span className="font-medium text-neutral-900">A backup if a day is missed:</span> when a check-in does
              not come in, it starts gently with a reminder, then a call, and only then alerts a secondary family member
              or nearby contact.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Immediate help when it matters most:</span> one clear Help
              button calls the child and notifies the family right away, solving the biggest fear on both sides.
            </li>
            <li>
              <span className="font-medium text-neutral-900">Simple enough for 50+ parents and a 3 month build:</span>{" "}
              we cut out the cluttered numbers from our early drafts and focused on easy onboarding on both sides, one
              calm check-in screen, and a simple routine list.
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
