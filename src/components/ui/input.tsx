import * as React from "react"
import { cn } from "@/lib/utils"

/** 48px input · radius 12 · line-2 border · indigo focus ring (DESIGN.md → Layout / Header search). */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-lg border border-line-2 bg-surface px-4 text-[15px] text-ink",
        "transition-[border-color,box-shadow] duration-200 outline-none",
        "placeholder:text-ink-3",
        "hover:border-ink-4",
        "focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15 focus-visible:outline-none",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-sunken disabled:opacity-60",
        "aria-invalid:border-red aria-invalid:focus-visible:ring-red/15",
        className
      )}
      {...props}
    />
  )
}

export { Input }
