import * as React from "react"
import { cn } from "@/lib/utils"

type ChipProps = React.ComponentProps<"button"> & {
  /** Selected state; sets aria-pressed */
  active?: boolean
}

/** 36px pill toggle (DESIGN.md → Chip). Active = ink background, white text. */
function Chip({ active = false, className, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      data-slot="chip"
      className={cn(
        "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-line-2 bg-surface px-3.5 text-sm font-medium whitespace-nowrap text-ink-2",
        "transition-colors duration-200 outline-none hover:border-brand hover:text-brand",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export { Chip }
