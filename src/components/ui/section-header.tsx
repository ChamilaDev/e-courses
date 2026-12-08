import type { ReactNode } from "react"
import { motion } from "motion/react"
import { inView, rise } from "@/lib/motion"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  eyebrow: string
  title: ReactNode
  /** id for the h2, so the section can be aria-labelledby it */
  id?: string
  lead?: ReactNode
  /** Right-aligned link or button (wraps under the title on small screens) */
  action?: ReactNode
  /** Light text for deep sections */
  tone?: "default" | "deep"
  className?: string
}

/** Eyebrow + H2 (+ lead) with an optional action; rises into view once. */
export function SectionHeader({ eyebrow, title, id, lead, action, tone = "default", className }: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={rise}
      custom={0}
      className={cn("flex flex-wrap items-end justify-between gap-4", className)}
    >
      <div className="flex max-w-[860px] flex-col gap-2">
        <p className={cn("eyebrow", tone === "deep" && "text-brand-on-deep")}>{eyebrow}</p>
        <h2 id={id} className={cn("text-h1", tone === "deep" ? "text-white" : "text-ink")}>
          {title}
        </h2>
        {lead && <p className={cn("text-lead mt-1 max-w-[620px]", tone === "deep" && "text-deep-ink")}>{lead}</p>}
      </div>
      {action}
    </motion.div>
  )
}
