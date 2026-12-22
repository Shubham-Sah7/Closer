"use client"

import { useState, type ComponentType } from "react"
import {
  ArrowRight,
  Bell,
  Check,
  ChevronLeft,
  CircleAlert,
  Info,
  Pause,
  Play,
  Plus,
  Send,
  Sun,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  CapsulePillIcon,
  FootstepsIcon,
  NavActivityIcon,
  NavHomeIcon,
  NavPhoneIcon,
  NavRoutineIcon,
} from "./icons"
import { CheckInCardArtwork, ReminderBellArtwork } from "./illustrations"
import {
  ActivityTemplate,
  Avatar,
  BottomNav,
  CallOverlay,
  PastDayBanner,
  RoutineTemplate,
  RoutineTimeline,
  WeekCalendarStrip,
  WelcomeTemplate,
} from "./shared"
import { TODAY_DATE_LABEL, TODAY_KEY, useNearby } from "./store"

export function ChildApp() {
  const { childScreen } = useNearby()
  if (childScreen === "welcome") return <ChildWelcome />
  if (childScreen === "setup") return <ChildSetup />
  return <ChildTabs />
}

/* ---------------- Onboarding (Child Side) ---------------- */

function ChildWelcome() {
  const { setChildScreen } = useNearby()
  return (
    <WelcomeTemplate
      headline="Know your parents are okay, without calling every hour."
      highlights={[
        { label: "A one-tap daily check-in for them", icon: Sun, tone: "bg-sun-soft text-[#A36D08]" },
        { label: "Medication & routine streaks", icon: CapsulePillIcon, tone: "bg-moss-soft text-moss" },
        { label: "Gentle alerts if something is off", icon: Bell, tone: "bg-peach text-espresso" },
        { label: "One button for urgent help", icon: NavPhoneIcon, tone: "bg-clay-soft text-clay-deep" },
      ]}
      onGetStarted={() => setChildScreen("setup")}
    />
  )
}

function ChildSetup() {
  const { setChildScreen, parentName, setParentName, childName } = useNearby()
  const [step, setStep] = useState<"who" | "sent">("who")
  const [phone, setPhone] = useState("98765 43210")
  const presets = ["Mom", "Ma", "Amma", "Nani"]

  if (step === "sent") {
    return (
      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-12 pb-8">
        <div className="flex-1 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-moss-soft">
            <Check className="size-8 text-moss" strokeWidth={2.5} />
          </span>
          <h2 className="mt-5 text-[23px] font-bold tracking-tight text-ink">Invite sent to {parentName}</h2>
          <p className="mx-auto mt-2.5 max-w-[265px] text-sm leading-relaxed text-stone">
            They get a text with a link. Their screen opens straight to a calm &ldquo;How are you feeling?&rdquo; card.
          </p>
          <div className="mx-auto mt-7 max-w-[285px] rounded-[16px] bg-white p-4 text-left">
            <p className="text-[11px] font-semibold text-stone">SMS to +91 {phone}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink">
              Hi {parentName}, it&apos;s {childName}. I&apos;ve set up Nearby so I can see you&apos;re okay each day.
              Tap here: <span className="font-semibold text-apricot">nearby.app/j/4kq2</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setChildScreen("home")}
          className="h-12 rounded-full bg-ink text-[15px] font-semibold text-white transition-transform active:scale-[0.98]"
        >
          Go to Home
        </button>
      </div>
    )
  }

  return (
    <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-3 pb-8">
      <button
        type="button"
        onClick={() => setChildScreen("welcome")}
        className="-ml-2 grid size-10 place-items-center rounded-full text-ink hover:bg-sand"
        aria-label="Back"
      >
        <ChevronLeft className="size-5" />
      </button>
      <div className="flex-1">
        <h2 className="mt-3 text-[23px] font-bold tracking-tight text-ink">Who are you looking after?</h2>
        <p className="mt-1 text-xs text-stone">We&apos;ll personalize their daily greeting for you.</p>

        <label className="mt-7 block text-xs font-semibold text-stone">What do you call them?</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setParentName(p)}
              className={cn(
                "h-9 rounded-full px-4 text-xs font-semibold transition-colors",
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
          className="mt-3 h-11 w-full rounded-xl border border-sand bg-white px-3.5 text-sm font-medium outline-none focus:border-ink"
          placeholder="Name"
        />

        <label className="mt-6 block text-xs font-semibold text-stone">Their phone number</label>
        <div className="mt-2 flex h-11 items-center rounded-xl border border-sand bg-white px-3.5 focus-within:border-ink">
          <span className="mr-2 text-sm font-medium text-stone">+91</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
            inputMode="tel"
            className="h-full flex-1 bg-transparent text-sm font-medium outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        disabled={!parentName.trim() || phone.replace(/\s/g, "").length < 10}
        onClick={() => setStep("sent")}
        className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform active:scale-[0.98] disabled:opacity-40"
      >
        Send invite <ArrowRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  )
}

