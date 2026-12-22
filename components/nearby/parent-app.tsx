"use client"

import { useEffect, useState } from "react"
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Clock,
  Info,
  Mic,
  Plus,
  Square,
  Sun,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  CapsulePillIcon,
  MoodFaceIcon,
  NavActivityIcon,
  NavHomeIcon,
  NavPhoneIcon,
  NavRoutineIcon,
} from "./icons"
import { CheckInCardArtwork } from "./illustrations"
import {
  ActivityTemplate,
  Avatar,
  BottomNav,
  CallOverlay,
  PastDayBanner,
  RoutineTemplate,
  WeekCalendarStrip,
  WelcomeTemplate,
} from "./shared"
import { MOOD_LABEL, TODAY_DATE_LABEL, TODAY_KEY, type Mood, useNearby } from "./store"

export function ParentApp() {
  const { parentScreen } = useNearby()
  if (parentScreen === "welcome") return <ParentWelcome />
  if (parentScreen === "setup") return <ParentSetup />
  return <ParentTabs />
}

/* ---------------- Onboarding (Parent Side) ---------------- */

function ParentWelcome() {
  const { setParentScreen, childName } = useNearby()
  const who = childName.trim() || "your child"
  return (
    <WelcomeTemplate
      headline={`Let ${who} know you're doing okay, with one tap.`}
      highlights={[
        { label: "One tap each morning to share how you feel", icon: Sun, tone: "bg-sun-soft text-[#A36D08]" },
        { label: "Friendly reminders for tablets & walks", icon: CapsulePillIcon, tone: "bg-moss-soft text-moss" },
        { label: "Send quick voice notes instead of typing", icon: Mic, tone: "bg-blush text-clay-deep" },
        { label: `One button to reach ${who} anytime`, icon: NavPhoneIcon, tone: "bg-clay-soft text-clay-deep" },
      ]}
      onGetStarted={() => setParentScreen("setup")}
    />
  )
}

