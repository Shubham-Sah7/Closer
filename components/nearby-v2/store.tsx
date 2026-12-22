"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"

/* ============================================================
 * Types
 * ============================================================ */

export type Mood = "good" | "okay" | "not-great"
export type Role = "child" | "parent"
export type AppScreen = "welcome" | "setup" | "home" | "routine" | "activity" | "help"
export type ChildScreen = AppScreen
export type ParentScreen = AppScreen
export type EventKind =
  | "checkin"
  | "meds"
  | "walk"
  | "voice"
  | "call"
  | "sos"
  | "routine"
  | "nudge"
  | "message"
  | "missed"
  | "escalate"
  | "handled"
  | "privacy"
export type RoutineTone = "peach" | "sage" | "lilac" | "sun"
export type CheckInMethod = "app" | "sms" | "call"
export type ShareKey = "mood" | "routine" | "health" | "notes"
export type NotifyMode = "calm" | "everything"
export type Sleep = "well" | "okay" | "poorly"

export type CheckInAnswers = {
  meals?: boolean
  sleep?: Sleep
  pain?: boolean
  bp?: string
}

export type FeedEvent = {
  id: number
  kind: EventKind
  title: string
  detail: string
  time: string
  mood?: Mood
  answers?: CheckInAnswers
  note?: string
  via?: CheckInMethod
  by?: Role
}

export type RoutineItem = {
  id: string
  title: string
  streak: number
  duration: string
  tone: RoutineTone
  icon: "water" | "meds" | "stretch" | "walk" | "custom"
  done: boolean
  doneTime?: string
}

export type Message = { id: number; from: Role; text: string; time: string; read: boolean }

export type FamilyMember = {
  id: string
  name: string
  relation: string
  city: string
  nearby: boolean
  alerts: "everything" | "important" | "emergencies"
}

/**
 * Missed check-in chain. Each stage runs unless someone checks in:
 * 1 reminder chime → 2 automatic call → 3 family alerted → 4 nearby contact asked.
 */
export type MissedStage = 0 | 1 | 2 | 3 | 4

export type WeekDay = {
  key: string
  label: string
  date: number
  isToday?: boolean
  pastSummary?: {
    mood: Mood
    moodLabel: string
    time: string
    completedCount: number
    totalCount: number
    sleep: Sleep
    bp: string
  }
}

export type Insight = { id: string; tone: "warn" | "ok"; text: string }

/* ============================================================
 * Constants & seed data
 * ============================================================ */

export const WEEK_DAYS: WeekDay[] = [
  {
    key: "mon",
    label: "Mon",
    date: 7,
    pastSummary: { mood: "good", moodLabel: "Feeling good", time: "8:22 AM", completedCount: 4, totalCount: 4, sleep: "well", bp: "128/82" },
  },
  {
    key: "tue",
    label: "Tue",
    date: 8,
    pastSummary: { mood: "good", moodLabel: "Feeling good", time: "8:40 AM", completedCount: 4, totalCount: 4, sleep: "poorly", bp: "134/85" },
  },
  {
    key: "wed",
    label: "Wed",
    date: 9,
    pastSummary: { mood: "okay", moodLabel: "Feeling okay", time: "8:35 AM", completedCount: 3, totalCount: 4, sleep: "poorly", bp: "138/88" },
  },
  { key: "thu", label: "Thu", date: 10, isToday: true },
  { key: "fri", label: "Fri", date: 11 },
  { key: "sat", label: "Sat", date: 12 },
  { key: "sun", label: "Sun", date: 13 },
]

export const TODAY_KEY = "thu"
export const TODAY_DATE_LABEL = "Thursday, 10 March"
export const CHILD_NAME = "Rahul"

export const MOOD_LABEL: Record<Mood, string> = {
  good: "Feeling good",
  okay: "Feeling okay",
  "not-great": "Not feeling great",
}

