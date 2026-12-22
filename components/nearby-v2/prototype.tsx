"use client"

import Link from "next/link"
import { BellRing, ChevronDown, CircleAlert, FileText, MessageCircle, RotateCcw, SunMedium } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { ChildApp } from "./child-app"
import { ParentApp } from "./parent-app"
import { PhoneFrame } from "./shared"
import {
  type AppScreen,
  NearbyProvider,
  type Role,
  useNearby,
} from "./store"

export function Prototype() {
  return (
    <NearbyProvider>
      <Stage />
    </NearbyProvider>
  )
}

function Stage() {
  const { role } = useNearby()
  return (
    <main className="relative min-h-svh overflow-hidden bg-[#ECE7DF] md:flex md:items-center md:justify-center md:px-6 md:pt-16 md:pb-6">
      <Panel />

      <div className="relative z-10 md:shrink-0">
        <PhoneFrame>
          {/* Both apps stay mounted so each keeps its own in-progress state when you switch. */}
          <div className={cn("flex min-h-0 flex-1 flex-col", role !== "child" && "hidden")}>
            <ChildApp />
          </div>
          <div className={cn("flex min-h-0 flex-1 flex-col", role !== "parent" && "hidden")}>
            <ParentApp />
          </div>
        </PhoneFrame>
      </div>
    </main>
  )
}

function Panel() {
  const {
    role,
    setRole,
    parentName,
    childName,
    notice,
    resetToQuietMorning,
    scenarioMissed,
    scenarioSmsReply,
    resetAll,
    childScreen,
    setChildScreen,
    parentScreen,
    setParentScreen,
  } = useNearby()

  const roles: { key: Role; title: string; sub: string }[] = [
    { key: "child", title: childName, sub: "Bengaluru" },
    { key: "parent", title: parentName, sub: "Lucknow" },
  ]

  const currentScreenValue = role === "child" ? `child:${childScreen}` : `parent:${parentScreen}`

  const handleScreenChange = (value: string) => {
    const [targetRole, targetScreen] = value.split(":")
    if (targetRole === "child") {
      setRole("child")
      setChildScreen(targetScreen as AppScreen)
    } else if (targetRole === "parent") {
      setRole("parent")
      setParentScreen(targetScreen as AppScreen)
    }
  }

  return (
    <>
      {/* Compact control bar, top centre (all screen sizes) */}
      <div className="fixed top-2.5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white p-1 text-xs font-medium text-ink shadow-sm ring-1 ring-[#E6DFD5]">
        {roles.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => setRole(r.key)}
            className={cn(
              "rounded-full px-3 py-1 transition-colors",
              role === r.key ? "bg-ink font-semibold text-white" : "text-stone hover:text-ink"
            )}
          >
            {r.title}
            <span className="hidden font-normal opacity-70 md:inline"> · {r.sub}</span>
          </button>
        ))}
        <span className="h-4 w-px bg-[#E6DFD5]" aria-hidden />
        <ScreenSelect
          value={currentScreenValue}
          onValueChange={handleScreenChange}
          childName={childName}
          parentName={parentName}
          compact
        />
        <span className="hidden h-4 w-px bg-[#E6DFD5] md:block" aria-hidden />
        <button
          type="button"
          title="Quiet morning (no check-in yet)"
          aria-label="Quiet morning scenario"
          onClick={() => {
            resetToQuietMorning()
            setChildScreen("home")
            setParentScreen("home")
            setRole("child")
          }}
          className="hidden size-7 place-items-center rounded-full text-apricot hover:bg-sand md:grid"
        >
          <SunMedium className="size-3.5" strokeWidth={1.9} />
        </button>
        <button
          type="button"
          title="Missed check-in: no reply, automatic call unanswered"
          aria-label="Missed check-in scenario"
          onClick={scenarioMissed}
          className="hidden size-7 place-items-center rounded-full text-clay hover:bg-sand md:grid"
        >
          <CircleAlert className="size-3.5" strokeWidth={1.9} />
        </button>
        <button
          type="button"
          title={`${parentName} has no smartphone and replies to the SMS`}
          aria-label="SMS reply scenario"
          onClick={scenarioSmsReply}
          className="hidden size-7 place-items-center rounded-full text-[#6C4298] hover:bg-sand md:grid"
        >
          <MessageCircle className="size-3.5" strokeWidth={1.9} />
        </button>
        <button
          type="button"
          title="Reset"
          aria-label="Reset prototype"
          onClick={resetAll}
          className="hidden size-7 place-items-center rounded-full text-stone hover:bg-sand hover:text-ink md:grid"
        >
          <RotateCcw className="size-3.5" strokeWidth={1.9} />
        </button>
        <span className="h-4 w-px bg-[#E6DFD5]" aria-hidden />
        <Link
          href="/case-study"
          className="inline-flex h-7 items-center gap-1 rounded-full bg-[#fee0c4] px-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-peach"
        >
          <FileText className="size-3" strokeWidth={2} />
          <span className="hidden sm:inline">Case study</span>
          <span className="sm:hidden">Notes</span>
        </Link>
      </div>

      {/* Small brand label + v1 link, top left (desktop only) */}
      <div className="fixed top-4 left-5 z-40 hidden items-center gap-2 text-xs md:flex">
        <span className="font-semibold text-ink">
          Nearby <span className="font-normal text-stone">· v2</span>
        </span>
        <Link
          href="/"
          className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone ring-1 ring-[#E6DFD5] transition-colors hover:text-ink"
        >
          View v1
        </Link>
      </div>

      {/* Push preview toast, bottom right (desktop only, only when there is one) */}
      {notice && (
        <div className="fixed right-5 bottom-5 z-40 hidden max-w-[260px] items-start gap-2.5 rounded-xl bg-ink px-3.5 py-3 text-xs text-white shadow-lg md:flex">
          <BellRing className="mt-0.5 size-4 shrink-0 text-sun" strokeWidth={1.8} />
          <span className="leading-snug">
            <span className="block text-[10.5px] text-[#C8C0B8]">Notification</span>
            <span className="font-medium">{notice}</span>
          </span>
        </div>
      )}
    </>
  )
}

