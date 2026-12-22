import type { Metadata } from "next"

import { Prototype } from "@/components/nearby-v2/prototype"

export const metadata: Metadata = {
  title: "Nearby v2 · stay close to parents who live far away",
  description: "Prototype with missed check-in escalation, parent-controlled privacy, care circle and SMS check-ins.",
}

export default function Page() {
  return <Prototype />
}
