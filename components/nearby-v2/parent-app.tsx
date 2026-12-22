"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Check, ChevronLeft, Clock, Eye, Info, MessageCircle, Mic, Moon, Square, Sun, Users, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { BigChoice, Chip, SectionTitle, Sheet, Toggle } from "./bits"
import { CapsulePillIcon, MoodFaceIcon, NavHomeIcon, NavPhoneIcon, NavRoutineIcon } from "./icons"
import { CheckInCardArtwork } from "./illustrations"
import { Avatar, BottomNav, CallOverlay, RoutineTemplate, WelcomeTemplate } from "./shared"
import {
  MEDICAL_CARD,
  SHARE_LABEL,
  TODAY_DATE_LABEL,
  type CheckInAnswers,
  type Mood,
  type ShareKey,
  type Sleep,
  useNearby,
} from "./store"

function FamilyNavIcon({ className }: { filled?: boolean; className?: string }) {
  return <Users className={className} strokeWidth={1.8} />
}

export function ParentApp() {
  const { parentScreen } = useNearby()
  if (parentScreen === "welcome") return <ParentWelcome />
  if (parentScreen === "setup") return <ParentSetup />
  return <ParentTabs />
}

/* ============================================================
 * Onboarding: invite → name & time → what to share → ready
 * ============================================================ */

function ParentWelcome() {
  const { setParentScreen, childName } = useNearby()
  return (
    <WelcomeTemplate
      headline={`${childName} invited you. One tap a day lets them know you're okay.`}
      highlights={[
        { label: "One question each morning: how are you?", icon: Sun, tone: "bg-sun-soft text-[#A36D08]" },
        { label: "Gentle reminders for tablets & walks", icon: CapsulePillIcon, tone: "bg-moss-soft text-moss" },
        { label: `Messages and voice notes from ${childName}`, icon: MessageCircle, tone: "bg-blush text-clay-deep" },
        { label: "You choose what is shared", icon: Eye, tone: "bg-lilac text-[#6C4298]" },
      ]}
      ctaLabel="Accept invite"
      onGetStarted={() => setParentScreen("setup")}
    />
  )
}

