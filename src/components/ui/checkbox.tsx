import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** 20px checkbox · radius 6 · fills indigo when checked, with a check that scales in (DESIGN.md → Filter option). */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-line-2 bg-surface text-white",
        "transition-[background-color,border-color] duration-200 outline-none",
        "after:absolute after:-inset-2",
        "hover:border-brand",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "data-checked:border-brand data-checked:bg-brand",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-red",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        forceMount
        className="grid place-content-center transition-[opacity,transform] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] data-unchecked:scale-50 data-unchecked:opacity-0 data-checked:scale-100 data-checked:opacity-100"
      >
        <CheckIcon className="size-3.5" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
