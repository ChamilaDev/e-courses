import { LayoutGrid, List } from "lucide-react"
import type { CatalogView } from "@/hooks/useCatalogFilters"
import { cn } from "@/lib/utils"

const options: { value: CatalogView; label: string; icon: typeof List }[] = [
  { value: "grid", label: "Grid view", icon: LayoutGrid },
  { value: "list", label: "List view", icon: List },
]

/** Grid / list segmented toggle; each button has aria-pressed. */
export function ViewToggle({ value, onChange }: { value: CatalogView; onChange: (v: CatalogView) => void }) {
  return (
    <div role="group" aria-label="View" className="flex gap-0.5 rounded-[10px] border border-line-2 bg-surface p-[3px]">
      {options.map(({ value: v, label, icon: Icon }) => (
        <button
          key={v}
          type="button"
          aria-label={label}
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={cn(
            "grid size-[34px] cursor-pointer place-items-center rounded-lg text-ink-2 transition-colors outline-none hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-brand",
            "aria-pressed:bg-brand-soft aria-pressed:text-brand"
          )}
        >
          <Icon className="size-[18px]" />
        </button>
      ))}
    </div>
  )
}
