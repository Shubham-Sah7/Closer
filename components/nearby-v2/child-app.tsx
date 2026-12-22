"use client"

import { useState, type ComponentType } from "react"
import {
  ArrowRight,
  Bed,
  Bell,
  Check,
  ChevronLeft,
  CircleAlert,
  EyeOff,
  HeartPulse,
  Lock,
  MapPin,
  MessageCircle,
  Moon,
  Pause,
  PhoneCall,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Smartphone,
  Sun,
  TrendingUp,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Chip, SectionTitle, Sheet } from "./bits"
import { CapsulePillIcon, NavActivityIcon, NavHomeIcon, NavPhoneIcon, NavRoutineIcon } from "./icons"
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
  describeAnswers,
} from "./shared"
import {
  MEDICAL_CARD,
  MISSED_STAGES,
  SHARE_LABEL,
  TODAY_DATE_LABEL,
  TODAY_KEY,
  type CheckInMethod,
  type FamilyMember,
  type ShareKey,
  useNearby,
} from "./store"

function FamilyNavIcon({ className }: { filled?: boolean; className?: string }) {
  return <Users className={className} strokeWidth={1.8} />
}

export function ChildApp() {
  const { childScreen } = useNearby()
  if (childScreen === "welcome") return <ChildWelcome />
  if (childScreen === "setup") return <ChildSetup />
  return <ChildTabs />
}

/* ============================================================
 * Onboarding: welcome → who + how they check in → privacy → invite sent
 * ============================================================ */

function ChildWelcome() {
  const { setChildScreen } = useNearby()
  return (
    <WelcomeTemplate
      headline="Know your parents are okay, without calling every hour."
      highlights={[
        { label: "A one-tap daily check-in for them", icon: Sun, tone: "bg-sun-soft text-[#A36D08]" },
        { label: "An alert, and a plan, if they go quiet", icon: Bell, tone: "bg-peach text-espresso" },
        { label: "Works by SMS, no smartphone needed", icon: MessageCircle, tone: "bg-lilac text-[#6C4298]" },
        { label: "Family and neighbours share the load", icon: Users, tone: "bg-moss-soft text-moss" },
      ]}
      onGetStarted={() => setChildScreen("setup")}
    />
  )
}

const METHODS: { key: CheckInMethod; title: string; body: string; icon: ComponentType<{ className?: string }> }[] = [
  { key: "app", title: "Nearby app", body: "Smartphone. One big tap each morning.", icon: Smartphone },
  { key: "sms", title: "SMS reply", body: "Any phone. Reply 1, 2 or 3 to a text.", icon: MessageCircle },
  { key: "call", title: "Automatic call", body: "Landline too. Press 1 if all is well.", icon: PhoneCall },
]

