import { X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { pop } from "@/lib/motion"

export type ActiveChip = { id: string; label: string; onRemove: () => void }

/** Removable chips for the active filters (and the search query), plus Clear all. */
export function ActiveChips({ chips, onClearAll }: { chips: ActiveChip[]; onClearAll: () => void }) {
  if (chips.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters" role="group">
      <AnimatePresence initial={false} mode="popLayout">
        {chips.map((c) => (
          <motion.button
            key={c.id}
            layout
            variants={pop}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, scale: 0.9 }}
            type="button"
            onClick={c.onRemove}
            aria-label={`Remove filter: ${c.label}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-brand-line bg-brand-soft pr-2.5 pl-3.5 text-[13.5px] font-medium text-brand-ink outline-none transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {c.label}
            <X className="size-3.5" aria-hidden="true" />
          </motion.button>
        ))}
      </AnimatePresence>
      <Button variant="link" size="sm" className="ml-1 text-sm" onClick={onClearAll}>
        Clear all
      </Button>
    </div>
  )
}