export const SHARE_LABEL: Record<ShareKey, { title: string; body: string }> = {
  mood: { title: "How I'm feeling", body: "My daily check-in answer" },
  routine: { title: "Medicines & routine", body: "When I mark them done" },
  health: { title: "Sleep, meals & BP", body: "From my check-in" },
  notes: { title: "Notes & voice", body: "Only what I choose to send" },
}

export const MEDICAL_CARD = {
  bloodGroup: "B+",
  conditions: "High blood pressure, mild arthritis",
  medicines: "Amlodipine 5mg (morning), Telmisartan 40mg (night)",
  doctor: "Dr. Anil Sharma · 0522 401 2233",
}

export const MISSED_STAGES: { stage: Exclude<MissedStage, 0>; title: string; time: string }[] = [
  { stage: 1, title: "Reminder chime on their phone", time: "8:30 AM" },
  { stage: 2, title: "Automatic call, not answered", time: "10:00 AM" },
  { stage: 3, title: "You and Priya alerted", time: "10:05 AM" },
  { stage: 4, title: "Mrs. Verma asked to knock", time: "Just now" },
]

const SEED_EVENTS: FeedEvent[] = [
  { id: 2, kind: "meds", title: "Morning medication", detail: "Morning tablets", time: "9:00 AM", by: "parent" },
  {
    id: 1,
    kind: "checkin",
    title: "Morning check-in",
    detail: "Feeling good",
    time: "8:30 AM",
    mood: "good",
    answers: { meals: true, sleep: "okay", pain: false, bp: "132/84" },
    note: "Going to the temple with Sunita ji at 11.",
    via: "app",
    by: "parent",
  },
]

const SEED_ROUTINES: RoutineItem[] = [
  { id: "water", title: "Drink a glass of water", streak: 5, duration: "5 min", tone: "peach", icon: "water", done: true, doneTime: "8:15 AM" },
  { id: "meds", title: "Morning medication", streak: 6, duration: "5 min", tone: "sage", icon: "meds", done: true, doneTime: "9:00 AM" },
  { id: "stretch", title: "Stretch for 10 minutes", streak: 4, duration: "10 min", tone: "lilac", icon: "stretch", done: false },
  { id: "walk", title: "Go for a short walk", streak: 3, duration: "15 min", tone: "peach", icon: "walk", done: false },
]

const QUIET_ROUTINES: RoutineItem[] = SEED_ROUTINES.map((r) => ({ ...r, done: false, doneTime: undefined }))

const SEED_MESSAGES: Message[] = [
  { id: 1, from: "child", text: "Good morning Ma! Don't skip your walk today.", time: "7:50 AM", read: true },
]

const SEED_FAMILY: FamilyMember[] = [
  { id: "priya", name: "Priya", relation: "Sister", city: "Pune", nearby: false, alerts: "important" },
  { id: "verma", name: "Mrs. Verma", relation: "Neighbour", city: "Lucknow", nearby: true, alerts: "emergencies" },
]

const ALL_SHARED: Record<ShareKey, boolean> = { mood: true, routine: true, health: true, notes: true }

export function nowLabel() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
}

let seq = 0
const nextId = () => Date.now() * 100 + (seq++ % 100)

/* ============================================================
 * Store API
 * ============================================================ */