/* ---------------- Main Tabs ---------------- */

function ChildTabs() {
  const {
    childScreen,
    setChildScreen,
    unread,
    markRead,
    parentName,
    childName,
    addEvent,
    sendNudge,
    nudgeSent,
    addRoutine,
    routines,
    events,
    selectedDay,
    setSelectedDay,
    reminderEnabled,
    reminderTime,
    sosActive,
  } = useNearby()

  const [calling, setCalling] = useState(false)
  const [quickOpen, setQuickOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")

  const startCall = () => {
    setQuickOpen(false)
    setCalling(true)
  }

  const endCall = () => {
    setCalling(false)
    addEvent({ kind: "call", title: `You called ${parentName}`, detail: "Call ended" })
  }

  const handleAddRoutine = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    addRoutine(newTitle, "10 min")
    setNewTitle("")
    setQuickOpen(false)
    setChildScreen("routine")
  }

  const doneCount = routines.filter((r) => r.done).length

  return (
    <>
      <div className="relative flex min-h-0 flex-1 flex-col">
        {childScreen === "home" && <ChildHome onCall={startCall} />}
        {childScreen === "routine" && (
          <RoutineTemplate
            greeting={`Hi, ${childName}`}
            avatarVariant="parent"
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            bannerTitle={`${parentName}'s morning routine`}
            bannerBody={
              reminderEnabled
                ? `Gentle chime set at ${reminderTime} · ${doneCount} of ${routines.length} completed.`
                : `${doneCount} of ${routines.length} routines completed today.`
            }
            bannerActionLabel={nudgeSent ? "Hello sent" : "Send hello"}
            onBannerAction={sendNudge}
            routines={routines}
            interactive={false}
            onAddRoutine={addRoutine}
            addSheetTitle={`Add routine for ${parentName}`}
            addPlaceholder="e.g. Evening blood pressure check"
          />
        )}
        {childScreen === "activity" && (
          <ActivityTemplate
            title="Activity"
            subtitle={`What ${parentName} shared today`}
            emptyTitle="Quiet morning so far"
            emptyBody="You'll see check-ins, routine streaks, and voice notes here as they happen."
            events={events}
            avatarVariant="parent"
          />
        )}
        {childScreen === "help" && <ChildCare onCall={startCall} />}
      </div>

      <BottomNav
        active={childScreen}
        onChange={(k) => {
          if (k === "activity") markRead()
          setChildScreen(k as typeof childScreen)
        }}
        centerAction={{
          icon: Plus,
          label: "Quick actions",
          onClick: () => setQuickOpen(true),
        }}
        items={[
          { key: "home", label: "Home", icon: NavHomeIcon },
          { key: "routine", label: "Routine", icon: NavRoutineIcon },
          { key: "activity", label: "Activity", icon: NavActivityIcon, badge: unread },
          { key: "help", label: "Care", icon: NavPhoneIcon, tone: sosActive ? "danger" : undefined },
        ]}
      />

      {quickOpen && (
        <div className="absolute inset-0 z-30 flex flex-col justify-between bg-cream p-5">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">Care actions for {parentName}</h3>
                <p className="text-xs text-stone">Call, send hello, or add a routine</p>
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
                onClick={startCall}
                className="flex flex-col items-start gap-2.5 rounded-xl bg-sun-soft p-3.5 text-left"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-sun text-ink">
                  <NavPhoneIcon className="size-4.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">Call {parentName}</p>
                  <p className="text-[11px] text-stone">Direct voice call</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  sendNudge()
                  setQuickOpen(false)
                }}
                className="flex flex-col items-start gap-2.5 rounded-xl bg-[#fee0c4] p-3.5 text-left"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-espresso text-white">
                  <Send className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">{nudgeSent ? "Hello sent" : "Send hello"}</p>
                  <p className="text-[11px] text-[#6E5644]">Shows on {parentName}&apos;s phone</p>
                </div>
              </button>
            </div>

            <form onSubmit={handleAddRoutine} className="mt-4 rounded-xl bg-white p-3.5">
              <p className="text-xs font-semibold text-ink">Add to {parentName}&apos;s daily routine</p>
              <div className="mt-2.5 flex gap-2">
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value.slice(0, 38))}
                  placeholder="e.g. Evening blood pressure check"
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

      {calling && <CallOverlay name={parentName} avatarVariant="parent" onEnd={endCall} />}
    </>
  )
}

