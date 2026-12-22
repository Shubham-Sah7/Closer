"use client"

import { X } from "lucide-react"

import { cn } from "@/lib/utils"

/** Bottom sheet that slides over the current phone screen. Tap outside to close. */
export function Sheet({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="absolute inset-0 z-40 flex items-end bg-ink/30" onClick={onClose}>
      <div
        role="dialog"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="no-scrollbar max-h-[90%] w-full overflow-y-auto rounded-t-[22px] bg-cream p-5 pb-7"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-sand" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-ink">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs leading-relaxed text-stone">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-ink"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  )
}

export function Toggle({
  on,
  onChange,
  label,
  size = "md",
}: {
  on: boolean
  onChange: (next: boolean) => void
  label: string
  size?: "md" | "lg"
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn(
        "relative shrink-0 rounded-full transition-colors",
        size === "lg" ? "h-8 w-14" : "h-6 w-10",
        on ? "bg-moss" : "bg-[#D9D0C4]"
      )}
    >
      <span
        className={cn(
          "absolute top-1 left-1 rounded-full bg-white shadow-sm transition-transform",
          size === "lg" ? "size-6" : "size-4",
          on && (size === "lg" ? "translate-x-6" : "translate-x-4")
        )}
      />
    </button>
  )
}

export function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3.5 py-2 text-xs font-semibold transition-colors",
        active ? "bg-ink text-white" : "bg-white text-ink hover:bg-sand",
        className
      )}
    >
      {children}
    </button>
  )
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center justify-between">
      <h2 className="text-[15px] font-bold text-ink">{children}</h2>
      {action}
    </div>
  )
}

/** Big two-or-three-way choice used in the parent's check-in questions. */
export function BigChoice<T extends string | boolean>({
  value,
  options,
  onChange,
}: {
  value: T | undefined
  options: { value: T; label: string; tone?: "warn" }[]
  onChange: (v: T) => void
}) {
  return (
    <div className={cn("grid gap-2", options.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
      {options.map((o) => {
        const on = value === o.value
        return (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cn(
              "h-12 rounded-2xl text-[15px] font-semibold transition-colors",
              on ? (o.tone === "warn" ? "bg-clay text-white" : "bg-ink text-white") : "bg-white text-ink"
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