type Store = {
  role: Role
  setRole: (r: Role) => void
  childScreen: ChildScreen
  setChildScreen: (s: ChildScreen) => void
  parentScreen: ParentScreen
  setParentScreen: (s: ParentScreen) => void

  parentName: string
  setParentName: (n: string) => void
  childName: string
  setChildName: (n: string) => void

  selectedDay: string
  setSelectedDay: (key: string) => void

  events: FeedEvent[]
  routines: RoutineItem[]
  checkIns: FeedEvent[]
  lastCheckIn: FeedEvent | undefined
  medsTaken: FeedEvent | undefined
  walkDone: FeedEvent | undefined
  sosActive: boolean
  unread: number
  notice: string | null

  reminderEnabled: boolean
  reminderTime: string
  setReminderTime: (time: string) => void
  toggleReminder: () => void

  /** Two-way messages. `nudgeSent` stays for older screens: true while a child message is unread. */
  messages: Message[]
  unreadForParent: number
  nudgeSent: boolean
  sendNudge: () => void
  clearNudge: () => void
  sendMessage: (from: Role, text: string) => void
  markParentRead: () => void

  /** Missed check-in chain and who has taken charge of the current alert. */
  missedStage: MissedStage
  /** Set when someone nearby confirms the parent is fine after a missed check-in. */
  reassured: { by: string; time: string } | null
  handledBy: string | null
  handleIt: () => void
  askNearby: (memberId: string) => void

  /** Parent-controlled privacy. */
  sharing: Record<ShareKey, boolean>
  setSharing: (key: ShareKey, on: boolean) => void
  quietDay: boolean
  toggleQuietDay: () => void

  family: FamilyMember[]
  checkInMethod: CheckInMethod
  setCheckInMethod: (m: CheckInMethod) => void
  notifyMode: NotifyMode
  setNotifyMode: (m: NotifyMode) => void

  insights: Insight[]

  addEvent: (e: Omit<FeedEvent, "id" | "time">, notify?: string) => void
  submitCheckIn: (input: { mood: Mood; answers?: CheckInAnswers; note?: string; via?: CheckInMethod }) => void
  toggleRoutine: (id: string) => void
  addRoutine: (title: string, duration: string) => void
  raiseSos: () => void
  resolveSos: () => void
  markRead: () => void

  resetToQuietMorning: () => void
  scenarioMissed: () => void
  scenarioSmsReply: () => void
  resetAll: () => void
}

const Ctx = createContext<Store | null>(null)

