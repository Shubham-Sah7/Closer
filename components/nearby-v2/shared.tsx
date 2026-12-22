"use client"

import { useEffect, useState } from "react"
import {
  Activity,
  ArrowRight,
  BatteryFull,
  Check,
  CircleAlert,
  Clock,
  Lock,
  MessageCircle,
  Mic,
  PhoneOff,
  Plus,
  Send,
  Signal,
  Sun,
  Users,
  Wifi,
  X,
} from "lucide-react"
import type { ComponentType } from "react"

import { cn } from "@/lib/utils"
import {
  CapsulePillIcon,
  FootstepsIcon,
  NavPhoneIcon,
  StretchIcon,
  WaterGlassIcon,
} from "./icons"
import { PortraitArtwork, ReminderBellArtwork, WelcomeArtwork } from "./illustrations"
import {
  TODAY_DATE_LABEL,
  TODAY_KEY,
  WEEK_DAYS,
  type FeedEvent,
  type RoutineItem,
  type RoutineTone,
} from "./store"

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-svh w-full flex-col overflow-hidden bg-cream text-ink md:h-[832px] md:w-[395px] md:rounded-[40px] md:border-[10px] md:border-[#1E1A17] md:shadow-[0_20px_45px_-20px_rgba(35,30,25,0.18)]">
      <div className="flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[13px] font-semibold tracking-tight text-ink">
        <span>9:41</span>
        <span className="flex items-center gap-1.5">
          <Signal className="size-3.5" />
          <Wifi className="size-3.5" />
          <BatteryFull className="size-4" />
        </span>
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

export function Avatar({
  variant = "parent",
  className,
}: {
  variant?: "parent" | "child"
  name?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "relative inline-flex size-11 shrink-0 overflow-hidden rounded-full bg-sand",
        className
      )}
    >
      <PortraitArtwork variant={variant} />
    </span>
  )
}

/**
 * Clean 7-day week selector matching both reference screens.
 */
