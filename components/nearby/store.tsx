"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

export type Mood = "good" | "okay" | "not-great"
export type Role = "child" | "parent"
export type AppScreen = "welcome" | "setup" | "home" | "routine" | "activity" | "help"
export type ChildScreen = AppScreen
export type ParentScreen = AppScreen
export type EventKind = "checkin" | "meds" | "walk" | "voice" | "call" | "sos" | "routine" | "nudge"
export type RoutineTone = "peach" | "sage" | "lilac" | "sun"

export type FeedEvent = {
  id: number
  kind: EventKind
  title: string
  detail: string
  time: string
  mood?: Mood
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
  }
}

export const WEEK_DAYS: WeekDay[] = [
  {
    key: "mon",
    label: "Mon",
    date: 7,
    pastSummary: { mood: "good", moodLabel: "Feeling good", time: "8:22 AM", completedCount: 4, totalCount: 4 },
  },
  {
    key: "tue",
    label: "Tue",
    date: 8,
    pastSummary: { mood: "good", moodLabel: "Feeling good", time: "8:40 AM", completedCount: 4, totalCount: 4 },
  },
  {
    key: "wed",
    label: "Wed",
    date: 9,
    pastSummary: { mood: "okay", moodLabel: "Feeling okay", time: "8:35 AM", completedCount: 3, totalCount: 4 },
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

const SEED_EVENTS: FeedEvent[] = [
  { id: 2, kind: "meds", title: "Morning medication", detail: "Morning tablets", time: "9:00 AM" },
  { id: 1, kind: "checkin", title: "Morning check-in", detail: "Feeling good", time: "8:30 AM", mood: "good" },
]

const SEED_ROUTINES: RoutineItem[] = [
  {
    id: "water",
    title: "Drink a glass of water",
    streak: 5,
    duration: "5 min",
    tone: "peach",
    icon: "water",
    done: true,
    doneTime: "8:15 AM",
  },
  {
    id: "meds",
    title: "Morning medication",
    streak: 6,
    duration: "5 min",
    tone: "sage",
    icon: "meds",
    done: true,
    doneTime: "9:00 AM",
  },
  {
    id: "stretch",
    title: "Stretch for 10 minutes",
    streak: 4,
    duration: "10 min",
    tone: "lilac",
    icon: "stretch",
    done: false,
  },
  {
    id: "walk",
    title: "Go for a short walk",
    streak: 3,
    duration: "15 min",
    tone: "peach",
    icon: "walk",
    done: false,
  },
]

const QUIET_ROUTINES: RoutineItem[] = SEED_ROUTINES.map((r) => ({
  ...r,
  done: false,
  doneTime: undefined,
}))

export function nowLabel() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
}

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
  medsTaken: FeedEvent | undefined
  walkDone: FeedEvent | undefined
  sosActive: boolean
  unread: number
  notice: string | null

  reminderEnabled: boolean
  reminderTime: string
  setReminderTime: (time: string) => void
  toggleReminder: () => void

  nudgeSent: boolean
  sendNudge: () => void
  clearNudge: () => void

  addEvent: (e: Omit<FeedEvent, "id" | "time">, notify?: string) => void
  toggleRoutine: (id: string) => void
  addRoutine: (title: string, duration: string) => void
  raiseSos: () => void
  resolveSos: () => void
  markRead: () => void
  resetToQuietMorning: () => void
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
  const [reminderTime, setReminderTimeState] = useState("9:00 AM")
  const [nudgeSent, setNudgeSent] = useState(false)

  const setReminderTime = useCallback((time: string) => {
    setReminderTimeState(time)
    setReminderEnabled(true)
  }, [])

  const addEvent = useCallback((e: Omit<FeedEvent, "id" | "time">, notify?: string) => {
    setEvents((prev) => [{ ...e, id: Date.now(), time: nowLabel() }, ...prev])
    if (e.kind === "checkin") setNudgeSent(false)
    if (notify) {
      setUnread((n) => n + 1)
      setNotice(notify)
    }
  }, [])

  const toggleRoutine = useCallback(
    (id: string) => {
      const target = routines.find((r) => r.id === id)
      if (!target) return
      const nextDone = !target.done
      const time = nowLabel()

      setRoutines((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                done: nextDone,
                doneTime: nextDone ? time : undefined,
                streak: nextDone ? r.streak + 1 : Math.max(0, r.streak - 1),
              }
            : r
        )
      )

      if (nextDone) {
        const kind: EventKind = id === "meds" ? "meds" : id === "walk" ? "walk" : "routine"
        const detail = id === "meds" ? "Morning tablets" : id === "walk" ? "Short walk" : `${target.duration} completed`
        const notifyMsg =
          id === "meds"
            ? `${parentName} took the morning medication`
            : id === "walk"
              ? `${parentName} went for a walk`
              : `${parentName} completed: ${target.title}`

        setEvents((prev) => [{ id: Date.now(), kind, title: target.title, detail, time }, ...prev])
        setUnread((n) => n + 1)
        setNotice(notifyMsg)
      }
    },
    [routines, parentName]
  )

  const addRoutine = useCallback((title: string, duration: string) => {
    const clean = title.trim()
    if (!clean) return
    const tones: RoutineTone[] = ["peach", "sage", "lilac", "sun"]
    const tone = tones[Math.floor(Math.random() * tones.length)]
    setRoutines((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        title: clean,
        streak: 1,
        duration: duration.trim() || "10 min",
        tone,
        icon: "custom",
        done: false,
      },
    ])
  }, [])

  const toggleReminder = useCallback(() => {
    setReminderEnabled((prev) => {
      if (!prev) {
        setReminderTimeState("9:00 AM")
        return true
      }
      if (reminderTime === "9:00 AM") {
        setReminderTimeState("8:30 AM")
        return true
      }
      return false
    })
  }, [reminderTime])

  const sendNudge = useCallback(() => {
    setNudgeSent(true)
    setEvents((prev) => [
      {
        id: Date.now(),
        kind: "nudge",
        title: "Sent a gentle hello",
        detail: `To ${parentName}`,
        time: nowLabel(),
      },
      ...prev,
    ])
  }, [parentName])

  const clearNudge = useCallback(() => setNudgeSent(false), [])

  const raiseSos = useCallback(() => {
    setSosActive(true)
    addEvent(
      { kind: "sos", title: "Asked for help", detail: "Emergency call started" },
      `${parentName} pressed Call for help`
    )
  }, [addEvent, parentName])

  const resolveSos = useCallback(() => {
    setSosActive(false)
    setNotice(null)
  }, [])

  const markRead = useCallback(() => setUnread(0), [])

  const resetToQuietMorning = useCallback(() => {
    setEvents([])
    setRoutines(QUIET_ROUTINES)
    setSelectedDay(TODAY_KEY)
    setSosActive(false)
    setUnread(0)
    setNotice(null)
    setNudgeSent(false)
  }, [])

  const resetAll = useCallback(() => {
    setRole("child")
    setChildScreen("welcome")
    setParentScreen("welcome")
    setParentName("Mom")
    setChildName(CHILD_NAME)
    setSelectedDay(TODAY_KEY)
    setEvents(SEED_EVENTS)
    setRoutines(SEED_ROUTINES)
    setSosActive(false)
    setUnread(0)
    setNotice(null)
    setReminderEnabled(true)
    setReminderTimeState("9:00 AM")
    setNudgeSent(false)
  }, [])

  const value = useMemo<Store>(() => {
    const chrono = [...events].reverse()
    const medsRoutine = routines.find((r) => r.id === "meds")
    const walkRoutine = routines.find((r) => r.id === "walk")
    const medsEvent = events.find((e) => e.kind === "meds")
    const walkEvent = events.find((e) => e.kind === "walk")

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
      checkIns: chrono.filter((e) => e.kind === "checkin"),
      medsTaken: medsRoutine?.done
        ? (medsEvent ?? {
            id: 901,
            kind: "meds",
            title: "Morning medication",
            detail: "Morning tablets",
            time: medsRoutine.doneTime ?? "9:00 AM",
          })
        : undefined,
      walkDone: walkRoutine?.done
        ? (walkEvent ?? {
            id: 902,
            kind: "walk",
            title: "Go for a short walk",
            detail: "Short walk",
            time: walkRoutine.doneTime ?? "10:15 AM",
          })
        : undefined,
      sosActive,
      unread,
      notice,
      reminderEnabled,
      reminderTime,
      setReminderTime,
      toggleReminder,
      nudgeSent,
      sendNudge,
      clearNudge,
      addEvent,
      toggleRoutine,
      addRoutine,
      raiseSos,
      resolveSos,
      markRead,
      resetToQuietMorning,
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
    nudgeSent,
    sendNudge,
    clearNudge,
    addEvent,
    toggleRoutine,
    addRoutine,
    raiseSos,
    resolveSos,
    markRead,
    resetToQuietMorning,
    resetAll,
  ])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNearby() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useNearby must be used inside NearbyProvider")
  return ctx
}
