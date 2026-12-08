import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

/**
 * Lumio buttons (DESIGN.md → Buttons).
 * Heights 48 / sm 40 / lg 54 · radius 12 (sm 10) · press scale .98 · arrow icons nudge 3px on hover.
 */
const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent",
    "font-sans text-[15px] font-semibold whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(.2,.8,.2,1)]",
    "active:not-disabled:scale-[.98]",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-red",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
    // put data-arrow on an icon to get the 3px hover nudge: <ArrowRight data-arrow />
    "[&_[data-arrow]]:transition-transform [&_[data-arrow]]:duration-300 hover:[&_[data-arrow]]:translate-x-[3px]",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-brand text-white hover:bg-brand-hover hover:shadow-[0_10px_24px_-8px_rgb(79_70_229/0.55)]",
        secondary:
          "border-line-2 bg-surface text-ink hover:border-ink-4 hover:bg-bg aria-expanded:bg-bg",
        outline:
          "border-line-2 bg-surface text-ink hover:border-ink-4 hover:bg-bg aria-expanded:bg-bg",
        ghost:
          "bg-transparent text-brand hover:bg-brand-soft hover:text-brand-ink aria-expanded:bg-brand-soft",
        white:
          "bg-white text-deep hover:bg-brand-soft hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.35)]",
        destructive:
          "bg-red-bg text-red hover:bg-red hover:text-white",
        link:
          "h-auto rounded-sm px-0 text-brand underline-offset-4 hover:text-brand-hover hover:underline",
      },
      size: {
        default: "h-12 px-5",
        sm: "h-10 rounded-md px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "h-[54px] px-7 text-base",
        icon: "size-12",
        "icon-sm": "size-10 rounded-md [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-[54px]",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
