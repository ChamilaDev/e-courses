import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type IconTileProps = {
  children: ReactNode
  /** px */
  size?: number
  /** Colours from data (category tiles); otherwise style with className */
  bg?: string
  fg?: string
  className?: string
}

/** Rounded square holding a glyph or icon (categories, career paths, benefits). Decorative. */
export function IconTile({ children, size = 52, bg, fg, className }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-[14px] font-display font-bold", className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.31), backgroundColor: bg, color: fg }}
    >
      {children}
    </span>
  )
}