function ParentSetup() {
  const {
    setParentScreen,
    parentName,
    setParentName,
    childName,
    setChildName,
    reminderTime,
    setReminderTime,
  } = useNearby()
  const [step, setStep] = useState<"prefs" | "ready">("prefs")
  const childPresets = ["Rahul", "Priya", "Son", "Daughter"]
  const parentPresets = ["Mom", "Ma", "Amma", "Nani"]
  const times = ["8:00 AM", "8:30 AM", "9:00 AM"]

  if (step === "ready") {
    return (
      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-12 pb-8">
        <div className="flex-1 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-moss-soft">
            <Check className="size-8 text-moss" strokeWidth={2.5} />
          </span>
          <h2 className="mt-5 text-[23px] font-bold tracking-tight text-ink">
            You&apos;re connected, {parentName}
          </h2>
          <p className="mx-auto mt-2.5 max-w-[265px] text-sm leading-relaxed text-stone">
            Your screen opens straight to your daily check-in. We&apos;ll chime gently at{" "}
            <span className="font-semibold text-ink">{reminderTime}</span> each morning.
          </p>
          <div className="mx-auto mt-7 max-w-[285px] rounded-[16px] bg-white p-4 text-left">
            <div className="flex items-center gap-3">
              <Avatar variant="child" />
              <div>
                <p className="text-xs font-semibold text-ink">{childName}</p>
                <p className="text-[11px] text-stone">Receives your daily check-in &amp; alerts</p>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setParentScreen("home")}
          className="h-12 rounded-full bg-ink text-[15px] font-semibold text-white transition-transform active:scale-[0.98]"
        >
          Go to Today
        </button>
      </div>
    )
  }

  return (
    <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-3 pb-6">
      <button
        type="button"
        onClick={() => setParentScreen("welcome")}
        className="-ml-2 grid size-10 shrink-0 place-items-center rounded-full text-ink hover:bg-sand"
        aria-label="Back"
      >
        <ChevronLeft className="size-5" />
      </button>
      <div className="flex-1">
        <h2 className="mt-2 text-[22px] font-bold tracking-tight text-ink">Set up your check-in</h2>
        <p className="mt-0.5 text-xs text-stone">Choose who stays updated and when we remind you.</p>

        <label className="mt-5 block text-xs font-semibold text-stone">Who is your child?</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {childPresets.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setChildName(c)}
              className={cn(
                "h-8.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
                childName === c ? "bg-ink text-white" : "bg-white text-ink hover:bg-sand"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={childName}
          onChange={(e) => setChildName(e.target.value.slice(0, 16))}
          className="mt-2.5 h-10.5 w-full rounded-xl border border-sand bg-white px-3.5 text-sm font-medium outline-none focus:border-ink"
          placeholder="Child's name"
        />

        <label className="mt-4.5 block text-xs font-semibold text-stone">What should we call you?</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {parentPresets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setParentName(p)}
              className={cn(
                "h-8.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
                parentName === p ? "bg-ink text-white" : "bg-white text-ink hover:bg-sand"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <input
          value={parentName}
          onChange={(e) => setParentName(e.target.value.slice(0, 16))}
          className="mt-2.5 h-10.5 w-full rounded-xl border border-sand bg-white px-3.5 text-sm font-medium outline-none focus:border-ink"
          placeholder="Your name"
        />

        <label className="mt-4.5 block text-xs font-semibold text-stone">Morning reminder chime</label>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {times.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setReminderTime(t)}
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-colors",
                reminderTime === t ? "bg-[#fee0c4] text-espresso" : "bg-white text-stone"
              )}
            >
              <Clock className="size-3.5" />
              {t}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={!parentName.trim() || !childName.trim()}
        onClick={() => setStep("ready")}
        className="mt-5 flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform active:scale-[0.98] disabled:opacity-40"
      >
        Confirm setup <ArrowRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  )
}

/* ---------------- Main Tabs ---------------- */

function ParentTabs() {
  const {
    parentScreen,
    setParentScreen,
    routines,
    events,
    parentName,
    childName,
    selectedDay,
    setSelectedDay,
    reminderEnabled,
    reminderTime,
    toggleReminder,
    toggleRoutine,
    addRoutine,
    addEvent,
    checkIns,
  } = useNearby()

  const [quickOpen, setQuickOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const pendingReminders = routines.filter((r) => !r.done).length

  const handleQuickGood = () => {
    const slot = checkIns.length === 0 ? "Morning check-in" : "Evening check-in"
    addEvent(
      { kind: "checkin", title: slot, detail: MOOD_LABEL.good, mood: "good" },
      `${parentName} checked in: feeling good`
    )
    setQuickOpen(false)
    setParentScreen("home")
  }

  const handleAddRoutine = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    addRoutine(newTitle, "10 min")
    setNewTitle("")
    setQuickOpen(false)
    setParentScreen("routine")
  }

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
            bannerBody={
              reminderEnabled
                ? `Daily gentle chime at ${reminderTime} to keep you on track.`
                : "Never miss your morning routine! Set a reminder to stay on track."
            }
            bannerActionLabel={reminderEnabled ? `${reminderTime} · Change` : "Set Now"}
            onBannerAction={toggleReminder}
            routines={routines}
            interactive
            onToggleRoutine={toggleRoutine}
            onAddRoutine={addRoutine}
            addSheetTitle="Add to daily routine"
            addPlaceholder="e.g. Evening tea & eye drops"
          />
        )}
        {parentScreen === "activity" && (
          <ActivityTemplate
            title="Updates"
            subtitle={`What you shared with ${childName} today`}
            emptyTitle="Nothing shared yet"
            emptyBody="Your check-ins, completed medicines, and voice notes will appear here once sent."
            events={events}
            avatarVariant="parent"
          />
        )}
        {parentScreen === "help" && <ParentHelp />}
      </div>

      <BottomNav
        active={parentScreen}
        onChange={(k) => setParentScreen(k as typeof parentScreen)}
        centerAction={{
          icon: Plus,
          label: "Quick share",
          onClick: () => setQuickOpen(true),
        }}
        items={[
          { key: "home", label: "Today", icon: NavHomeIcon },
          { key: "routine", label: "Routine", icon: NavRoutineIcon, badge: pendingReminders },
          { key: "activity", label: "Updates", icon: NavActivityIcon },
          { key: "help", label: "Help", icon: NavPhoneIcon, tone: "danger" },
        ]}
      />

      {quickOpen && (
        <div className="absolute inset-0 z-30 flex flex-col justify-between bg-cream p-5">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">Quick share with {childName}</h3>
                <p className="text-xs text-stone">Check in or add a routine</p>
              </div>
              <button
                type="button"
                onClick={() => setQuickOpen(false)}
                className="grid size-9 place-items-center rounded-full bg-sand text-ink"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleQuickGood}
                className="flex flex-col items-start gap-2.5 rounded-xl bg-sun-soft p-3.5 text-left"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-sun text-ink">
                  <Sun className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">I&apos;m feeling good</p>
                  <p className="text-[11px] text-stone">Send quick check-in</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleRoutine("meds")
                  setQuickOpen(false)
                }}
                className="flex flex-col items-start gap-2.5 rounded-xl bg-moss-soft p-3.5 text-left"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-moss text-white">
                  <CapsulePillIcon className="size-4.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">Morning meds</p>
                  <p className="text-[11px] text-stone">Mark tablets taken</p>
                </div>
              </button>
            </div>

            <form onSubmit={handleAddRoutine} className="mt-4 rounded-xl bg-white p-3.5">
              <p className="text-xs font-semibold text-ink">Add to daily routine</p>
              <div className="mt-2.5 flex gap-2">
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value.slice(0, 38))}
                  placeholder="e.g. Evening tea & eye drops"
                  className="h-10 flex-1 rounded-xl border border-sand bg-cream px-3 text-xs outline-none focus:border-ink"
                />
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="h-10 rounded-xl bg-espresso px-4 text-xs font-semibold text-white disabled:opacity-40"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