function ChildSetup() {
  const { setChildScreen, parentName, setParentName, childName, checkInMethod, setCheckInMethod, reminderTime, setReminderTime } =
    useNearby()
  const [step, setStep] = useState<"who" | "privacy" | "sent">("who")
  const [phone, setPhone] = useState("98765 43210")
  const presets = ["Mom", "Dad", "Ma", "Papa"]
  const stepIdx = step === "who" ? 0 : step === "privacy" ? 1 : 2

  const smsBody =
    checkInMethod === "app"
      ? `Hi ${parentName}, it's ${childName}. I've set up Nearby so I can see you're okay each day without calling all the time. Tap to join: nearby.app/j/4kq2`
      : checkInMethod === "sms"
        ? `Hi ${parentName}, it's ${childName}. Each morning you'll get a text. Just reply 1 if you're good, 2 if okay, 3 if not well. Reply YES to start.`
        : `Hi ${parentName}, it's ${childName}. Each morning Nearby will ring you once. Press 1 if you're fine. Reply YES to start.`

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-3 px-6 pt-2">
        <button
          type="button"
          onClick={() => (step === "who" ? setChildScreen("welcome") : setStep(step === "sent" ? "privacy" : "who"))}
          className="-ml-2 grid size-10 place-items-center rounded-full text-ink hover:bg-sand"
          aria-label="Back"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex flex-1 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= stepIdx ? "bg-ink" : "bg-sand")} />
          ))}
        </div>
      </div>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-6 pt-4 pb-4">
        {step === "who" && (
          <>
            <h2 className="text-[23px] font-bold tracking-tight text-ink">Who are you looking after?</h2>
            <p className="mt-1 text-xs text-stone">We use this name in their daily greeting.</p>

            <p className="mt-6 text-xs font-semibold text-stone">What do you call them?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {presets.map((p) => (
                <Chip key={p} active={parentName === p} onClick={() => setParentName(p)}>
                  {p}
                </Chip>
              ))}
            </div>
            <input
              value={parentName}
              onChange={(e) => setParentName(e.target.value.slice(0, 16))}
              className="mt-3 h-11 w-full rounded-xl border border-sand bg-white px-3.5 text-sm font-medium outline-none focus:border-ink"
              placeholder="Name"
            />

            <p className="mt-5 text-xs font-semibold text-stone">Their phone number</p>
            <div className="mt-2 flex h-11 items-center rounded-xl border border-sand bg-white px-3.5 focus-within:border-ink">
              <span className="mr-2 text-sm font-medium text-stone">+91</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
                inputMode="tel"
                className="h-full flex-1 bg-transparent text-sm font-medium outline-none"
              />
            </div>

            <p className="mt-5 text-xs font-semibold text-stone">How will they check in?</p>
            <div className="mt-2 space-y-2">
              {METHODS.map(({ key, title, body, icon: Icon }) => {
                const on = checkInMethod === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCheckInMethod(key)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border-2 bg-white p-3 text-left transition-colors",
                      on ? "border-ink" : "border-transparent"
                    )}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sun-soft text-[#A36D08]">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold text-ink">{title}</span>
                      <span className="block text-[11.5px] text-stone">{body}</span>
                    </span>
                    <span className={cn("grid size-5 place-items-center rounded-full border-2", on ? "border-ink bg-ink text-white" : "border-sand")}>
                      {on && <Check className="size-3" strokeWidth={3} />}
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {step === "privacy" && (
          <>
            <h2 className="text-[23px] font-bold tracking-tight text-ink">{parentName} stays in control</h2>
            <p className="mt-1 text-xs leading-relaxed text-stone">
              This only works if {parentName} is comfortable with it. Here&apos;s what you&apos;re asking to see. They can
              switch any of it off.
            </p>
            <div className="mt-5 rounded-2xl bg-white p-1.5">
              {(Object.keys(SHARE_LABEL) as ShareKey[]).map((k) => (
                <div key={k} className="flex items-center gap-3 px-3 py-2.5">
                  <span className="grid size-6 place-items-center rounded-full bg-moss-soft text-moss">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-ink">{SHARE_LABEL[k].title}</span>
                    <span className="block text-[11.5px] text-stone">{SHARE_LABEL[k].body}</span>
                  </span>
                </div>
              ))}
            </div>
            <ul className="mt-4 space-y-2 text-[12.5px] text-ink">
              <li className="flex items-start gap-2.5">
                <EyeOff className="mt-0.5 size-4 shrink-0 text-stone" /> {parentName} sees exactly what you see.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-stone" /> No location tracking, no camera, no microphone.
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 size-4 shrink-0 text-stone" /> Only the family you invite can see updates.
              </li>
            </ul>
            <p className="mt-5 text-xs font-semibold text-stone">Ask how they are at</p>
            <div className="mt-2 flex gap-2">
              {["8:00 AM", "8:30 AM", "9:00 AM"].map((t) => (
                <Chip key={t} active={reminderTime === t} onClick={() => setReminderTime(t)}>
                  {t}
                </Chip>
              ))}
            </div>
            <p className="mt-3 rounded-xl bg-white/70 p-3 text-[11.5px] leading-relaxed text-stone">
              No answer by <b className="text-ink">10:00 AM</b>? Nearby calls {parentName} once, then tells you and the
              family, and you can ask a neighbour to knock.
            </p>
          </>
        )}

        {step === "sent" && (
          <>
            <h2 className="text-[23px] font-bold tracking-tight text-ink">Invite sent to {parentName}</h2>
            <p className="mt-1 text-xs text-stone">Sent from your number so they know it&apos;s really you.</p>
            <div className="mt-5 rounded-2xl bg-[#EDE6DC] p-4">
              <p className="text-center text-[10.5px] font-semibold text-stone">To +91 {phone}</p>
              <div className="mt-3 ml-auto max-w-[88%] rounded-[18px] rounded-br-md bg-[#2F7BF6] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white">
                {smsBody}
              </div>
              <p className="mt-1.5 text-right text-[10px] font-semibold text-stone">Delivered</p>
            </div>
            <p className="mt-5 rounded-xl bg-sun-soft p-3 text-xs leading-relaxed text-[#6E5644]">
              Tip: call {parentName} now and set it up together. It takes two minutes and they&apos;re far more likely to
              keep using it. Switch to <b>{parentName}&apos;s phone</b> above to see their side.
            </p>
          </>
        )}
      </div>

      <div className="px-6 pt-2 pb-7">
        <button
          type="button"
          disabled={step === "who" && (!parentName.trim() || phone.replace(/\s/g, "").length < 10)}
          onClick={() => (step === "who" ? setStep("privacy") : step === "privacy" ? setStep("sent") : setChildScreen("home"))}
          className={cn(
            "flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-transform active:scale-[0.98] disabled:opacity-40",
            step === "sent" ? "bg-ink text-white" : "bg-sun text-ink"
          )}
        >
          {step === "who" ? "Continue" : step === "privacy" ? "Send invite" : "Go to Home"}
          {step !== "sent" && <ArrowRight className="size-4" strokeWidth={2.2} />}
        </button>
      </div>
    </div>
  )
}

/* ============================================================
 * Main tabs
 * ============================================================ */

function ChildTabs() {
  const {
    childScreen,
    setChildScreen,
    unread,
    markRead,
    parentName,
    childName,
    addEvent,
    sendMessage,
    addRoutine,
    routines,
    events,
    selectedDay,
    setSelectedDay,
    reminderTime,
    sosActive,
    missedStage,
    sharing,
    nudgeSent,
  } = useNearby()

  const [calling, setCalling] = useState<string | null>(null)
  const [quickOpen, setQuickOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")

  const startCall = (name = parentName) => {
    setQuickOpen(false)
    setCalling(name)
  }
  const endCall = () => {
    addEvent({ kind: "call", title: `You called ${calling}`, detail: "Call ended", by: "child" })
    setCalling(null)
  }

  const doneCount = routines.filter((r) => r.done).length
  // What the parent chose to keep private never reaches the child's feed.
  const visibleEvents = events.filter((e) => {
    if (e.by !== "parent") return true
    if ((e.kind === "meds" || e.kind === "walk" || e.kind === "routine") && !sharing.routine) return false
    if (e.kind === "voice" && !sharing.notes) return false
    return true
  })
  const shownEvents = visibleEvents.map((e) =>
    e.kind === "checkin"
      ? {
          ...e,
          detail: sharing.mood ? e.detail : "Checked in",
          answers: sharing.health ? e.answers : undefined,
          note: sharing.notes ? e.note : undefined,
        }
      : e
  )

  return (
    <>
      <div className="relative flex min-h-0 flex-1 flex-col">
        {childScreen === "home" && <ChildHome onCall={startCall} />}
        {childScreen === "routine" &&
          (sharing.routine ? (
            <RoutineTemplate
              greeting={`Hi, ${childName}`}
              avatarVariant="parent"
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
              bannerTitle={`${parentName}'s routine`}
              bannerBody={`Reminder chime at ${reminderTime} · ${doneCount} of ${routines.length} done today.`}
              bannerActionLabel={nudgeSent ? "Hello sent" : "Send hello"}
              onBannerAction={() => sendMessage("child", "Thinking of you. Don't forget your walk!")}
              routines={routines}
              interactive={false}
              onAddRoutine={addRoutine}
              addSheetTitle={`Add a reminder for ${parentName}`}
              addPlaceholder="e.g. Evening BP tablet"
            />
          ) : (
            <PrivateScreen text={`${parentName} keeps medicines and routine private.`} />
          ))}
        {childScreen === "activity" && (
          <ActivityTemplate
            title="Activity"
            subtitle={`Everything from ${parentName} today`}
            emptyTitle="Quiet so far"
            emptyBody="Check-ins, medicines and messages show up here as they happen."
            events={shownEvents}
            avatarVariant="parent"
          />
        )}
        {childScreen === "help" && <ChildFamily onCall={startCall} />}
      </div>

      <BottomNav
        active={childScreen}
        onChange={(k) => {
          if (k === "activity") markRead()
          setChildScreen(k as typeof childScreen)
        }}
        centerAction={{ icon: Plus, label: "Quick actions", onClick: () => setQuickOpen(true) }}
        items={[
          { key: "home", label: "Home", icon: NavHomeIcon },
          { key: "routine", label: "Routine", icon: NavRoutineIcon },
          { key: "activity", label: "Activity", icon: NavActivityIcon, badge: unread },
          { key: "help", label: "Family", icon: FamilyNavIcon, tone: sosActive || missedStage > 0 ? "danger" : undefined },
        ]}
      />

      {quickOpen && (
        <Sheet title={`For ${parentName}`} subtitle="Call, send a message, or add a reminder" onClose={() => setQuickOpen(false)}>
          <button
            type="button"
            onClick={() => startCall()}
            className="flex w-full items-center gap-3 rounded-2xl bg-sun-soft p-3.5 text-left"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-sun text-ink">
              <NavPhoneIcon className="size-4.5" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold text-ink">Call {parentName}</span>
              <span className="block text-[11px] text-stone">Voice call</span>
            </span>
          </button>

          <p className="mt-4 mb-2 text-xs font-semibold text-stone">Quick message</p>
          <div className="flex flex-wrap gap-2">
            {["Thinking of you ❤️", "Did you eat?", "I'll call tonight", "Take your tablets"].map((t) => (
              <Chip
                key={t}
                active={false}
                onClick={() => {
                  sendMessage("child", t)
                  setQuickOpen(false)
                }}
              >
                {t}
              </Chip>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!newTitle.trim()) return
              addRoutine(newTitle, "5 min")
              setNewTitle("")
              setQuickOpen(false)
              setChildScreen("routine")
            }}
            className="mt-4 rounded-2xl bg-white p-3.5"
          >
            <p className="text-xs font-semibold text-ink">Add a reminder on {parentName}&apos;s phone</p>
            <div className="mt-2.5 flex gap-2">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value.slice(0, 38))}
                placeholder="e.g. Evening BP tablet"
                className="h-10 flex-1 rounded-xl border border-sand bg-cream px-3 text-xs outline-none focus:border-ink"
              />
              <button type="submit" disabled={!newTitle.trim()} className="h-10 rounded-xl bg-espresso px-4 text-xs font-semibold text-white disabled:opacity-40">
                Add
              </button>
            </div>
          </form>
        </Sheet>
      )}

      {calling && <CallOverlay name={calling} avatarVariant="parent" onEnd={endCall} />}
    </>
  )
}

function PrivateScreen({ text }: { text: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-sand text-stone">
        <Lock className="size-5" />
      </span>
      <p className="mt-3 text-sm font-semibold text-ink">{text}</p>
      <p className="mt-1 text-xs text-stone">Only they can change this, from their phone.</p>
    </div>
  )
}

/* ============================================================
 * Home
 * ============================================================ */

type StatusTone = "danger" | "missed" | "warn" | "waiting" | "quiet" | "ok"

function useStatus(): { tone: StatusTone; title: string; sub: string } {
  const { sosActive, lastCheckIn, parentName, missedStage, quietDay, reminderTime, sharing, reassured } = useNearby()
  if (sosActive) return { tone: "danger", title: `${parentName} asked for help`, sub: "Emergency call started. Family alerted." }
  if (missedStage > 0)
    return { tone: "missed", title: `${parentName} hasn't checked in today`, sub: "Nothing by 10:00 AM, and the automatic call wasn't answered." }
  if (quietDay) return { tone: "quiet", title: `${parentName} is taking a quiet day`, sub: "All is well. No check-in needed today." }
  if (!lastCheckIn && reassured)
    return { tone: "ok", title: `${parentName} is fine`, sub: `${reassured.by} checked at ${reassured.time}. The phone was on silent.` }
  if (!lastCheckIn) return { tone: "waiting", title: `No check-in from ${parentName} yet`, sub: `Usually around ${reminderTime}. Alert at 10:00 AM if nothing.` }
  const via = lastCheckIn.via === "sms" ? " · by SMS" : lastCheckIn.via === "call" ? " · by phone" : ""
  if (!sharing.mood) return { tone: "ok", title: `${parentName} checked in`, sub: `At ${lastCheckIn.time}${via}` }
  if (lastCheckIn.mood === "not-great" || lastCheckIn.answers?.pain)
    return {
      tone: "warn",
      title: `${parentName} isn't feeling great`,
      sub: `Checked in at ${lastCheckIn.time}${lastCheckIn.answers?.pain ? " · mentioned pain" : ""}${via}`,
    }
  return {
    tone: "ok",
    title: lastCheckIn.mood === "okay" ? `${parentName} is doing okay` : `${parentName} is doing well`,
    sub: `Checked in at ${lastCheckIn.time}${via}`,
  }
}

function ChildHome({ onCall }: { onCall: (name?: string) => void }) {
  const {
    parentName,
    childName,
    lastCheckIn,
    routines,
    medsTaken,
    sosActive,
    resolveSos,
    setChildScreen,
    events,
    selectedDay,
    setSelectedDay,
    nudgeSent,
    sendNudge,
    sendMessage,
    missedStage,
    handledBy,
    handleIt,
    askNearby,
    family,
    insights,
    sharing,
    messages,
  } = useNearby()

  const status = useStatus()
  const voice = sharing.notes ? events.find((e) => e.kind === "voice") : undefined
  const lastReply = messages.find((m) => m.from === "parent")
  const [playingVoice, setPlayingVoice] = useState(false)
  const nearby = family.find((f) => f.nearby)
  const a = sharing.health ? lastCheckIn?.answers : undefined
  const note = sharing.notes ? lastCheckIn?.note : undefined
  const alerting = status.tone === "danger" || status.tone === "missed" || status.tone === "warn"

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] leading-tight font-bold tracking-tight text-ink">Hi, {childName}</h1>
          <p className="mt-0.5 text-xs font-medium text-stone">
            Looking after {parentName} · {TODAY_DATE_LABEL}
          </p>
        </div>
        <Avatar variant="parent" />
      </header>

      <div className="mt-4">
        <WeekCalendarStrip selectedDay={selectedDay} onSelectDay={setSelectedDay} accent="amber" />
        <PastDayBanner selectedDay={selectedDay} onBackToToday={() => setSelectedDay(TODAY_KEY)} />
      </div>

      {/* ---------- Status ---------- */}
      <section className="mt-5">
        {status.tone === "ok" || status.tone === "quiet" ? (
          <>
            <div className={cn("relative overflow-hidden rounded-[18px]", status.tone === "quiet" ? "bg-lilac" : "bg-[#fec64d]")}>
              {status.tone === "ok" ? <CheckInCardArtwork /> : <div className="h-28" />}
              <div className="absolute top-0 left-0 z-10 max-w-[210px] px-4.5 pt-4">
                {status.tone === "quiet" && <Moon className="mb-1.5 size-5 text-[#5D3E86]" />}
                <h3 className="text-[17.5px] leading-[1.2] font-bold tracking-tight text-ink">{status.title}</h3>
                <p className="mt-1 text-[11.5px] leading-snug font-medium text-[#5B4519]">{status.sub}</p>
              </div>
            </div>
            {(a || note) && (
              <div className="mt-2.5 rounded-[14px] bg-white p-3.5">
                {a && <p className="text-[11.5px] font-medium text-stone">{describeAnswers({ ...lastCheckIn!, answers: a })}</p>}
                {note && <p className={cn("text-[13px] leading-snug text-ink", a && "mt-1.5")}>&ldquo;{note}&rdquo;</p>}
              </div>
            )}
            <button
              type="button"
              onClick={() => onCall()}
              className="mt-2.5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform active:scale-[0.98]"
            >
              Call {parentName} <ArrowRight className="size-4" strokeWidth={2.2} />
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
                  disabled={nudgeSent}
                  className="rounded-full bg-espresso px-3.5 py-1.5 text-[11.5px] font-semibold text-white disabled:opacity-70"
                >
                  {nudgeSent ? "Hello sent" : "Send hello"}
                </button>
                <button type="button" onClick={() => onCall()} className="rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-semibold text-ink">
                  Call {parentName}
                </button>
              </div>
            </div>
            <ReminderBellArtwork />
          </div>
        ) : (
          <div className={cn("rounded-[18px] p-4.5", status.tone === "danger" ? "bg-clay-deep text-white" : "bg-clay-soft text-ink")}>
            {status.tone === "missed" && (
              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-clay px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                <CircleAlert className="size-3" /> Missed check-in
              </span>
            )}
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full",
                  status.tone === "danger" ? "bg-white text-clay-deep" : "bg-clay text-white"
                )}
              >
                {status.tone === "danger" ? <NavPhoneIcon filled className="size-4.5" /> : <CircleAlert className="size-4.5" />}
              </span>
              <div className="min-w-0">
                <p className="text-[15.5px] leading-snug font-bold">{status.title}</p>
                <p className={cn("mt-0.5 text-xs", status.tone === "danger" ? "text-[#FBE3DC]" : "text-[#6E493E]")}>{status.sub}</p>
              </div>
            </div>

            {status.tone === "warn" && (a || note) && (
              <div className="mt-3 rounded-xl bg-white/70 px-3 py-2 text-[12px]">
                {a && <p className="text-[#6E493E]">{describeAnswers({ ...lastCheckIn!, answers: a })}</p>}
                {note && <p className="mt-1 text-ink">&ldquo;{note}&rdquo;</p>}
              </div>
            )}

            {/* Where the missed-check-in chain is right now */}
            {status.tone === "missed" && (
              <ol className="mt-3.5 space-y-2 rounded-xl bg-white/70 p-3">
                {MISSED_STAGES.map((s) => {
                  const done = missedStage >= s.stage
                  const next = missedStage + 1 === s.stage
                  return (
                    <li key={s.stage} className="flex items-center gap-2.5 text-[12px]">
                      <span
                        className={cn(
                          "grid size-5 shrink-0 place-items-center rounded-full",
                          done ? "bg-clay text-white" : next ? "border-2 border-clay bg-white" : "border-2 border-sand bg-white"
                        )}
                      >
                        {done && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      <span className={cn("flex-1", done ? "font-semibold text-ink" : "text-stone")}>{s.title}</span>
                      <span className="text-[10.5px] text-stone">{done ? s.time : next ? "Next" : ""}</span>
                    </li>
                  )
                })}
              </ol>
            )}

            {/* Every alert carries its next step */}
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onCall()}
                className={cn(
                  "col-span-2 flex h-11 items-center justify-center gap-2 rounded-full text-[13px] font-semibold",
                  status.tone === "danger" ? "bg-white text-clay-deep" : "bg-clay text-white"
                )}
              >
                <NavPhoneIcon className="size-4" /> Call {parentName} now
              </button>
              {(status.tone === "missed" || status.tone === "danger") && nearby && (
                <button
                  type="button"
                  disabled={missedStage === 4}
                  onClick={() => askNearby(nearby.id)}
                  className={cn(
                    "h-10 rounded-full text-[11.5px] font-semibold disabled:opacity-60",
                    status.tone === "danger" ? "bg-[#8D2D19] text-white" : "bg-white text-ink"
                  )}
                >
                  {missedStage === 4 ? `${nearby.name} is going` : `Ask ${nearby.name}`}
                </button>
              )}
              {status.tone === "warn" && (
                <button
                  type="button"
                  onClick={() => sendMessage("child", "I saw your check-in. Shall I call the doctor?")}
                  className="h-10 rounded-full bg-white text-[11.5px] font-semibold text-ink"
                >
                  Send message
                </button>
              )}
              {handledBy ? (
                <span
                  className={cn(
                    "flex h-10 items-center justify-center gap-1 rounded-full text-[11.5px] font-semibold",
                    status.tone === "danger" ? "bg-white/15 text-white" : "bg-moss-soft text-moss"
                  )}
                >
                  <Check className="size-3.5" strokeWidth={3} /> You&apos;re on it
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleIt}
                  className={cn(
                    "h-10 rounded-full text-[11.5px] font-semibold",
                    status.tone === "danger" ? "bg-[#8D2D19] text-white" : "bg-white text-ink"
                  )}
                >
                  I&apos;m handling it
                </button>
              )}
              {sosActive && (
                <button type="button" onClick={resolveSos} className="col-span-2 h-10 rounded-full border border-white/40 text-[11.5px] font-semibold">
                  Mark as resolved
                </button>
              )}
            </div>
            {handledBy && (
              <p className={cn("mt-2 text-center text-[10.5px]", status.tone === "danger" ? "text-white/70" : "text-stone")}>
                Priya can see you&apos;re handling it, so she won&apos;t call as well.
              </p>
            )}
          </div>
        )}
      </section>

      {/* ---------- What's changed ---------- */}
      {sharing.health && (
        <section className="mt-5">
          <SectionTitle>What&apos;s changed</SectionTitle>
          <ul className="space-y-2">
            {insights.map((i) => (
              <li key={i.id} className="flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3">
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-xl",
                    i.tone === "warn" ? "bg-[#fee0c4] text-espresso" : "bg-moss-soft text-moss"
                  )}
                >
                  {i.tone === "warn" ? <TrendingUp className="size-4" /> : <Check className="size-4" strokeWidth={2.5} />}
                </span>
                <span className="text-[13px] font-semibold text-ink">{i.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 px-1 text-[10.5px] text-stone">Compared with the last 3 days. Only changes are shown.</p>
        </section>
      )}

      {/* ---------- Glance ---------- */}
      <section className="mt-5 grid grid-cols-3 gap-2.5">
        <Glance
          icon={CapsulePillIcon}
          label="Meds"
          value={!sharing.routine ? "Private" : medsTaken ? "Taken" : "Not yet"}
          good={!!medsTaken && sharing.routine}
          muted={!sharing.routine}
        />
        <Glance
          icon={Bed}
          label="Sleep"
          value={!sharing.health ? "Private" : a?.sleep ? a.sleep[0].toUpperCase() + a.sleep.slice(1) : "—"}
          warn={a?.sleep === "poorly"}
          muted={!sharing.health}
        />
        <Glance icon={HeartPulse} label="BP" value={!sharing.health ? "Private" : (a?.bp ?? "—")} muted={!sharing.health} />
      </section>

      {lastReply && (
        <button
          type="button"
          onClick={() => setChildScreen("help")}
          className="mt-3 flex w-full items-center gap-3 rounded-[14px] bg-white p-3.5 text-left"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-peach text-espresso">
            <MessageCircle className="size-4.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-ink">{parentName}: {lastReply.text}</span>
            <span className="block text-[11px] text-stone">{lastReply.time} · Tap to reply</span>
          </span>
        </button>
      )}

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

      {sharing.routine && !alerting && (
        <section className="mt-5">
          <SectionTitle
            action={
              <button type="button" onClick={() => setChildScreen("routine")} className="text-xs font-medium text-stone hover:text-ink">
                See all
              </button>
            }
          >
            Today&apos;s routine
          </SectionTitle>
          <RoutineTimeline items={routines} />
        </section>
      )}
    </div>
  )
}

