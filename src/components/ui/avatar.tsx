import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

type AvatarProps = {
  initials: string
  /** px */
  size?: number
  /** Colours from data (instructor and reviewer avatars). Defaults to deep indigo with white text. */
  bg?: string
  fg?: string
  className?: string
}

/** Round initials avatar. Decorative: put the person's name in text or an aria-label nearby. */
export function Avatar({ initials, size = 38, bg, fg, className }: AvatarProps) {
  const style: CSSProperties = { width: size, height: size, fontSize: Math.round(size * 0.34) }
  if (bg) style.backgroundColor = bg
  if (fg) style.color = fg
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-full font-bold select-none", !bg && "bg-deep", !fg && "text-white", className)}
      style={style}
    >
      {initials}
    </span>
  )
}