function useStatus() {
  const { sosActive, checkIns, parentName } = useNearby()
  const last = checkIns[checkIns.length - 1]
  if (sosActive)
    return {
      tone: "danger" as const,
      title: `${parentName} asked for help`,
      sub: "Emergency call started just now",
    }
  if (!last)
    return {
      tone: "waiting" as const,
      title: `No check-in from ${parentName} yet`,
      sub: "Usually checks in around 8:30 AM",
    }
  if (last.mood === "not-great")
    return {
      tone: "warn" as const,
      title: `${parentName} isn't feeling great`,
      sub: `Checked in at ${last.time}`,
    }
  return {
    tone: "ok" as const,
    mood: last.mood ?? "good",
    title: last.mood === "okay" ? `${parentName} is doing okay` : `${parentName} is doing well`,
    sub: `Checked in at ${last.time} · ${last.detail}`,
  }
}

/* ---------------- Home Dashboard (Reference 1) ---------------- */

function ChildHome({ onCall }: { onCall: () => void }) {
  const {
    parentName,
    childName,
    checkIns,
    routines,
    medsTaken,
    walkDone,
    sosActive,
    resolveSos,
    setChildScreen,
    markRead,
    events,
    selectedDay,
    setSelectedDay,
    nudgeSent,
    sendNudge,
  } = useNearby()

  const status = useStatus()
  const voice = events.find((e) => e.kind === "voice")
  const [playingVoice, setPlayingVoice] = useState(false)

  const moodBadge = checkIns.length
    ? checkIns[checkIns.length - 1].detail.replace("Feeling ", "").replace("Not feeling great", "Low")
    : "Waiting"

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] leading-tight font-bold tracking-tight text-ink">
            Hi, {childName}
          </h1>
          <p className="mt-0.5 text-xs font-medium text-stone">
            Looking after {parentName} · {TODAY_DATE_LABEL}
          </p>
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

      {/* Hero Status Card */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-ink">Today&apos;s Check-in</h2>
          <button
            type="button"
            onClick={() => setChildScreen("routine")}
            className="text-xs font-medium text-stone hover:text-ink"
          >
            See all
          </button>
        </div>

        <div className="mt-2.5">
          {status.tone === "ok" ? (
            <>
              <div className="relative overflow-hidden rounded-[18px] bg-[#fec64d]">
                <CheckInCardArtwork />
                <div className="absolute top-0 left-0 z-10 max-w-[196px] px-4.5 pt-4">
                  <h3 className="text-[17.5px] leading-[1.2] font-bold tracking-tight text-ink">
                    {status.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-snug font-medium text-[#5B4519]">
                    {status.sub}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCall}
                className="mt-2.5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform active:scale-[0.98]"
              >
                <span>Call {parentName}</span>
                <ArrowRight className="size-4" strokeWidth={2.2} />
              </button>
            </>
          ) : status.tone === "waiting" ? (
            <div className="flex items-center justify-between gap-2 rounded-[18px] bg-[#fee0c4] px-4.5 py-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-[15.5px] leading-snug font-bold text-ink">{status.title}</h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#6E5644]">{status.sub}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={sendNudge}
                    className="rounded-full bg-espresso px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition-transform active:scale-95"
                  >
                    {nudgeSent ? "Hello sent" : "Send hello"}
                  </button>
                  <button
                    type="button"
                    onClick={onCall}
                    className="rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-semibold text-ink"
                  >
                    Call {parentName}
                  </button>
                </div>
              </div>
              <ReminderBellArtwork />
            </div>
          ) : (
            <div
              className={cn(
                "rounded-[18px] p-4.5",
                status.tone === "danger" ? "bg-clay-deep text-white" : "bg-clay-soft text-ink"
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full",
                    status.tone === "danger" ? "bg-white text-clay-deep" : "bg-clay text-white"
                  )}
                >
                  {status.tone === "danger" ? (
                    <NavPhoneIcon filled className="size-4.5" />
                  ) : (
                    <CircleAlert className="size-4.5" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[15.5px] leading-snug font-bold">{status.title}</p>
                  <p className={cn("text-xs", status.tone === "danger" ? "text-[#FBE3DC]" : "text-[#6E493E]")}>
                    {status.sub}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={onCall}
                  className={cn(
                    "flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-xs font-semibold",
                    status.tone === "danger" ? "bg-white text-clay-deep" : "bg-clay text-white"
                  )}
                >
                  <NavPhoneIcon className="size-4" /> Call {parentName}
                </button>
                {sosActive && (
                  <button
                    type="button"
                    onClick={resolveSos}
                    className="h-11 rounded-full bg-[#8D2D19] px-4 text-xs font-semibold text-white"
                  >
                    I&apos;m on it
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick Care Cards */}
      <section className="mt-4 grid grid-cols-3 gap-2.5">
        <QuickCareCard
          icon={CapsulePillIcon}
          label="Meds"
          badge={medsTaken ? "Taken" : "Pending"}
          tone={medsTaken ? "bg-moss-soft" : "bg-white"}
          iconTone="bg-[#E6F1D5] text-moss"
          badgeTone={medsTaken ? "bg-white text-moss" : "bg-sand text-ink"}
        />
        <QuickCareCard
          icon={FootstepsIcon}
          label="Walk"
          badge={walkDone ? "Done" : "Pending"}
          tone={walkDone ? "bg-lilac" : "bg-white"}
          iconTone="bg-[#F2E3FA] text-[#7D4EAA]"
          badgeTone={walkDone ? "bg-white text-[#6C4298]" : "bg-sand text-ink"}
        />
        <QuickCareCard
          icon={Sun}
          label="Mood"
          badge={moodBadge}
          tone={checkIns.length ? (moodBadge === "Low" ? "bg-clay-soft" : "bg-blush") : "bg-white"}
          iconTone="bg-[#FFF1C9] text-[#B57B14]"
          badgeTone="bg-white text-ink"
        />
      </section>

      {voice && (
        <section className="mt-3 flex items-center gap-3 rounded-[14px] bg-white p-3.5">
          <button
            type="button"
            onClick={() => setPlayingVoice((p) => !p)}
            aria-label={playingVoice ? "Pause voice note" : "Play voice note"}
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-blush text-clay-deep transition-transform active:scale-95"
          >
            {playingVoice ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-ink">Voice note from {parentName}</p>
            <p className="text-[11px] text-stone">
              {voice.detail} · {voice.time}
            </p>
          </div>
          <Waveform active={playingVoice} />
        </section>
      )}

      <section className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-ink">Today&apos;s routine</h2>
          <button
            type="button"
            onClick={() => {
              markRead()
              setChildScreen("activity")
            }}
            className="text-xs font-medium text-stone hover:text-ink"
          >
            See all
          </button>
        </div>
        <RoutineTimeline items={routines} />
      </section>
    </div>
  )
}

/* ---------------- Care & Call Screen (Mirrors Parent Help) ---------------- */

function ChildCare({ onCall }: { onCall: () => void }) {
  const { parentName, sosActive, resolveSos, sendNudge, nudgeSent } = useNearby()

  return (
    <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-5 pt-2 pb-6 text-center">
      <header className="flex w-full items-center justify-between text-left">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Care &amp; Call</h1>
          <p className="mt-0.5 text-xs font-medium text-stone">Direct reach to {parentName}</p>
        </div>
        <Avatar variant="parent" />
      </header>

      <button
        type="button"
        onClick={onCall}
        className={cn(
          "relative mt-8 grid size-52 shrink-0 place-items-center rounded-full transition-transform active:scale-95",
          sosActive ? "bg-clay-soft" : "bg-sun-soft"
        )}
      >
        <span className={cn("absolute inset-5 rounded-full", sosActive ? "bg-[#F7C7BA]" : "bg-[#FFE29C]")} />
        <span
          className={cn(
            "relative grid size-36 place-items-center rounded-full",
            sosActive ? "bg-clay text-white" : "bg-sun text-ink"
          )}
        >
          <span className="flex flex-col items-center gap-2">
            <NavPhoneIcon filled className="size-8" />
            <span className="text-[15.5px] font-semibold">
              {sosActive ? `Respond to ${parentName}` : `Call ${parentName}`}
            </span>
          </span>
        </span>
      </button>

      <p className="mt-6 text-[17px] leading-snug font-semibold text-ink">
        {sosActive ? (
          <>
            {parentName} pressed Help.
            <br />
            Call straight away or mark handled.
          </>
        ) : (
          <>
            Say hello anytime or send a
            <br />
            gentle check-in reminder.
          </>
        )}
      </p>

      {sosActive ? (
        <button
          type="button"
          onClick={resolveSos}
          className="mt-5 flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white text-[14.5px] font-semibold text-clay-deep"
        >
          <Check className="size-4" /> Mark as handled
        </button>
      ) : (
        <button
          type="button"
          onClick={sendNudge}
          className="mt-5 flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white text-[14.5px] font-semibold text-ink transition-transform active:scale-[0.98]"
        >
          <Send className="size-4 text-espresso" />
          {nudgeSent ? `Hello sent to ${parentName}` : `Send hello to ${parentName}`}
        </button>
      )}

      <p className="mt-auto flex items-start gap-2.5 rounded-[14px] bg-[#fee0c4] p-4 text-left text-xs leading-relaxed text-espresso">
        <Info className="mt-0.5 size-4 shrink-0" />
        If {parentName} taps Call for help, you&apos;ll get an immediate alert and full-screen call prompt.
      </p>
    </div>
  )
}

function QuickCareCard({
  icon: Icon,
  label,
  badge,
  tone,
  iconTone,
  badgeTone,
}: {
  icon: ComponentType<{ className?: string }>
  label: string
  badge: string
  tone: string
  iconTone: string
  badgeTone: string
}) {
  return (
    <div className={cn("flex flex-col justify-between rounded-[14px] p-3", tone)}>
      <span className={cn("grid size-8 place-items-center rounded-xl", iconTone)}>
        <Icon className="size-4.5" />
      </span>
      <div className="mt-3">
        <p className="text-xs font-bold text-ink">{label}</p>
        <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold", badgeTone)}>
          {badge}
        </span>
      </div>
    </div>
  )
}

function Waveform({ active }: { active: boolean }) {
  const bars = [7, 13, 9, 17, 11, 8, 15, 10, 6, 13, 9]
  return (
    <span className="flex h-6 items-center gap-[3px]" aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          className={cn("w-[3px] rounded-full transition-all", active ? "animate-pulse bg-apricot" : "bg-[#E7A694]")}
          style={{ height: h }}
        />
      ))}
    </span>
  )
}