function Glance({
  icon: Icon,
  label,
  value,
  good,
  warn,
  muted,
}: {
  icon: ComponentType<{ className?: string }>
  label: string
  value: string
  good?: boolean
  warn?: boolean
  muted?: boolean
}) {
  return (
    <div className="rounded-[14px] bg-white p-3">
      <span className={cn("grid size-8 place-items-center rounded-xl", muted ? "bg-sand text-stone" : "bg-sun-soft text-[#A36D08]")}>
        {muted ? <Lock className="size-3.5" /> : <Icon className="size-4.5" />}
      </span>
      <p className="mt-2.5 text-[11px] font-medium text-stone">{label}</p>
      <p className={cn("text-[13px] font-bold", muted ? "text-stone" : good ? "text-moss" : warn ? "text-clay-deep" : "text-ink")}>{value}</p>
    </div>
  )
}

function Waveform({ active }: { active: boolean }) {
  const bars = [7, 13, 9, 17, 11, 8, 15, 10, 6, 13, 9]
  return (
    <span className="flex h-6 items-center gap-[3px]" aria-hidden>
      {bars.map((h, i) => (
        <span key={i} className={cn("w-[3px] rounded-full transition-all", active ? "animate-pulse bg-apricot" : "bg-[#E7A694]")} style={{ height: h }} />
      ))}
    </span>
  )
}