function ParentSetup() {
  const { setParentScreen, parentName, setParentName, childName, reminderTime, setReminderTime, sharing, setSharing } = useNearby()
  const [step, setStep] = useState<"prefs" | "share" | "ready">("prefs")
  const presets = ["Mom", "Ma", "Amma", "Nani"]
  const times = ["8:00 AM", "8:30 AM", "9:00 AM"]

  if (step === "ready") {
    return (
      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-12 pb-8">
        <div className="flex-1 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-moss-soft">
            <Check className="size-8 text-moss" strokeWidth={2.5} />
          </span>
          <h2 className="mt-5 text-[24px] font-bold tracking-tight text-ink">All set, {parentName}</h2>
          <p className="mx-auto mt-2.5 max-w-[270px] text-[15px] leading-relaxed text-stone">
            Each morning at <b className="text-ink">{reminderTime}</b> we&apos;ll ask how you are. One tap, and {childName}{" "}
            knows.
          </p>
          <p className="mx-auto mt-4 max-w-[270px] text-[13px] leading-relaxed text-stone">
            You can change what you share any time in <b className="text-ink">Family</b>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setParentScreen("home")}
          className="h-14 rounded-full bg-ink text-base font-semibold text-white transition-transform active:scale-[0.98]"
        >
          Start
        </button>
      </div>
    )
  }

  return (
    <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-3 pb-8">
      <button
        type="button"
        onClick={() => (step === "share" ? setStep("prefs") : setParentScreen("welcome"))}
        className="-ml-2 grid size-10 place-items-center rounded-full text-ink hover:bg-sand"
        aria-label="Back"
      >
        <ChevronLeft className="size-5" />
      </button>

      {step === "prefs" ? (
        <div className="flex-1">
          <h2 className="mt-3 text-[24px] font-bold tracking-tight text-ink">What should we call you?</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {presets.map((p) => (
              <Chip key={p} active={parentName === p} onClick={() => setParentName(p)} className="px-4 py-2.5 text-sm">
                {p}
              </Chip>
            ))}
          </div>
          <input
            value={parentName}
            onChange={(e) => setParentName(e.target.value.slice(0, 16))}
            className="mt-3 h-12 w-full rounded-xl border border-sand bg-white px-4 text-base font-medium outline-none focus:border-ink"
            placeholder="Your name"
          />
          <h3 className="mt-8 text-[17px] font-bold text-ink">When should we ask how you are?</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {times.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setReminderTime(t)}
                className={cn(
                  "flex h-12 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-colors",
                  reminderTime === t ? "bg-ink text-white" : "bg-white text-ink"
                )}
              >
                <Clock className="size-4" />
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1">
          <h2 className="mt-3 text-[24px] leading-tight font-bold tracking-tight text-ink">What can {childName} see?</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone">You decide. Turn off anything you&apos;d rather keep to yourself.</p>
          <div className="mt-5 space-y-2.5">
            {(Object.keys(SHARE_LABEL) as ShareKey[]).map((k) => (
              <div key={k} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5">
                <span>
                  <span className="block text-[15px] font-semibold text-ink">{SHARE_LABEL[k].title}</span>
                  <span className="block text-xs text-stone">{SHARE_LABEL[k].body}</span>
                </span>
                <Toggle size="lg" on={sharing[k]} onChange={(v) => setSharing(k, v)} label={SHARE_LABEL[k].title} />
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-stone">
            {childName} always sees that you checked in, and an emergency alert if you press Help. Nothing else is
            tracked.
          </p>
        </div>
      )}

      <button
        type="button"
        disabled={!parentName.trim()}
        onClick={() => setStep(step === "prefs" ? "share" : "ready")}
        className="mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-sun text-base font-semibold text-ink transition-transform active:scale-[0.98] disabled:opacity-40"
      >
        Continue <ArrowRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  )
}

/* ============================================================
 * Main tabs
 * ============================================================ */

function ParentTabs() {
  const {
    parentScreen,
    setParentScreen,
    routines,
    parentName,
    selectedDay,
    setSelectedDay,
    reminderEnabled,
    reminderTime,
    toggleReminder,
    toggleRoutine,
    addRoutine,
    unreadForParent,
  } = useNearby()

  const pendingReminders = routines.filter((r) => !r.done).length

  return (
    <>
      <div className="relative flex min-h-0 flex-1 flex-col">
        {parentScreen === "home" && <ParentHome />}
        {parentScreen === "routine" && (
          <RoutineTemplate
            greeting={`Morning, ${parentName}`}
            avatarVariant="parent"
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            bannerTitle={reminderEnabled ? "Morning reminder set" : "Set the reminder"}
            bannerBody={reminderEnabled ? `A gentle chime at ${reminderTime} each morning.` : "Set a gentle morning chime."}
            bannerActionLabel={reminderEnabled ? `${reminderTime} · Change` : "Set now"}
            onBannerAction={toggleReminder}
            routines={routines}
            interactive
            onToggleRoutine={toggleRoutine}
            onAddRoutine={addRoutine}
            addSheetTitle="Add to daily routine"
            addPlaceholder="e.g. Evening tea & eye drops"
          />
        )}
        {parentScreen === "activity" && <ParentFamily />}
        {parentScreen === "help" && <ParentHelp />}
      </div>

      <BottomNav
        active={parentScreen}
        onChange={(k) => setParentScreen(k as typeof parentScreen)}
        items={[
          { key: "home", label: "Today", icon: NavHomeIcon },
          { key: "routine", label: "Routine", icon: NavRoutineIcon, badge: pendingReminders },
          { key: "activity", label: "Family", icon: FamilyNavIcon, badge: unreadForParent },
          { key: "help", label: "Help", icon: NavPhoneIcon, tone: "danger" },
        ]}
      />
    </>
  )
}

/* ============================================================
 * Today: messages from family + the daily check-in
 * ============================================================ */

const MOODS: { key: Mood; label: string }[] = [
  { key: "good", label: "Good" },
  { key: "okay", label: "Okay" },
  { key: "not-great", label: "Not great" },
]

const REPLIES = ["I'm fine, don't worry 🙂", "Call me in the evening", "Busy today, talk later"]

function ParentHome() {
  const { parentName, childName, checkIns, submitCheckIn, addEvent, messages, sendMessage, sharing, quietDay, toggleQuietDay, missedStage } =
    useNearby()

  const [step, setStep] = useState<"mood" | "questions" | "sent" | "voice">("mood")
  const [mood, setMood] = useState<Mood>("good")
  const [answers, setAnswers] = useState<CheckInAnswers>({})
  const [note, setNote] = useState("")
  const [secs, setSecs] = useState(0)

  useEffect(() => {
    if (step !== "voice") return
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [step])

  const latestFromChild = messages.find((m) => m.from === "child")
  const unread = latestFromChild && !latestFromChild.read
  const latestCheckIn = checkIns[checkIns.length - 1]

  const finish = () => {
    submitCheckIn({ mood, answers: sharing.health ? answers : undefined, note })
    setStep("sent")
  }

  const reset = () => {
    setStep("mood")
    setMood("good")
    setAnswers({})
    setNote("")
  }

  /* ---------- Sent ---------- */
  if (step === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center px-7 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-moss-soft">
          <Check className="size-10 text-moss" strokeWidth={2.5} />
        </span>
        <h1 className="mt-6 text-[26px] leading-tight font-bold tracking-tight text-ink">Thank you, {parentName}</h1>
        <p className="mt-2 text-base leading-relaxed text-stone">
          {childName} can see it now.
          {(mood === "not-great" || answers.pain) && (
            <>
              <br />
              {childName} may give you a call.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 h-14 rounded-full bg-sun px-10 text-base font-semibold text-ink transition-transform active:scale-[0.98]"
        >
          Done
        </button>
      </div>
    )
  }

  /* ---------- Voice note ---------- */
  if (step === "voice") {
    return (
      <div className="flex h-full flex-col items-center justify-center px-7 text-center">
        <span className="relative grid size-28 place-items-center rounded-full bg-blush">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#F7D7CE]" />
          <Mic className="relative size-10 text-clay-deep" strokeWidth={1.8} />
        </span>
        <p className="mt-7 text-2xl font-bold text-ink">Listening…</p>
        <p className="mt-1 text-lg font-medium text-stone tabular-nums">0:{String(secs).padStart(2, "0")}</p>
        <button
          type="button"
          onClick={() => {
            addEvent({ kind: "voice", title: "Voice note", detail: `0:${String(Math.max(secs, 4)).padStart(2, "0")}` }, `${parentName} sent you a voice note`)
            setSecs(0)
            setStep("sent")
          }}
          className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-sun text-base font-semibold text-ink"
        >
          <Square className="size-4 fill-current" /> Send to {childName}
        </button>
        <button
          type="button"
          onClick={() => {
            setSecs(0)
            setStep("mood")
          }}
          className="mt-4 text-base font-medium text-stone"
        >
          Cancel
        </button>
      </div>
    )
  }

  /* ---------- Questions (step 2) ---------- */
  if (step === "questions") {
    return (
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
        <button type="button" onClick={() => setStep("mood")} className="-ml-2 grid size-10 place-items-center rounded-full text-ink hover:bg-sand" aria-label="Back">
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="mt-1 text-[24px] leading-tight font-bold tracking-tight text-ink">A few quick ones</h1>
        <p className="mt-1 text-sm text-stone">Skip anything you like.</p>

        {sharing.health ? (
          <div className="mt-5 space-y-5">
            <Question label="Did you eat breakfast?">
              <BigChoice
                value={answers.meals}
                onChange={(v) => setAnswers({ ...answers, meals: v })}
                options={[
                  { value: true, label: "Yes" },
                  { value: false, label: "Not yet", tone: "warn" },
                ]}
              />
            </Question>
            <Question label="How did you sleep?">
              <BigChoice<Sleep>
                value={answers.sleep}
                onChange={(v) => setAnswers({ ...answers, sleep: v })}
                options={[
                  { value: "well", label: "Well" },
                  { value: "okay", label: "Okay" },
                  { value: "poorly", label: "Poorly", tone: "warn" },
                ]}
              />
            </Question>
            <Question label="Any pain today?">
              <BigChoice
                value={answers.pain}
                onChange={(v) => setAnswers({ ...answers, pain: v })}
                options={[
                  { value: false, label: "No" },
                  { value: true, label: "Yes", tone: "warn" },
                ]}
              />
            </Question>
            <Question label="Blood pressure (if you checked)">
              <input
                value={answers.bp ?? ""}
                onChange={(e) => setAnswers({ ...answers, bp: e.target.value.replace(/[^\d/]/g, "").slice(0, 7) || undefined })}
                inputMode="numeric"
                placeholder="e.g. 130/85"
                className="h-12 w-full rounded-2xl border border-sand bg-white px-4 text-base font-medium outline-none focus:border-ink"
              />
            </Question>
          </div>
        ) : (
          <p className="mt-5 rounded-2xl bg-white p-4 text-sm text-stone">You keep sleep, meals and BP private, so we won&apos;t ask.</p>
        )}

        {sharing.notes && (
          <Question label={`Anything to tell ${childName}?`} className="mt-5">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 140))}
              rows={2}
              placeholder="Optional"
              className="w-full resize-none rounded-2xl border border-sand bg-white px-4 py-3 text-base outline-none focus:border-ink"
            />
          </Question>
        )}

        <button
          type="button"
          onClick={finish}
          className={cn(
            "mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-transform active:scale-[0.98]",
            mood === "not-great" || answers.pain ? "bg-clay text-white" : "bg-sun text-ink"
          )}
        >
          Send to {childName} <ArrowRight className="size-4" strokeWidth={2.2} />
        </button>
      </div>
    )
  }

  /* ---------- Today (step 1) ---------- */
  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] leading-tight font-bold tracking-tight text-ink">Good morning, {parentName}</h1>
          <p className="mt-0.5 text-sm font-medium text-stone">{TODAY_DATE_LABEL}</p>
        </div>
        <Avatar variant="parent" />
      </header>

      {missedStage > 0 && (
        <div className="mt-4 rounded-2xl bg-clay-soft p-4">
          <p className="text-[15px] font-semibold text-ink">{childName} is a little worried</p>
          <p className="mt-0.5 text-sm text-[#6E493E]">You haven&apos;t checked in yet today. One tap will put their mind at rest.</p>
        </div>
      )}

      {/* Message from family, with one-tap replies */}
      {latestFromChild && (
        <section className={cn("mt-4 rounded-2xl p-4", unread ? "bg-[#fee0c4]" : "bg-white")}>
          <div className="flex items-start gap-3">
            <Avatar variant="child" className="size-10" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-stone">
                {childName} · {latestFromChild.time}
              </p>
              <p className="mt-0.5 text-[16px] leading-snug font-medium text-ink">{latestFromChild.text}</p>
            </div>
          </div>
          {unread && (
            <div className="mt-3 flex flex-wrap gap-2">
              {REPLIES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => sendMessage("parent", r)}
                  className="rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-ink active:scale-95"
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {quietDay ? (
        <section className="mt-5 rounded-[18px] bg-lilac p-5 text-center">
          <Moon className="mx-auto size-7 text-[#5D3E86]" />
          <p className="mt-2 text-lg font-bold text-ink">Enjoy your quiet day</p>
          <p className="mt-1 text-sm text-[#5D536D]">No check-in needed. {childName} knows all is well.</p>
          <button type="button" onClick={toggleQuietDay} className="mt-4 h-11 rounded-full bg-white px-5 text-sm font-semibold text-ink">
            Check in anyway
          </button>
        </section>
      ) : (
        <section className="mt-5">
          <div className="relative overflow-hidden rounded-[18px] bg-[#fec64d]">
            <CheckInCardArtwork />
            <div className="absolute top-0 left-0 z-10 max-w-[210px] px-4.5 pt-4">
              <h3 className="text-[20px] leading-[1.2] font-bold tracking-tight text-ink">How are you feeling today?</h3>
              <p className="mt-1 text-xs leading-snug font-medium text-[#5B4519]">
                {latestCheckIn ? `You shared at ${latestCheckIn.time}: ${latestCheckIn.detail.toLowerCase()}` : "Tap one. That's all."}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {MOODS.map(({ key, label }) => {
              const on = mood === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMood(key)}
                  aria-pressed={on}
                  className={cn(
                    "flex h-[72px] flex-col items-center justify-center gap-1 rounded-2xl text-[15px] font-semibold transition-all",
                    on ? (key === "not-great" ? "bg-clay text-white" : "bg-ink text-white") : "bg-white text-ink"
                  )}
                >
                  <MoodFaceIcon mood={key} className="size-6" />
                  {label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => (mood === "good" ? finish() : setStep("questions"))}
            className={cn(
              "mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-transform active:scale-[0.98]",
              mood === "not-great" ? "bg-clay text-white" : "bg-sun text-ink"
            )}
          >
            {mood === "good" ? "Send: I'm good" : "Next"} <ArrowRight className="size-4" strokeWidth={2.2} />
          </button>
          {mood === "good" && (
            <button type="button" onClick={() => setStep("questions")} className="mt-2 h-10 w-full text-sm font-semibold text-stone">
              Add sleep, meals or a note
            </button>
          )}
        </section>
      )}

      <section className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setStep("voice")}
          className="flex flex-col items-start gap-2 rounded-2xl bg-blush p-4 text-left transition-transform active:scale-[0.98]"
        >
          <Mic className="size-5 text-clay-deep" />
          <span className="text-[15px] font-semibold text-ink">Voice note</span>
          <span className="text-xs text-[#6B5A53]">Say hello out loud</span>
        </button>
        {!quietDay && (
          <button
            type="button"
            onClick={toggleQuietDay}
            className="flex flex-col items-start gap-2 rounded-2xl bg-lilac p-4 text-left transition-transform active:scale-[0.98]"
          >
            <Moon className="size-5 text-[#6C4298]" />
            <span className="text-[15px] font-semibold text-ink">Quiet day</span>
            <span className="text-xs text-[#5D536D]">No check-in today</span>
          </button>
        )}
      </section>
    </div>
  )
}

function Question({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-2 text-[16px] font-semibold text-ink">{label}</p>
      {children}
    </div>
  )
}

/* ============================================================
 * Family: messages, privacy, who can see what
 * ============================================================ */

function ParentFamily() {
  const { childName, messages, sendMessage, markParentRead, sharing, setSharing, family } = useNearby()
  const [draft, setDraft] = useState("")
  const thread = [...messages].reverse().slice(-6)

  useEffect(() => {
    markParentRead()
  }, [markParentRead])

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">Family</h1>
          <p className="mt-0.5 text-sm font-medium text-stone">Your messages and privacy</p>
        </div>
        <Avatar variant="child" />
      </header>

      <section className="mt-5">
        <SectionTitle>Messages with {childName}</SectionTitle>
        <div className="rounded-2xl bg-white p-3.5">
          {thread.length === 0 ? (
            <p className="py-3 text-center text-sm text-stone">No messages yet.</p>
          ) : (
            <ul className="space-y-2">
              {thread.map((m) => (
                <li key={m.id} className={cn("flex", m.from === "parent" ? "justify-end" : "justify-start")}>
                  <span
                    className={cn(
                      "max-w-[82%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug",
                      m.from === "parent" ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-sun-soft text-ink"
                    )}
                  >
                    {m.text}
                    <span className={cn("mt-0.5 block text-[10.5px]", m.from === "parent" ? "text-white/60" : "text-stone")}>{m.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {REPLIES.map((r) => (
              <Chip key={r} active={false} onClick={() => sendMessage("parent", r)} className="bg-cream text-[13px]">
                {r}
              </Chip>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage("parent", draft)
              setDraft("")
            }}
            className="mt-3 flex gap-2"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, 120))}
              placeholder="Write a message"
              className="h-12 flex-1 rounded-full border border-sand bg-cream px-4 text-[15px] outline-none focus:border-ink"
            />
            <button type="submit" disabled={!draft.trim()} className="h-12 rounded-full bg-sun px-5 text-sm font-semibold text-ink disabled:opacity-40">
              Send
            </button>
          </form>
        </div>
      </section>

      <section className="mt-6">
        <SectionTitle>What {childName} can see</SectionTitle>
        <div className="space-y-2">
          {(Object.keys(SHARE_LABEL) as ShareKey[]).map((k) => (
            <div key={k} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5">
              <span>
                <span className="block text-[15px] font-semibold text-ink">{SHARE_LABEL[k].title}</span>
                <span className="block text-xs text-stone">{sharing[k] ? "Shared with family" : "Only you"}</span>
              </span>
              <Toggle size="lg" on={sharing[k]} onChange={(v) => setSharing(k, v)} label={SHARE_LABEL[k].title} />
            </div>
          ))}
        </div>
        <p className="mt-2 px-1 text-xs leading-relaxed text-stone">
          {childName} gets a note when you change this. Help alerts always go through.
        </p>
      </section>

      <section className="mt-6">
        <SectionTitle>Your family on Nearby</SectionTitle>
        <ul className="space-y-2">
          {[{ name: childName, relation: "Sees everything you share" }, ...family.map((f) => ({ name: f.name, relation: `${f.relation} · ${f.nearby ? "only for emergencies" : "important alerts"}` }))].map(
            (p) => (
              <li key={p.name} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                <span className="grid size-10 place-items-center rounded-full bg-sand text-base font-bold text-espresso">{p.name.slice(0, 1)}</span>
                <span>
                  <span className="block text-[15px] font-semibold text-ink">{p.name}</span>
                  <span className="block text-xs text-stone">{p.relation}</span>
                </span>
              </li>
            )
          )}
        </ul>
      </section>
    </div>
  )
}

/* ============================================================
 * Help / SOS with a cancel window
 * ============================================================ */

const SOS_COUNTDOWN = 5

function ParentHelp() {
  const { raiseSos, addEvent, parentName, childName, family } = useNearby()
  const [calling, setCalling] = useState(false)
  const [sosCall, setSosCall] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [showCard, setShowCard] = useState(false)

  // Accidental presses are common: give a short window to cancel before anyone is alarmed.
  useEffect(() => {
    if (countdown === null) return
    const t = setTimeout(() => {
      if (countdown <= 1) {
        raiseSos()
        setSosCall(true)
        setCountdown(null)
      } else {
        setCountdown(countdown - 1)
      }
    }, 1000)
    return () => clearTimeout(t)
  }, [countdown, raiseSos])

  return (
    <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-5 pt-2 pb-6 text-center">
      <header className="flex w-full items-center justify-between text-left">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-ink">Need help?</h1>
          <p className="mt-0.5 text-sm font-medium text-stone">One tap reaches {childName} right away</p>
        </div>
        <Avatar variant="child" />
      </header>

      <button
        type="button"
        onClick={() => setCountdown(SOS_COUNTDOWN)}
        className="relative mt-7 grid size-52 shrink-0 place-items-center rounded-full bg-clay-soft transition-transform active:scale-95"
      >
        <span className="absolute inset-5 rounded-full bg-[#F7C7BA]" />
        <span className="relative grid size-36 place-items-center rounded-full bg-clay text-white">
          <span className="flex flex-col items-center gap-2">
            <NavPhoneIcon filled className="size-8" />
            <span className="text-[17px] font-semibold">Call for help</span>
          </span>
        </span>
      </button>

      <div className="mt-5 w-full rounded-2xl bg-white p-4 text-left">
        <p className="text-sm font-semibold text-ink">We&apos;ll alert straight away:</p>
        <ul className="mt-2 space-y-1.5 text-[15px] text-ink">
          <li>
            📞 <b>{childName}</b> · call
          </li>
          {family.map((f) => (
            <li key={f.id}>
              💬 <b>{f.name}</b> · {f.relation.toLowerCase()}
              {f.nearby ? ", lives close by" : ""}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => setCalling(true)}
        className="mt-3 flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white text-base font-semibold text-ink transition-transform active:scale-[0.98]"
      >
        <NavPhoneIcon className="size-4.5 text-espresso" /> Just call {childName}
      </button>

      <button
        type="button"
        onClick={() => setShowCard(true)}
        className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-[#fee0c4] p-4 text-left text-sm text-espresso"
      >
        <Info className="size-4.5 shrink-0" />
        <span>
          Press the red button if you fall, feel dizzy or unwell. <b>See my emergency card</b>
        </span>
      </button>

      {countdown !== null && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-clay-deep px-8 text-center text-white">
          <p className="text-lg font-semibold">Calling {childName} in</p>
          <p className="mt-2 text-[96px] leading-none font-bold tabular-nums">{countdown}</p>
          <p className="mt-4 text-base text-white/80">Family will be alerted too.</p>
          <button
            type="button"
            onClick={() => {
              raiseSos()
              setSosCall(true)
              setCountdown(null)
            }}
            className="mt-10 h-14 w-full rounded-full bg-white text-base font-semibold text-clay-deep"
          >
            Call now
          </button>
          <button type="button" onClick={() => setCountdown(null)} className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-white/50 text-base font-semibold">
            <X className="size-5" /> Cancel, I&apos;m okay
          </button>
        </div>
      )}

      {showCard && (
        <Sheet title={`${parentName}'s emergency card`} subtitle="Shown to whoever responds to an alert" onClose={() => setShowCard(false)}>
          <dl className="space-y-3 text-left text-[15px]">
            {[
              ["Blood group", MEDICAL_CARD.bloodGroup],
              ["Conditions", MEDICAL_CARD.conditions],
              ["Medicines", MEDICAL_CARD.medicines],
              ["Doctor", MEDICAL_CARD.doctor],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white px-4 py-3">
                <dt className="text-xs font-bold tracking-wide text-stone uppercase">{k}</dt>
                <dd className="mt-0.5 font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Sheet>
      )}

      {sosCall && <CallOverlay urgent name={childName} avatarVariant="child" subtitle="Calling and alerting family…" onEnd={() => setSosCall(false)} />}
      {calling && (
        <CallOverlay
          name={childName}
          avatarVariant="child"
          onEnd={() => {
            setCalling(false)
            addEvent({ kind: "call", title: `${parentName} called you`, detail: "Call ended" })
          }}
        />
      )}
    </div>
  )
}