/* ---------------- Today / Check-in (Reference 1) ---------------- */

const MOODS: { key: Mood; label: string }[] = [
  { key: "good", label: "Good" },
  { key: "okay", label: "Okay" },
  { key: "not-great", label: "Not great" },
]

function ParentHome() {
  const {
    addEvent,
    parentName,
    childName,
    checkIns,
    selectedDay,
    setSelectedDay,
    setParentScreen,
    medsTaken,
    toggleRoutine,
    nudgeSent,
    clearNudge,
  } = useNearby()

  const [mood, setMood] = useState<Mood>("good")
  const [sent, setSent] = useState<null | "checkin" | "voice">(null)
  const [recording, setRecording] = useState(false)
  const [secs, setSecs] = useState(0)

  useEffect(() => {
    if (!recording) return
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [recording])

  const send = () => {
    const slot = checkIns.length === 0 ? "Morning check-in" : "Evening check-in"
    addEvent(
      { kind: "checkin", title: slot, detail: MOOD_LABEL[mood], mood },
      mood === "not-great"
        ? `${parentName} isn't feeling great today`
        : `${parentName} checked in: ${MOOD_LABEL[mood].toLowerCase()}`
    )
    setSent("checkin")
  }

  const stopVoice = () => {
    setRecording(false)
    const len = Math.max(secs, 4)
    addEvent(
      { kind: "voice", title: "Voice note", detail: `0:${String(len).padStart(2, "0")}` },
      `${parentName} sent you a voice note`
    )
    setSecs(0)
    setSent("voice")
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-7 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-moss-soft">
          <Check className="size-10 text-moss" strokeWidth={2.5} />
        </span>
        <h1 className="mt-6 text-[24px] leading-tight font-bold tracking-tight text-ink">
          {sent === "voice" ? "Voice note sent" : "Checked in"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-stone">
          {childName} can see this right away.
          {sent === "checkin" && mood === "not-great" && (
            <>
              <br />
              {childName} may give you a call soon.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(null)
            setMood("good")
          }}
          className="mt-8 h-12 rounded-full bg-sun px-8 text-sm font-semibold text-ink transition-transform active:scale-[0.98]"
        >
          Back to Today
        </button>
      </div>
    )
  }

  if (recording) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-7 text-center">
        <span className="relative grid size-28 place-items-center rounded-full bg-blush">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#F7D7CE]" />
          <Mic className="relative size-10 text-clay-deep" strokeWidth={1.8} />
        </span>
        <p className="mt-7 text-xl font-bold text-ink">Listening…</p>
        <p className="mt-1 text-base font-medium text-stone tabular-nums">0:{String(secs).padStart(2, "0")}</p>
        <button
          type="button"
          onClick={stopVoice}
          className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink"
        >
          <Square className="size-4 fill-current" /> Send to {childName}
        </button>
        <button
          type="button"
          onClick={() => {
            setRecording(false)
            setSecs(0)
          }}
          className="mt-4 text-sm font-medium text-stone"
        >
          Cancel
        </button>
      </div>
    )
  }

  const latestCheckIn = checkIns[checkIns.length - 1]
  const ctaLabel = mood === "not-great" ? `Tell ${childName}` : "Check-in"

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] leading-tight font-bold tracking-tight text-ink">
            Hi, {parentName}
          </h1>
          <p className="mt-0.5 text-xs font-medium text-stone">{TODAY_DATE_LABEL}</p>
        </div>
        <Avatar variant="parent" />
      </header>

      <div className="mt-4">
        <WeekCalendarStrip
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          accent="amber"
        />
        <PastDayBanner selectedDay={selectedDay} onBackToToday={() => setSelectedDay(TODAY_KEY)} />
      </div>

      {nudgeSent && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-[#fee0c4] px-4 py-3">
          <p className="text-xs leading-snug font-medium text-espresso">
            {childName} sent a warm hello — let him know how you&apos;re feeling.
          </p>
          <button
            type="button"
            onClick={clearNudge}
            aria-label="Dismiss"
            className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-espresso"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* Today's Check-in Card (Reference 1 Mombo Layout) */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-ink">Today&apos;s Check-in</h2>
          <button
            type="button"
            onClick={() => setParentScreen("routine")}
            className="text-xs font-medium text-stone hover:text-ink"
          >
            See all
          </button>
        </div>

        <div className="relative mt-2.5 overflow-hidden rounded-[18px] bg-[#fec64d]">
          <CheckInCardArtwork />
          <div className="absolute top-0 left-0 z-10 max-w-[196px] px-4.5 pt-4">
            <h3 className="text-[17.5px] leading-[1.2] font-bold tracking-tight text-ink">
              How are you feeling right now?
            </h3>
            <p className="mt-1 text-[11.5px] leading-snug font-medium text-[#5B4519]">
              {latestCheckIn
                ? `Last shared at ${latestCheckIn.time} · ${latestCheckIn.detail}`
                : "Take a breath and choose below."}
            </p>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {MOODS.map(({ key, label }) => {
            const on = mood === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMood(key)}
                aria-pressed={on}
                className={cn(
                  "flex h-10 items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-all",
                  on
                    ? key === "not-great"
                      ? "bg-clay text-white"
                      : "bg-ink text-white"
                    : "bg-white text-stone hover:text-ink"
                )}
              >
                <MoodFaceIcon mood={key} className="size-4" />
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={send}
          className={cn(
            "mt-2.5 flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-transform active:scale-[0.98]",
            mood === "not-great" ? "bg-clay text-white" : "bg-sun text-ink"
          )}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="size-4" strokeWidth={2.2} />
        </button>
      </section>

      {/* Quick Share Pastel Cards */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-ink">Quick Share</h2>
          <button
            type="button"
            onClick={() => setParentScreen("routine")}
            className="text-xs font-medium text-stone hover:text-ink"
          >
            See all
          </button>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRecording(true)}
            className="flex flex-col justify-between rounded-[16px] bg-blush p-3.5 text-left transition-transform active:scale-[0.98]"
          >
            <div>
              <p className="text-[13.5px] font-bold text-ink">Voice note</p>
              <p className="mt-1 text-[11.5px] leading-snug text-[#6B5A53]">
                Say hello to {childName} out loud?
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11px] text-stone">Today</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-clay-deep">
                Voice
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => toggleRoutine("meds")}
            className="flex flex-col justify-between rounded-[16px] bg-lilac p-3.5 text-left transition-transform active:scale-[0.98]"
          >
            <div>
              <p className="text-[13.5px] font-bold text-ink">Morning meds</p>
              <p className="mt-1 text-[11.5px] leading-snug text-[#5D536D]">
                {medsTaken ? `Taken at ${medsTaken.time}` : "After breakfast tablets"}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11px] text-[#6B5E80]">
                {medsTaken ? "Done" : "Today"}
              </span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold",
                  medsTaken ? "bg-moss-soft text-moss" : "bg-white text-[#6D47A1]"
                )}
              >
                {medsTaken ? "Taken" : "Routine"}
              </span>
            </div>
          </button>
        </div>
      </section>
    </div>
  )
}

