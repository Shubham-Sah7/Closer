import type { Metadata } from "next"

import { Prototype } from "@/components/nearby/prototype"

export const metadata: Metadata = {
  title: "Nearby · stay close to parents who live far away",
  description: "Daily check-ins, reminders and one-tap help for ageing parents and the family who live away.",
}

export default function Page() {
  return <Prototype />
}
