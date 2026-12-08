import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

/** The sunrise mark (reference/Nav.dc.html). */
export function SunriseMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className={className}>
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M12 5V3M5.6 8.6 4.2 7.2M18.4 8.6l1.4-1.4M2 17h20" />
    </svg>
  )
}

type LogoProps = {
  /** inverse: white tile with an indigo mark and white text, for deep backgrounds */
  tone?: "default" | "inverse"
  size?: "md" | "sm"
  className?: string
  onClick?: () => void
}

/** 34px indigo tile with the sunrise mark + "Lumio" (sm: 30px tile, player header). Links home. */
export function Logo({ tone = "default", size = "md", className, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-2.5 rounded-md font-display font-bold tracking-[-0.03em] outline-none focus-visible:outline-2 focus-visible:outline-offset-4",
        size === "md" ? "text-[21px]" : "text-[19px]",
        tone === "default" ? "text-ink focus-visible:outline-brand" : "text-white focus-visible:outline-white",
        className
      )}
    >
      <span
        className={cn(
          "grid place-items-center rounded-[10px]",
          size === "md" ? "size-[34px]" : "size-[30px]",
          tone === "default" ? "bg-brand text-white" : "bg-white text-brand"
        )}
      >
        <SunriseMark className={size === "md" ? "size-5" : "size-[18px]"} />
      </span>
      Lumio
    </Link>
  )
}
