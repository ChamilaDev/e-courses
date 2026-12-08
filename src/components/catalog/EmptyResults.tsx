import { SearchX } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { pop } from "@/lib/motion"

/** Shown when no course matches. */
export function EmptyResults({ query, onClearAll }: { query: string; onClearAll: () => void }) {
  return (
    <motion.div
      variants={pop}
      initial="hidden"
      animate="show"
      className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-12 text-center shadow-xs"
    >
      <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
        <SearchX className="size-6" />
      </span>
      <h2 className="text-h3">{query ? `No courses match “${query}”` : "No courses match these filters"}</h2>
      <p className="text-ink-2">Try removing a filter or two{query ? ", or search for something broader" : ""}.</p>
      <Button size="sm" onClick={onClearAll} className="mt-1">
        Clear all filters
      </Button>
    </motion.div>
  )
}
