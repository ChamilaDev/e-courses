import { Heart, MonitorPlay, Settings, type LucideIcon } from "lucide-react"

export type AccountLink = { label: string; to?: string; icon: LucideIcon }

/** Avatar dropdown and mobile menu share these. "Account settings" has no page in the demo. */
export const accountLinks: AccountLink[] = [
  { label: "My learning", to: "/my-learning", icon: MonitorPlay },
  { label: "Wishlist", to: "/my-learning?tab=wishlist", icon: Heart },
  { label: "Account settings", icon: Settings },
]
