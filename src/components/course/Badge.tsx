import type { ReactNode } from "react"
import type { Badge as BadgeKind } from "@/data/courses"
import { cn } from "@/lib/utils"

export type TagTone = "best" | "top" | "new" | "off" | "neutral"

const tones: Record<TagTone, string> = {
  best: "bg-amber-bg text-amber-ink",
  top: "bg-brand-soft text-brand-ink",
  new: "bg-green-bg text-green",
  off: "bg-red-bg text-red",
  neutral: "bg-sunken text-ink-2",
}

/** 24px tag, radius 6, 12px/700 (DESIGN.md → Tag). */
export function Tag({ tone = "neutral", className, children }: { tone?: TagTone; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1 rounded-[6px] px-[9px] text-xs font-bold whitespace-nowrap",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

const badgeTone: Record<NonNullable<BadgeKind>, TagTone> = { Bestseller: "best", "Top rated": "top", New: "new" }

/** The course's Bestseller / Top rated / New badge, or nothing. */
export function CourseBadge({ badge, className }: { badge: BadgeKind; className?: string }) {
  if (!badge) return null
  return (
    <Tag tone={badgeTone[badge]} className={className}>
      {badge}
    </Tag>
  )
}