export function WeekCalendarStrip({
  selectedDay,
  onSelectDay,
  accent = "dark",
}: {
  selectedDay: string
  onSelectDay: (key: string) => void
  accent?: "amber" | "dark"
}) {
  return (
    <div className="grid grid-cols-7 gap-1 text-center">
      {WEEK_DAYS.map((day) => {
        const active = selectedDay === day.key
        return (
          <button
            key={day.key}
            type="button"
            onClick={() => onSelectDay(day.key)}
            className="group flex flex-col items-center gap-1.5 py-0.5 focus:outline-none"
          >
            <span
              className={cn(
                "text-[11px] transition-colors",
                active ? "font-semibold text-ink" : "font-medium text-stone group-hover:text-ink"
              )}
            >
              {day.label}
            </span>
            <span
              className={cn(
                "grid size-9 place-items-center rounded-full text-[13px] font-semibold transition-all",
                active
                  ? accent === "amber"
                    ? "bg-sun text-ink"
                    : "bg-ink text-white"
                  : "bg-white text-ink group-hover:bg-sand"
              )}
            >
              {day.date}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const TONE_BOX: Record<RoutineTone, string> = {
  peach: "bg-[#FDE6D3] text-[#C86628]",
  sage: "bg-[#E6F1D5] text-[#4E7E3E]",
  lilac: "bg-[#F2E3FA] text-[#8353B0]",
  sun: "bg-[#FFF1C9] text-[#B57B14]",
}

type GlyphComponent = ComponentType<{ className?: string }>

const ROUTINE_ICON: Record<RoutineItem["icon"], GlyphComponent> = {
  water: WaterGlassIcon,
  meds: CapsulePillIcon,
  stretch: StretchIcon,
  walk: FootstepsIcon,
  custom: Sun,
}

/**
 * Vertical dotted timeline list matching the "Daily routine" reference screen.
 */
export function RoutineTimeline({
  items,
  onToggle,
  interactive = false,
}: {
  items: RoutineItem[]
  onToggle?: (id: string) => void
  interactive?: boolean
}) {
  return (
    <ol className="space-y-3">
      {items.map((item, idx) => {
        const Icon = ROUTINE_ICON[item.icon]
        const isLast = idx === items.length - 1
        const card = (
          <div className="flex flex-1 items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 text-left transition-transform group-active:scale-[0.99]">
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", TONE_BOX[item.tone])}>
              <Icon className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-semibold text-ink">{item.title}</p>
              <p className="mt-0.5 text-[11px] font-medium text-stone">
                Streak {item.streak} {item.streak === 1 ? "day" : "days"}
              </p>
            </div>
            <div className="flex w-[56px] shrink-0 flex-col items-center justify-center border-l border-[#F2ECE3] pl-3 text-stone">
              <Clock className="size-3.5 text-stone" strokeWidth={1.8} />
              <span className="mt-1 text-[10.5px] font-medium text-stone">{item.duration}</span>
            </div>
          </div>
        )

        return (
          <li key={item.id} className="relative flex items-center gap-3">
            {!isLast && (
              <span
                aria-hidden
                className="absolute top-[calc(50%+12px)] left-[9px] h-[calc(100%-12px)] border-l-[1.5px] border-dashed border-[#DDD5CA]"
              />
            )}
            <span
              className={cn(
                "relative z-10 grid size-5 shrink-0 place-items-center rounded-full transition-colors",
                item.done
                  ? "bg-apricot text-white"
                  : "border-[1.5px] border-[#CFC7BD] bg-cream"
              )}
            >
              {item.done && <Check className="size-3" strokeWidth={2.75} />}
            </span>
            {interactive && onToggle ? (
              <button
                type="button"
                onClick={() => onToggle(item.id)}
                className="group flex min-w-0 flex-1 focus:outline-none"
              >
                {card}
              </button>
            ) : (
              <div className="flex min-w-0 flex-1">{card}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export function PastDayBanner({
  selectedDay,
  onBackToToday,
}: {
  selectedDay: string
  onBackToToday: () => void
}) {
  if (selectedDay === TODAY_KEY) return null
  const day = WEEK_DAYS.find((d) => d.key === selectedDay)
  if (!day) return null

  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3">
      <div>
        <p className="text-xs font-semibold text-ink">
          {day.label}, {day.date} March
        </p>
        <p className="mt-0.5 text-[11px] text-stone">
          {day.pastSummary
            ? `${day.pastSummary.moodLabel} at ${day.pastSummary.time} · ${day.pastSummary.completedCount}/${day.pastSummary.totalCount} routines`
            : "Upcoming day"}
        </p>
      </div>
      <button
        type="button"
        onClick={onBackToToday}
        className="shrink-0 rounded-full bg-sand px-3 py-1 text-[11px] font-semibold text-ink"
      >
        Today
      </button>
    </div>
  )
}

export type HighlightItem = {
  label: string
  icon: GlyphComponent
  tone: string
}

export function WelcomeTemplate({
  headline,
  highlights,
  ctaLabel = "Get started",
  onGetStarted,
}: {
  headline: string
  highlights: HighlightItem[]
  ctaLabel?: string
  onGetStarted: () => void
}) {
  return (
    <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-6 pt-3 pb-6">
      <div className="flex-1">
        <p className="text-sm font-bold tracking-tight text-espresso">Nearby</p>

        <div className="mt-3">
          <WelcomeArtwork />
        </div>

        <h1 className="mt-4 text-[23px] leading-[1.2] font-bold tracking-tight text-ink">
          {headline}
        </h1>

        <ul className="mt-4 space-y-2">
          {highlights.map(({ label, icon: Icon, tone }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink"
            >
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-xl", tone)}>
                <Icon className="size-[18px]" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onGetStarted}
        className="mt-4 flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform active:scale-[0.98]"
      >
        {ctaLabel} <ArrowRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  )
}

export function RoutineTemplate({
  greeting,
  avatarVariant,
  selectedDay,
  onSelectDay,
  bannerTitle,
  bannerBody,
  bannerActionLabel,
  onBannerAction,
  routines,
  interactive,
  onToggleRoutine,
  onAddRoutine,
  addSheetTitle,
  addPlaceholder,
}: {
  greeting: string
  avatarVariant: "parent" | "child"
  selectedDay: string
  onSelectDay: (key: string) => void
  bannerTitle: string
  bannerBody: string
  bannerActionLabel: string
  onBannerAction: () => void
  routines: RoutineItem[]
  interactive: boolean
  onToggleRoutine?: (id: string) => void
  onAddRoutine: (title: string, duration: string) => void
  addSheetTitle: string
  addPlaceholder: string
}) {
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState("")
  const [duration, setDuration] = useState("10 min")

  const doneCount = routines.filter((r) => r.done).length

  const submitRoutine = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAddRoutine(title, duration)
    setTitle("")
    setDuration("10 min")
    setAdding(false)
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-20">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] leading-tight font-bold tracking-tight text-ink">
              {greeting}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-stone">{TODAY_DATE_LABEL}</p>
          </div>
          <Avatar variant={avatarVariant} />
        </header>

        <div className="mt-4">
          <WeekCalendarStrip
            selectedDay={selectedDay}
            onSelectDay={onSelectDay}
            accent="dark"
          />
          <PastDayBanner selectedDay={selectedDay} onBackToToday={() => onSelectDay(TODAY_KEY)} />
        </div>

        {/* Peach Reminder Banner Card matched seamlessly to bell artwork edge (#fee0c4) */}
        <section className="mt-4 flex items-center justify-between gap-2 rounded-[18px] bg-[#fee0c4] px-4.5 py-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-[15.5px] font-bold text-ink">{bannerTitle}</h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#6E5644]">{bannerBody}</p>
            <button
              type="button"
              onClick={onBannerAction}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-1.5 text-[11.5px] font-semibold text-white transition-transform active:scale-95"
            >
              {bannerActionLabel}
            </button>
          </div>
          <ReminderBellArtwork />
        </section>

        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15.5px] font-bold text-ink">Daily routine</h2>
            <span className="text-xs font-medium text-stone">
              {doneCount} of {routines.length}
            </span>
          </div>
          <RoutineTimeline items={routines} onToggle={onToggleRoutine} interactive={interactive} />
        </section>
      </div>

      <button
        type="button"
        onClick={() => setAdding(true)}
        aria-label={addSheetTitle}
        className="absolute right-5 bottom-4 z-20 grid size-12 place-items-center rounded-full bg-espresso text-white shadow-sm transition-transform active:scale-95"
      >
        <Plus className="size-5" strokeWidth={2.2} />
      </button>

      {adding && (
        <div className="absolute inset-0 z-30 flex flex-col justify-between bg-cream p-5">
          <form onSubmit={submitRoutine} className="flex flex-1 flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-ink">{addSheetTitle}</h3>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="grid size-9 place-items-center rounded-full bg-sand text-ink"
              >
                <X className="size-4" />
              </button>
            </div>
            <label className="mt-6 block text-xs font-semibold text-stone">Routine title</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value.slice(0, 40))}
              placeholder={addPlaceholder}
              className="mt-2 h-12 w-full rounded-xl border border-sand bg-white px-3.5 text-sm outline-none focus:border-ink"
            />
            <label className="mt-5 block text-xs font-semibold text-stone">Duration</label>
            <div className="mt-2 flex gap-2">
              {["5 min", "10 min", "15 min"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDuration(d)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    duration === d ? "bg-espresso text-white" : "bg-white text-stone"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={!title.trim()}
              className="mt-auto h-12 w-full rounded-full bg-espresso text-sm font-semibold text-white disabled:opacity-40"
            >
              Add routine
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

const KIND_STYLE: Record<FeedEvent["kind"], { icon: GlyphComponent; tile: string }> = {
  checkin: { icon: Sun, tile: "bg-sun-soft text-[#A36D08]" },
  meds: { icon: CapsulePillIcon, tile: "bg-moss-soft text-moss" },
  walk: { icon: FootstepsIcon, tile: "bg-lilac text-[#7D4EAA]" },
  voice: { icon: Mic, tile: "bg-blush text-clay-deep" },
  call: { icon: NavPhoneIcon, tile: "bg-sand text-espresso" },
  sos: { icon: NavPhoneIcon, tile: "bg-clay-soft text-clay-deep" },
  routine: { icon: Activity, tile: "bg-peach text-espresso" },
  nudge: { icon: Send, tile: "bg-peach text-espresso" },
  message: { icon: MessageCircle, tile: "bg-peach text-espresso" },
  missed: { icon: CircleAlert, tile: "bg-clay-soft text-clay-deep" },
  escalate: { icon: Users, tile: "bg-lilac text-[#6C4298]" },
  handled: { icon: Check, tile: "bg-moss-soft text-moss" },
  privacy: { icon: Lock, tile: "bg-sand text-espresso" },
}

/** One-line summary of the extra check-in answers, e.g. "Slept okay · Ate breakfast · BP 132/84". */
export function describeAnswers(e: FeedEvent) {
  const a = e.answers
  if (!a) return null
  const parts: string[] = []
  if (a.sleep) parts.push(`Slept ${a.sleep}`)
  if (a.meals !== undefined) parts.push(a.meals ? "Ate breakfast" : "Skipped breakfast")
  if (a.pain) parts.push("Some pain")
  if (a.bp) parts.push(`BP ${a.bp}`)
  return parts.length ? parts.join(" · ") : null
}

export function ActivityTemplate({
  title,
  subtitle,
  emptyTitle,
  emptyBody,
  events,
  avatarVariant,
}: {
  title: string
  subtitle: string
  emptyTitle: string
  emptyBody: string
  events: FeedEvent[]
  avatarVariant: "parent" | "child"
}) {
  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">{title}</h1>
          <p className="mt-0.5 text-xs font-medium text-stone">{subtitle}</p>
        </div>
        <Avatar variant={avatarVariant} />
      </header>

      {events.length === 0 ? (
        <div className="mt-12 rounded-[16px] bg-white p-8 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-peach text-espresso">
            <Clock className="size-5" strokeWidth={1.8} />
          </span>
          <p className="mt-3 text-sm font-semibold text-ink">{emptyTitle}</p>
          <p className="mt-1 text-xs leading-relaxed text-stone">{emptyBody}</p>
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {events.map((e) => {
            const cfg = KIND_STYLE[e.kind]
            const Icon = cfg.icon
            const alert = e.kind === "sos" || e.kind === "missed" || e.mood === "not-great" || !!e.answers?.pain
            const extra = describeAnswers(e)
            return (
              <li key={e.id} className="rounded-[14px] bg-white px-3.5 py-3">
               <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-xl",
                    alert ? "bg-clay-soft text-clay-deep" : cfg.tile
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-ink">{e.title}</p>
                  <p className="truncate text-[11px] font-medium text-stone">
                    {e.detail}
                    {e.via === "sms" ? " · by SMS" : e.via === "call" ? " · by phone" : ""}
                  </p>
                </div>
                <div className="flex w-[64px] shrink-0 flex-col items-end border-l border-[#F2ECE3] pl-3 text-[11px] font-medium text-stone tabular-nums">
                  <span>{e.time}</span>
                </div>
               </div>
                {(extra || e.note) && (
                  <div className="mt-2 ml-13 space-y-1">
                    {extra && <p className="text-[11px] text-stone">{extra}</p>}
                    {e.note && <p className="rounded-lg bg-cream px-2.5 py-1.5 text-[11.5px] text-ink">&ldquo;{e.note}&rdquo;</p>}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export type NavItem = {
  key: string
  label: string
  icon: ComponentType<{ filled?: boolean; className?: string }>
  badge?: number
  tone?: "danger"
}

export function BottomNav({
  items,
  active,
  onChange,
  centerAction,
}: {
  items: NavItem[]
  active: string
  onChange: (key: string) => void
  centerAction?: { icon: GlyphComponent; label: string; onClick: () => void }
}) {
  const renderTab = ({ key, label, icon: Icon, badge, tone }: NavItem) => {
    const on = key === active
    return (
      <button
        key={key}
        type="button"
        onClick={() => onChange(key)}
        className={cn(
          "relative flex min-w-0 flex-1 flex-col items-center gap-1 py-1 text-[10.5px] transition-colors",
          on ? "font-semibold text-ink" : "font-medium text-stone hover:text-ink",
          tone === "danger" && !on && "text-clay"
        )}
      >
        <Icon
          filled={on}
          className={cn(
            "size-[22px] transition-colors",
            on && tone === "danger" && "text-clay-deep"
          )}
        />
        <span className="truncate">{label}</span>
        {badge ? (
          <span className="absolute -top-0.5 right-[calc(50%-16px)] grid min-w-4 place-items-center rounded-full bg-apricot px-1 text-[9.5px] leading-4 font-bold text-white">
            {badge}
          </span>
        ) : null}
      </button>
    )
  }

  const CenterIcon = centerAction?.icon
  const mid = Math.floor(items.length / 2)

  return (
    <nav className="relative shrink-0 border-t border-[#ECE4D9] bg-white px-2 pt-2 pb-2">
      <div className="flex items-end">
        {centerAction && CenterIcon ? (
          <>
            {items.slice(0, mid).map(renderTab)}
            <div className="flex flex-1 justify-center">
              <button
                type="button"
                onClick={centerAction.onClick}
                aria-label={centerAction.label}
                className="-mt-4 grid size-11 place-items-center rounded-full bg-sun text-ink shadow-xs transition-transform active:scale-95"
              >
                <CenterIcon className="size-5" />
              </button>
            </div>
            {items.slice(mid).map(renderTab)}
          </>
        ) : (
          items.map(renderTab)
        )}
      </div>
      <div aria-hidden className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-[#CFC7BD]" />
    </nav>
  )
}

/** Full-screen "calling" state, used by both the child and the parent. */
export function CallOverlay({
  name,
  subtitle,
  onEnd,
  urgent,
  avatarVariant = "parent",
}: {
  name: string
  subtitle?: string
  onEnd: () => void
  urgent?: boolean
  avatarVariant?: "parent" | "child"
}) {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const connected = seconds >= 3
  const mm = String(Math.floor((seconds - 3) / 60)).padStart(1, "0")
  const ss = String((seconds - 3) % 60).padStart(2, "0")

  return (
    <div
      className={cn(
        "absolute inset-0 z-40 flex flex-col items-center justify-between px-8 pt-20 pb-14 text-white",
        urgent ? "bg-clay-deep" : "bg-[#231E1B]"
      )}
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <span
          className={cn(
            "relative grid size-28 place-items-center rounded-full p-1.5",
            urgent ? "bg-[#98311C]" : "bg-[#38312C]"
          )}
        >
          {!connected && (
            <span
              className={cn(
                "absolute inset-0 animate-ping rounded-full",
                urgent ? "bg-[#98311C]" : "bg-[#38312C]"
              )}
            />
          )}
          <span className="relative size-full overflow-hidden rounded-full">
            <PortraitArtwork variant={avatarVariant} />
          </span>
        </span>
        <div>
          <p className="text-2xl font-bold tracking-tight">{name}</p>
          <p className="mt-1.5 text-sm font-medium text-[#D5CDC5] tabular-nums">
            {connected ? `${mm}:${ss}` : (subtitle ?? "Calling…")}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onEnd}
        aria-label="End call"
        className="grid size-16 place-items-center rounded-full bg-[#E14635] transition-transform active:scale-95"
      >
        <PhoneOff className="size-7" />
      </button>
    </div>
  )
}