/* ---------------- Help / SOS ---------------- */

function ParentHelp() {
  const { raiseSos, addEvent, parentName, childName } = useNearby()
  const [calling, setCalling] = useState(false)
  const [sosCall, setSosCall] = useState(false)

  return (
    <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-5 pt-2 pb-6 text-center">
      <header className="flex w-full items-center justify-between text-left">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Need help?</h1>
          <p className="mt-0.5 text-xs font-medium text-stone">One tap reaches {childName} right away</p>
        </div>
        <Avatar variant="parent" />
      </header>

      <button
        type="button"
        onClick={() => {
          raiseSos()
          setSosCall(true)
        }}
        className="relative mt-8 grid size-52 shrink-0 place-items-center rounded-full bg-clay-soft transition-transform active:scale-95"
      >
        <span className="absolute inset-5 rounded-full bg-[#F7C7BA]" />
        <span className="relative grid size-36 place-items-center rounded-full bg-clay text-white">
          <span className="flex flex-col items-center gap-2">
            <NavPhoneIcon filled className="size-8" />
            <span className="text-[15.5px] font-semibold">Call for help</span>
          </span>
        </span>
      </button>

      <p className="mt-6 text-[17px] leading-snug font-semibold text-ink">
        We&apos;ll call {childName} and
        <br />
        alert the family right away.
      </p>

      <button
        type="button"
        onClick={() => setCalling(true)}
        className="mt-5 flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white text-[14.5px] font-semibold text-ink transition-transform active:scale-[0.98]"
      >
        <NavPhoneIcon className="size-4.5 text-espresso" /> Just call {childName}
      </button>

      <p className="mt-auto flex items-start gap-2.5 rounded-[14px] bg-[#fee0c4] p-4 text-left text-xs leading-relaxed text-espresso">
        <Info className="mt-0.5 size-4 shrink-0" />
        Press the red button anytime you fall, feel dizzy, or need urgent support.
      </p>

      {sosCall && (
        <CallOverlay
          urgent
          name={childName}
          avatarVariant="child"
          subtitle="Calling and alerting family…"
          onEnd={() => setSosCall(false)}
        />
      )}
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
