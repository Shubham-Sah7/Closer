import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement> & {
  filled?: boolean
}

/**
 * Rounded house icon with crisp doorway cutout when filled (matching Reference 1).
 */
export function NavHomeIcon({ filled, className, ...props }: IconProps) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path
          d="M4.5 10.6C4.5 9.88 4.84 9.2 5.42 8.77L10.62 4.92C11.44 4.31 12.56 4.31 13.38 4.92L18.58 8.77C19.16 9.2 19.5 9.88 19.5 10.6V18.2C19.5 19.47 18.47 20.5 17.2 20.5H14.5V15.2C14.5 14.26 13.74 13.5 12.8 13.5H11.2C10.26 13.5 9.5 14.26 9.5 15.2V20.5H6.8C5.53 20.5 4.5 19.47 4.5 18.2V10.6Z"
          fill="currentColor"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M4.5 10.6C4.5 9.88 4.84 9.2 5.42 8.77L10.62 4.92C11.44 4.31 12.56 4.31 13.38 4.92L18.58 8.77C19.16 9.2 19.5 9.88 19.5 10.6V18.2C19.5 19.47 18.47 20.5 17.2 20.5H6.8C5.53 20.5 4.5 19.47 4.5 18.2V10.6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.75 20.5V15.25C9.75 14.42 10.42 13.75 11.25 13.75H12.75C13.58 13.75 14.25 14.42 14.25 15.25V20.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Clean calendar tab icon with solid top bar when filled.
 */
export function NavRoutineIcon({ filled, className, ...props }: IconProps) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path d="M8 3.5V5.5M16 3.5V5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="4" y="5.5" width="16" height="15" rx="4" fill="currentColor" />
        <path d="M8 10.5H16" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9" cy="14.2" r="1.15" fill="#FFFFFF" />
        <circle cx="12" cy="14.2" r="1.15" fill="#FFFFFF" />
        <circle cx="15" cy="14.2" r="1.15" fill="#FFFFFF" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="4" y="5.5" width="16" height="15" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 3.5V6M16 3.5V6M4.5 10H19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9" cy="14.5" r="1" fill="currentColor" />
      <circle cx="12" cy="14.5" r="1" fill="currentColor" />
      <circle cx="15" cy="14.5" r="1" fill="currentColor" />
    </svg>
  )
}

/**
 * Journal / Updates card icon matching Reference 1's "Journey" icon aesthetic.
 */
export function NavActivityIcon({ filled, className, ...props }: IconProps) {
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <rect x="5" y="4.5" width="14" height="16" rx="3.5" fill="currentColor" />
        <rect x="9" y="2.8" width="6" height="3" rx="1.5" fill="currentColor" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M8.5 11H15.5M8.5 14.8H13.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="5" y="4.8" width="14" height="15.7" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="9" y="3" width="6" height="3.2" rx="1.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 11.2H15.5M8.5 15H13.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Clean rounded phone handset icon for Care / Help tab.
 */
export function NavPhoneIcon({ filled, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M6.62 4.8C7.17 4.25 8.07 4.29 8.57 4.89L10.14 6.77C10.56 7.28 10.58 8.01 10.19 8.54L9.14 9.95C9.88 11.49 11.11 12.72 12.65 13.46L14.06 12.41C14.59 12.02 15.32 12.04 15.83 12.46L17.71 14.03C18.31 14.53 18.35 15.43 17.8 15.98L16.72 17.06C15.9 17.88 14.68 18.18 13.59 17.79C9.85 16.45 6.15 12.75 4.81 9.01C4.42 7.92 4.72 6.7 5.54 5.88L6.62 4.8Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Glass of water icon matching Reference 2's first routine tile.
 */
export function WaterGlassIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M6.5 5.5H17.5L16.1 17.8C15.98 18.77 15.16 19.5 14.18 19.5H9.82C8.84 19.5 8.02 18.77 7.9 17.8L6.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
      <path d="M7.3 11.2C8.8 10.3 10.4 10.3 12 11.2C13.6 12.1 15.2 12.1 16.7 11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Clean angled pill capsule icon for medication tile.
 */
export function CapsulePillIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect
        x="4.5"
        y="8.5"
        width="15"
        height="7"
        rx="3.5"
        transform="rotate(-40 12 12)"
        stroke="currentColor"
        strokeWidth="1.85"
      />
      <path d="M9.6 9.6L14.4 14.4" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Stretching / wellness motion icon matching Reference 2's 3rd tile.
 */
export function StretchIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="14.5" cy="6.2" r="2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5.5 18.2H17.5M8.5 14.5L12.3 10.7L15.6 13.3L18.5 11"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12.3 10.7L10.8 18" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Crisp pair of footprints icon matching Reference 2's walk tile.
 */
export function FootstepsIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M8.5 5.2C9.8 5.2 10.7 6.4 10.6 8.2C10.5 9.8 9.7 11.4 8.5 11.4C7.3 11.4 6.6 9.8 6.5 8.2C6.4 6.4 7.2 5.2 8.5 5.2Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="8.5" cy="14" r="1.2" fill="currentColor" />
      <path
        d="M15.5 9.8C16.8 9.8 17.7 11 17.6 12.8C17.5 14.4 16.7 16 15.5 16C14.3 16 13.6 14.4 13.5 12.8C13.4 11 14.2 9.8 15.5 9.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="15.5" cy="18.6" r="1.2" fill="currentColor" />
    </svg>
  )
}

/**
 * Friendly rounded mood face icons.
 */
export function MoodFaceIcon({
  mood,
  className,
}: {
  mood: "good" | "okay" | "not-great"
  className?: string
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.85" />
      <circle cx="9.2" cy="10.4" r="1.15" fill="currentColor" />
      <circle cx="14.8" cy="10.4" r="1.15" fill="currentColor" />
      {mood === "good" && (
        <path d="M8.8 14C9.7 15.5 14.3 15.5 15.2 14" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      )}
      {mood === "okay" && (
        <path d="M9.2 14.7H14.8" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      )}
      {mood === "not-great" && (
        <path d="M9.1 15.6C10.1 14.2 13.9 14.2 14.9 15.6" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      )}
    </svg>
  )
}