export function NearbyProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>("child")
  const [childScreen, setChildScreen] = useState<ChildScreen>("welcome")
  const [parentScreen, setParentScreen] = useState<ParentScreen>("welcome")
  const [parentName, setParentName] = useState("Mom")
  const [childName, setChildName] = useState(CHILD_NAME)
  const [selectedDay, setSelectedDay] = useState<string>(TODAY_KEY)
  const [events, setEvents] = useState<FeedEvent[]>(SEED_EVENTS)
  const [routines, setRoutines] = useState<RoutineItem[]>(SEED_ROUTINES)
  const [sosActive, setSosActive] = useState(false)
  const [unread, setUnread] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [reminderTime, setReminderTimeState] = useState("8:30 AM")

  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES)
  const [missedStage, setMissedStage] = useState<MissedStage>(0)
  const [handledBy, setHandledBy] = useState<string | null>(null)
  const [reassured, setReassured] = useState<{ by: string; time: string } | null>(null)
  const [sharing, setSharingState] = useState<Record<ShareKey, boolean>>(ALL_SHARED)
  const [quietDay, setQuietDay] = useState(false)
  const [family] = useState<FamilyMember[]>(SEED_FAMILY)
  const [checkInMethod, setCheckInMethod] = useState<CheckInMethod>("app")
  const [notifyMode, setNotifyMode] = useState<NotifyMode>("calm")

  // Simulated replies (e.g. the neighbour reporting back). Cleared on reset and unmount.
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => {
    const t = timers
    return () => t.current.forEach(clearTimeout)
  }, [])
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const push = useCallback((e: Omit<FeedEvent, "id" | "time">, notify?: string) => {
    setEvents((prev) => [{ ...e, id: nextId(), time: nowLabel() }, ...prev])
    if (notify) {
      setUnread((n) => n + 1)
      setNotice(notify)
    }
  }, [])

  const setReminderTime = useCallback((time: string) => {
    setReminderTimeState(time)
    setReminderEnabled(true)
  }, [])

  /** In calm mode, routine updates go to the feed and the evening summary instead of pinging the child. */
  const addEvent = useCallback(
    (e: Omit<FeedEvent, "id" | "time">, notify?: string) => {
      const routineKinds: EventKind[] = ["meds", "walk", "routine"]
      const quiet = notifyMode === "calm" && routineKinds.includes(e.kind)
      push({ by: "parent", ...e }, quiet ? undefined : notify)
      if (quiet && notify) setNotice(`Silent: ${notify} (saved for the 8 PM summary)`)
    },
    [push, notifyMode]
  )

  const submitCheckIn = useCallback(
    ({ mood, answers, note, via = "app" }: { mood: Mood; answers?: CheckInAnswers; note?: string; via?: CheckInMethod }) => {
      const slot = events.some((e) => e.kind === "checkin") ? "Evening check-in" : "Morning check-in"
      const worry = mood === "not-great" || answers?.pain === true
      const viaText = via === "sms" ? " by SMS" : via === "call" ? " by phone" : ""
      push(
        { kind: "checkin", title: slot, detail: MOOD_LABEL[mood], mood, answers, note: note?.trim() || undefined, via, by: "parent" },
        worry
          ? `${parentName} isn't feeling great${answers?.pain ? " and mentioned pain" : ""}`
          : `${parentName} checked in${viaText}: ${MOOD_LABEL[mood].toLowerCase()}`
      )
      // A check-in ends any missed-check-in chain.
      clearTimers()
      setReassured(null)
      setMissedStage(0)
      setHandledBy(null)
    },
    [events, push, parentName, clearTimers]
  )

  const toggleRoutine = useCallback(
    (id: string) => {
      const target = routines.find((r) => r.id === id)
      if (!target) return
      const nextDone = !target.done
      const time = nowLabel()
      setRoutines((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, done: nextDone, doneTime: nextDone ? time : undefined, streak: nextDone ? r.streak + 1 : Math.max(0, r.streak - 1) }
            : r
        )
      )
      if (nextDone) {
        const kind: EventKind = id === "meds" ? "meds" : id === "walk" ? "walk" : "routine"
        const detail = id === "meds" ? "Morning tablets" : id === "walk" ? "Short walk" : `${target.duration} completed`
        const text =
          id === "meds"
            ? `${parentName} took the morning medication`
            : id === "walk"
              ? `${parentName} went for a walk`
              : `${parentName} completed: ${target.title}`
        addEvent({ kind, title: target.title, detail }, text)
      } else {
        setEvents((prev) => {
          const idx = prev.findIndex((e) => e.title === target.title && e.by === "parent")
          return idx >= 0 ? prev.filter((_, i) => i !== idx) : prev
        })
      }
    },
    [routines, parentName, addEvent]
  )

  const addRoutine = useCallback((title: string, duration: string) => {
    const clean = title.trim()
    if (!clean) return
    const tones: RoutineTone[] = ["peach", "sage", "lilac", "sun"]
    setRoutines((prev) => [
      ...prev,
      { id: `custom-${nextId()}`, title: clean, streak: 0, duration: duration.trim() || "10 min", tone: tones[prev.length % tones.length], icon: "custom", done: false },
    ])
  }, [])

  const toggleReminder = useCallback(() => {
    const times = ["8:00 AM", "8:30 AM", "9:00 AM"]
    if (!reminderEnabled) {
      setReminderEnabled(true)
      return
    }
    const i = times.indexOf(reminderTime)
    setReminderTimeState(times[(i + 1) % times.length])
  }, [reminderEnabled, reminderTime])

  /* ---------------- Messages ---------------- */

  const sendMessage = useCallback(
    (from: Role, text: string) => {
      const clean = text.trim()
      if (!clean) return
      const time = nowLabel()
      if (from === "child") {
        setMessages((prev) => [{ id: nextId(), from, text: clean, time, read: false }, ...prev])
        setEvents((prev) => [{ id: nextId(), kind: "message", title: `You: ${clean}`, detail: `To ${parentName}`, time, by: "child" }, ...prev])
        setNotice(`On ${parentName}'s phone · ${childName}: ${clean}`)
      } else {
        // Replying means the parent has seen the child's messages.
        setMessages((prev) => [
          { id: nextId(), from, text: clean, time, read: false },
          ...prev.map((m) => (m.from === "child" ? { ...m, read: true } : m)),
        ])
        push({ kind: "message", title: `${parentName}: ${clean}`, detail: "Message", by: "parent" }, `${parentName}: ${clean}`)
      }
    },
    [parentName, childName, push]
  )

  const markParentRead = useCallback(() => setMessages((prev) => prev.map((m) => (m.from === "child" ? { ...m, read: true } : m))), [])
  const sendNudge = useCallback(() => sendMessage("child", "Good morning! How are you today?"), [sendMessage])

  /* ---------------- Escalation ---------------- */

  const handleIt = useCallback(() => {
    setHandledBy(childName)
    setEvents((prev) => [
      { id: nextId(), kind: "handled", title: "You're handling it", detail: "Priya was told, so she won't call as well", time: nowLabel(), by: "child" },
      ...prev,
    ])
    setNotice(`Priya sees: ${childName} is handling it`)
  }, [childName])

  const askNearby = useCallback(
    (memberId: string) => {
      const m = family.find((f) => f.id === memberId)
      if (!m) return
      setMissedStage((s) => (s > 0 ? 4 : s))
      setEvents((prev) => [
        { id: nextId(), kind: "escalate", title: `Asked ${m.name} to check on ${parentName}`, detail: `${m.relation} · ${m.city}`, time: nowLabel(), by: "child" },
        ...prev,
      ])
      setNotice(`SMS to ${m.name}: Could you knock on ${parentName}'s door? ${childName} can't get through.`)
      // The neighbour reports back a few seconds later.
      timers.current.push(
        setTimeout(() => {
          setMissedStage(0)
          setSosActive(false)
          setHandledBy(null)
          setReassured({ by: m.name, time: nowLabel() })
          push(
            { kind: "escalate", title: `${m.name}: "All fine, the phone was on silent"`, detail: `${parentName} will check in now`, by: "parent" },
            `${m.name}: "${parentName} is fine, the phone was on silent."`
          )
        }, 4500)
      )
    },
    [family, parentName, childName, push]
  )

  /* ---------------- Privacy ---------------- */

  const setSharing = useCallback(
    (key: ShareKey, on: boolean) => {
      setSharingState((prev) => ({ ...prev, [key]: on }))
      setEvents((prev) => [
        {
          id: nextId(),
          kind: "privacy",
          title: on
            ? `${parentName} is sharing ${SHARE_LABEL[key].title.toLowerCase()} again`
            : `${parentName} made ${SHARE_LABEL[key].title.toLowerCase()} private`,
          detail: "Privacy setting changed",
          time: nowLabel(),
          by: "parent",
        },
        ...prev,
      ])
    },
    [parentName]
  )

  const toggleQuietDay = useCallback(() => {
    const next = !quietDay
    setQuietDay(next)
    if (next) {
      clearTimers()
      setMissedStage(0)
    }
    push(
      {
        kind: "privacy",
        title: next ? `${parentName} is taking a quiet day` : `${parentName} is back to daily check-ins`,
        detail: next ? "No check-in needed today. All is well." : "Check-ins resumed",
        by: "parent",
      },
      next ? `${parentName} is taking a quiet day. All is well.` : undefined
    )
  }, [quietDay, parentName, push, clearTimers])

  /* ---------------- SOS ---------------- */

  const raiseSos = useCallback(() => {
    setSosActive(true)
    setHandledBy(null)
    push(
      { kind: "sos", title: "Asked for help", detail: `Calling ${childName} · Priya and Mrs. Verma alerted`, by: "parent" },
      `EMERGENCY: ${parentName} pressed Call for help`
    )
  }, [push, parentName, childName])

  const resolveSos = useCallback(() => {
    setSosActive(false)
    setHandledBy(null)
    setNotice(null)
    setEvents((prev) => [
      { id: nextId(), kind: "handled", title: "Emergency handled", detail: `${childName} spoke to ${parentName}`, time: nowLabel(), by: "child" },
      ...prev,
    ])
  }, [parentName, childName])

  const markRead = useCallback(() => setUnread(0), [])

  /* ---------------- Scenarios & reset ---------------- */

  const baseReset = useCallback(() => {
    clearTimers()
    setSelectedDay(TODAY_KEY)
    setSosActive(false)
    setUnread(0)
    setNotice(null)
    setMissedStage(0)
    setHandledBy(null)
    setReassured(null)
    setQuietDay(false)
  }, [clearTimers])

  const resetToQuietMorning = useCallback(() => {
    baseReset()
    setEvents([])
    setRoutines(QUIET_ROUTINES)
    setMessages([])
  }, [baseReset])

  const scenarioMissed = useCallback(() => {
    baseReset()
    setRoutines(QUIET_ROUTINES)
    setMessages([])
    setChildScreen("home")
    setParentScreen("home")
    setRole("child")
    setMissedStage(3)
    setUnread(1)
    setEvents([
      { id: nextId(), kind: "missed", title: "Missed check-in", detail: "No reply by 10:00 AM. Automatic call wasn't answered.", time: "10:05 AM", by: "parent" },
    ])
    setNotice(`${parentName} hasn't checked in and didn't answer the automatic call`)
  }, [baseReset, parentName])

  const scenarioSmsReply = useCallback(() => {
    baseReset()
    setChildScreen("home")
    setParentScreen("home")
    setRole("child")
    setCheckInMethod("sms")
    setRoutines(QUIET_ROUTINES)
    setEvents([
      { id: nextId(), kind: "checkin", title: "Morning check-in", detail: "Feeling good", mood: "good", via: "sms", note: 'Replied "1" to the 8:30 AM text', time: nowLabel(), by: "parent" },
    ])
    setUnread(1)
    setNotice(`${parentName} replied "1" by SMS: feeling good`)
  }, [baseReset, parentName])

  const resetAll = useCallback(() => {
    baseReset()
    setRole("child")
    setChildScreen("welcome")
    setParentScreen("welcome")
    setParentName("Mom")
    setChildName(CHILD_NAME)
    setEvents(SEED_EVENTS)
    setRoutines(SEED_ROUTINES)
    setMessages(SEED_MESSAGES)
    setReminderEnabled(true)
    setReminderTimeState("8:30 AM")
    setSharingState(ALL_SHARED)
    setCheckInMethod("app")
    setNotifyMode("calm")
  }, [baseReset])

  /* ---------------- Derived ---------------- */

  const value = useMemo<Store>(() => {
    const chrono = [...events].reverse()
    const checkIns = chrono.filter((e) => e.kind === "checkin")
    const lastCheckIn = checkIns[checkIns.length - 1]
    const medsRoutine = routines.find((r) => r.id === "meds")
    const walkRoutine = routines.find((r) => r.id === "walk")

    // "What's changed": compare today with the last few days and only surface differences.
    const insights: Insight[] = []
    const past = WEEK_DAYS.flatMap((d) => (d.pastSummary ? [d.pastSummary] : []))
    const todaySleep = [...checkIns].reverse().find((c) => c.answers?.sleep)?.answers?.sleep
    const sleeps = [...past.map((p) => p.sleep), ...(todaySleep ? [todaySleep] : [])]
    let poorRun = 0
    for (let i = sleeps.length - 1; i >= 0 && sleeps[i] === "poorly"; i--) poorRun++
    if (poorRun >= 2) insights.push({ id: "sleep", tone: "warn", text: `Slept poorly ${poorRun} nights in a row` })
    const bps = [...past.map((p) => p.bp), ...checkIns.flatMap((c) => (c.answers?.bp ? [c.answers.bp] : []))]
    const sys = bps.map((b) => Number(b.split("/")[0])).filter((n) => n > 0)
    const peakIdx = sys.indexOf(Math.max(...sys))
    if (sys.length >= 3 && sys[peakIdx] >= 135) {
      const back = sys[sys.length - 1] < 135 && peakIdx !== sys.length - 1
      insights.push({
        id: "bp",
        tone: back ? "ok" : "warn",
        text: back
          ? `BP went up to ${bps[peakIdx]} mid-week, back to ${bps[bps.length - 1]} today`
          : `BP higher than usual (${bps[peakIdx]})`,
      })
    }
    const lowDays = past.filter((p) => p.mood !== "good").length + (lastCheckIn?.mood && lastCheckIn.mood !== "good" ? 1 : 0)
    if (lowDays >= 2) insights.push({ id: "mood", tone: "warn", text: `Mood below usual on ${lowDays} days this week` })
    if (!insights.some((i) => i.tone === "warn")) insights.push({ id: "ok", tone: "ok", text: "Nothing unusual this week" })

    return {
      role,
      setRole,
      childScreen,
      setChildScreen,
      parentScreen,
      setParentScreen,
      parentName,
      setParentName,
      childName,
      setChildName,
      selectedDay,
      setSelectedDay,
      events,
      routines,
      checkIns,
      lastCheckIn,
      medsTaken: medsRoutine?.done
        ? { id: 901, kind: "meds", title: "Morning medication", detail: "Morning tablets", time: medsRoutine.doneTime ?? "9:00 AM" }
        : undefined,
      walkDone: walkRoutine?.done
        ? { id: 902, kind: "walk", title: "Go for a short walk", detail: "Short walk", time: walkRoutine.doneTime ?? "" }
        : undefined,
      sosActive,
      unread,
      notice,
      reminderEnabled,
      reminderTime,
      setReminderTime,
      toggleReminder,
      messages,
      unreadForParent: messages.filter((m) => m.from === "child" && !m.read).length,
      nudgeSent: messages.some((m) => m.from === "child" && !m.read),
      sendNudge,
      clearNudge: markParentRead,
      sendMessage,
      markParentRead,
      missedStage,
      reassured,
      handledBy,
      handleIt,
      askNearby,
      sharing,
      setSharing,
      quietDay,
      toggleQuietDay,
      family,
      checkInMethod,
      setCheckInMethod,
      notifyMode,
      setNotifyMode,
      insights,
      addEvent,
      submitCheckIn,
      toggleRoutine,
      addRoutine,
      raiseSos,
      resolveSos,
      markRead,
      resetToQuietMorning,
      scenarioMissed,
      scenarioSmsReply,
      resetAll,
    }
  }, [
    role,
    childScreen,
    parentScreen,
    parentName,
    childName,
    selectedDay,
    events,
    routines,
    sosActive,
    unread,
    notice,
    reminderEnabled,
    reminderTime,
    setReminderTime,
    toggleReminder,
    messages,
    sendNudge,
    sendMessage,
    markParentRead,
    missedStage,
    reassured,
    handledBy,
    handleIt,
    askNearby,
    sharing,
    setSharing,
    quietDay,
    toggleQuietDay,
    family,
    checkInMethod,
    notifyMode,
    addEvent,
    submitCheckIn,
    toggleRoutine,
    addRoutine,
    raiseSos,
    resolveSos,
    markRead,
    resetToQuietMorning,
    scenarioMissed,
    scenarioSmsReply,
    resetAll,
  ])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNearby() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useNearby must be used inside NearbyProvider")
  return ctx
}
