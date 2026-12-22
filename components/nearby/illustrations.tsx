"use client"

import Image from "next/image"

/**
 * Uncropped 16:9 sunny rolling-hills artwork for the check-in hero card.
 */
export function CheckInCardArtwork() {
  return (
    <div className="relative w-full overflow-hidden bg-[#fec64d]">
      <Image
        src="/images/sun-hills.jpg"
        alt=""
        width={1344}
        height={756}
        sizes="340px"
        priority
        className="block h-auto w-full select-none"
      />
    </div>
  )
}

/**
 * Uncropped peach-backed ringing bell artwork for the reminder banner card.
 */
export function ReminderBellArtwork() {
  return (
    <div className="relative size-[76px] shrink-0 overflow-hidden rounded-xl bg-[#fee0c4]">
      <Image
        src="/images/reminder-bell.jpg"
        alt=""
        width={1024}
        height={1024}
        sizes="76px"
        className="block h-full w-full object-contain select-none"
      />
    </div>
  )
}

/**
 * Centered uncropped circular portrait for Parent or Child.
 */
export function PortraitArtwork({
  variant = "parent",
}: {
  variant?: "parent" | "child"
}) {
  const src = variant === "parent" ? "/images/avatar-mom.jpg" : "/images/avatar-rahul.jpg"
  const alt = variant === "parent" ? "Mom" : "Rahul"
  return (
    <Image
      src={src}
      alt={alt}
      width={1024}
      height={1024}
      sizes="96px"
      className="block h-full w-full object-contain select-none"
    />
  )
}

/**
 * Uncropped 16:9 onboarding crest artwork centered cleanly with zero cropping.
 */
export function WelcomeArtwork() {
  return (
    <div className="w-full overflow-hidden rounded-[16px] bg-[#fec64d]">
      <Image
        src="/images/sun-hills.jpg"
        alt=""
        width={1344}
        height={756}
        sizes="340px"
        priority
        className="block h-auto w-full select-none"
      />
    </div>
  )
}