/* ============================================================
 * Family: care circle, messages, settings, emergency card
 * ============================================================ */

function ChildFamily({ onCall }: { onCall: (name?: string) => void }) {
  const { parentName, childName, family, messages, sendMessage, checkInMethod, setCheckInMethod, notifyMode, setNotifyMode, sharing, handledBy } =
    useNearby()
  const [draft, setDraft] = useState("")
  const [showCard, setShowCard] = useState(false)
  const thread = [...messages].reverse().slice(-6)

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Family</h1>
          <p className="mt-0.5 text-xs font-medium text-stone">Everyone looking after {parentName}</p>
        </div>
        <Avatar variant="parent" />
      </header>

      {/* Care circle */}
      <section className="mt-5">
        <SectionTitle>Care circle</SectionTitle>
        <ul className="space-y-2">
          <MemberRow
            m={{ id: "me", name: childName, relation: "You · Bengaluru", city: "", nearby: false, alerts: "everything" }}
            role="Primary"
            status={handledBy ? "Handling the alert" : undefined}
          />
          {family.map((m) => (
            <MemberRow key={m.id} m={m} role={m.nearby ? "Nearby" : "Family"} onCall={() => onCall(m.name)} />
          ))}
        </ul>
        <p className="mt-2 px-1 text-[11px] leading-relaxed text-stone">
          Emergencies go to everyone. Missed check-ins go to family first, then to whoever lives nearby.
        </p>
      </section>

      {/* Messages */}
      <section className="mt-6">
        <SectionTitle>Messages with {parentName}</SectionTitle>
        <div className="rounded-[14px] bg-white p-3.5">
          {thread.length === 0 ? (
            <p className="py-3 text-center text-xs text-stone">No messages yet. Say hello.</p>
          ) : (
            <ul className="space-y-2">
              {thread.map((m) => (
                <li key={m.id} className={cn("flex", m.from === "child" ? "justify-end" : "justify-start")}>
                  <span
                    className={cn(
                      "max-w-[80%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug",
                      m.from === "child" ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-sun-soft text-ink"
                    )}
                  >
                    {m.text}
                    <span className={cn("mt-0.5 block text-[9.5px]", m.from === "child" ? "text-white/60" : "text-stone")}>
                      {m.time}
                      {m.from === "child" && (m.read ? " · Seen" : " · Sent")}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage("child", draft)
              setDraft("")
            }}
            className="mt-3 flex gap-2"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, 120))}
              placeholder={`Message ${parentName}`}
              className="h-10 flex-1 rounded-full border border-sand bg-cream px-4 text-xs outline-none focus:border-ink"
            />
            <button type="submit" disabled={!draft.trim()} aria-label="Send" className="grid size-10 place-items-center rounded-full bg-sun text-ink disabled:opacity-40">
              <Send className="size-4" />
            </button>
          </form>
        </div>
      </section>

      {/* How they check in */}
      <section className="mt-6">
        <SectionTitle>How {parentName} checks in</SectionTitle>
        <div className="grid grid-cols-3 gap-2">
          {METHODS.map(({ key, title, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setCheckInMethod(key)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-[14px] border-2 bg-white py-3 text-[11px] font-semibold",
                checkInMethod === key ? "border-ink text-ink" : "border-transparent text-stone"
              )}
            >
              <Icon className="size-4.5" />
              {title}
            </button>
          ))}
        </div>
      </section>

      {/* Notifications */}
      <section className="mt-6">
        <SectionTitle>Notify me</SectionTitle>
        <div className="space-y-2">
          {(
            [
              ["calm", "Only when something's off", "Plus one summary at 8 PM. Recommended."],
              ["everything", "Every update", "Each medicine, walk and check-in."],
            ] as const
          ).map(([k, title, body]) => (
            <button
              key={k}
              type="button"
              onClick={() => setNotifyMode(k)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-[14px] border-2 bg-white px-3.5 py-3 text-left",
                notifyMode === k ? "border-ink" : "border-transparent"
              )}
            >
              <span>
                <span className="block text-[13px] font-semibold text-ink">{title}</span>
                <span className="block text-[11px] text-stone">{body}</span>
              </span>
              <span className={cn("grid size-5 place-items-center rounded-full border-2", notifyMode === k ? "border-ink bg-ink text-white" : "border-sand")}>
                {notifyMode === k && <Check className="size-3" strokeWidth={3} />}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* What the parent shares */}
      <section className="mt-6">
        <SectionTitle>What {parentName} shares</SectionTitle>
        <div className="rounded-[14px] bg-white p-1.5">
          {(Object.keys(SHARE_LABEL) as ShareKey[]).map((k) => (
            <div key={k} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="text-[13px] font-medium text-ink">{SHARE_LABEL[k].title}</span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                  sharing[k] ? "bg-moss-soft text-moss" : "bg-sand text-stone"
                )}
              >
                {sharing[k] ? <Check className="size-3" strokeWidth={3} /> : <Lock className="size-3" />}
                {sharing[k] ? "Shared" : "Private"}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 px-1 text-[11px] text-stone">Only {parentName} can change this.</p>
      </section>

      {/* Emergency card */}
      <section className="mt-6">
        <button type="button" onClick={() => setShowCard((v) => !v)} className="flex w-full items-center gap-3 rounded-[14px] bg-clay-soft p-3.5 text-left">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-black text-clay-deep">{MEDICAL_CARD.bloodGroup}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-ink">Emergency card</span>
            <span className="block text-[11px] text-[#6E493E]">Shared with whoever responds to SOS</span>
          </span>
          <ShieldCheck className="size-4.5 text-clay-deep" />
        </button>
        {showCard && (
          <dl className="mt-2 space-y-1.5 rounded-[14px] bg-white p-3.5 text-[12px]">
            <MedRow label="Conditions" value={MEDICAL_CARD.conditions} />
            <MedRow label="Medicines" value={MEDICAL_CARD.medicines} />
            <MedRow label="Doctor" value={MEDICAL_CARD.doctor} />
          </dl>
        )}
      </section>
    </div>
  )
}

function MedRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-bold tracking-wide text-stone uppercase">{label}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>
  )
}

function MemberRow({ m, role, status, onCall }: { m: FamilyMember; role: string; status?: string; onCall?: () => void }) {
  const alerts = m.alerts === "everything" ? "All updates" : m.alerts === "important" ? "Important alerts" : "Emergencies & missed check-ins"
  return (
    <li className="flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-sm font-bold text-espresso">{m.name.slice(0, 1)}</span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
          {m.name}
          <span
            className={cn(
              "rounded-full px-1.5 py-px text-[9.5px] font-bold",
              role === "Primary" ? "bg-sun-soft text-[#A36D08]" : role === "Nearby" ? "bg-moss-soft text-moss" : "bg-lilac text-[#6C4298]"
            )}
          >
            {role}
          </span>
        </p>
        <p className="truncate text-[11px] text-stone">
          {status ?? `${m.relation}${m.city ? ` · ${m.city}` : ""} · ${alerts}`}
        </p>
      </div>
      {onCall && (
        <button type="button" onClick={onCall} aria-label={`Call ${m.name}`} className="grid size-8 place-items-center rounded-full bg-sun-soft text-ink">
          <NavPhoneIcon className="size-4" />
        </button>
      )}
    </li>
  )
}
