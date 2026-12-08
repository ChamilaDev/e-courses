import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid w-full gap-2", className)} {...props} />
}

/** 20px radio · indigo ring and dot that scales in when checked. */
function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer relative flex aspect-square size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-line-2 bg-surface",
        "transition-[border-color] duration-200 outline-none",
        "after:absolute after:-inset-2",
        "hover:border-brand",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "data-checked:border-brand",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-red",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        forceMount
        className="size-2.5 rounded-full bg-brand transition-[opacity,transform] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] data-unchecked:scale-0 data-unchecked:opacity-0 data-checked:scale-100 data-checked:opacity-100"
      />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
