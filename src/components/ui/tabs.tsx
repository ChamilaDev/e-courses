import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

/**
 * Lumio tabs: underline style (reference/lm.css .tab). The active tab turns indigo and gets a 2px indigo bar.
 * `variant="deep"` is the same pattern on deep indigo headers (My learning, player).
 */
function Tabs({ className, orientation = "horizontal", ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-6 data-horizontal:flex-col data-vertical:flex-row", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list flex w-full items-stretch gap-7 overflow-x-auto [scrollbar-width:none] group-data-vertical/tabs:w-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:gap-1",
  {
    variants: {
      variant: {
        default: "border-b border-line text-ink-3",
        deep: "border-b border-deep-line text-deep-ink",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative -mb-px inline-flex shrink-0 cursor-pointer items-center gap-2 h-12 text-[15px] font-semibold whitespace-nowrap",
        "transition-colors duration-200 outline-none",
        "focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // underline bar: 2px indigo, scales in from the centre
        "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 after:ease-[cubic-bezier(.2,.8,.2,1)]",
        "data-active:after:scale-x-100",
        // light
        "group-data-[variant=default]/tabs-list:hover:text-ink group-data-[variant=default]/tabs-list:data-active:text-brand",
        // deep header
        "group-data-[variant=deep]/tabs-list:hover:text-white group-data-[variant=deep]/tabs-list:data-active:text-white group-data-[variant=deep]/tabs-list:after:bg-brand-on-deep",
        // vertical
        "group-data-vertical/tabs:-mb-0 group-data-vertical/tabs:px-3 group-data-vertical/tabs:h-10 group-data-vertical/tabs:after:inset-x-auto group-data-vertical/tabs:after:inset-y-1 group-data-vertical/tabs:after:left-0 group-data-vertical/tabs:after:h-auto group-data-vertical/tabs:after:w-0.5",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