function ScreenSelect({
  value,
  onValueChange,
  childName,
  parentName,
  compact = false,
}: {
  value: string
  onValueChange: (value: string) => void
  childName: string
  parentName: string
  compact?: boolean
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectPrimitive.Trigger
        aria-label="Select screen"
        className={cn(
          "inline-flex items-center justify-between gap-2 whitespace-nowrap transition-colors outline-none select-none",
          compact
            ? "h-7 rounded-full bg-sand px-2.5 text-xs font-medium text-ink hover:bg-[#E4DBCE]"
            : "h-10 w-full rounded-lg border border-[#E2DAD0] bg-white px-3.5 text-[13px] font-medium text-ink hover:border-[#CFC5B9] focus-visible:ring-2 focus-visible:ring-ink"
        )}
      >
        <SelectValue placeholder="Choose screen" />
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="size-3.5 shrink-0 text-stone" strokeWidth={2} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectContent
        position="popper"
        align={compact ? "end" : "start"}
        className={cn(
          "rounded-lg border-[#E2DAD0] bg-white p-1 text-ink shadow-md ring-0",
          compact ? "min-w-[180px]" : "w-(--radix-select-trigger-width)"
        )}
      >
        <SelectGroup>
          <SelectLabel className="px-2 py-1 text-[11px] font-medium text-stone">
            {childName}
          </SelectLabel>
          <SelectItem value="child:welcome" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Welcome
          </SelectItem>
          <SelectItem value="child:setup" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Setup
          </SelectItem>
          <SelectItem value="child:home" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Home
          </SelectItem>
          <SelectItem value="child:routine" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Routine
          </SelectItem>
          <SelectItem value="child:activity" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Activity
          </SelectItem>
          <SelectItem value="child:help" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Family
          </SelectItem>
        </SelectGroup>
        <SelectSeparator className="my-1 bg-[#EFE8DE]" />
        <SelectGroup>
          <SelectLabel className="px-2 py-1 text-[11px] font-medium text-stone">
            {parentName}
          </SelectLabel>
          <SelectItem value="parent:welcome" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Welcome
          </SelectItem>
          <SelectItem value="parent:setup" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Setup
          </SelectItem>
          <SelectItem value="parent:home" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Today
          </SelectItem>
          <SelectItem value="parent:routine" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Routine
          </SelectItem>
          <SelectItem value="parent:activity" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Family
          </SelectItem>
          <SelectItem value="parent:help" className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium focus:bg-[#F5EFE7] focus:text-ink">
            Help
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
