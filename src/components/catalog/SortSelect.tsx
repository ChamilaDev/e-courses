import { useId } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sortLabel, type SortKey } from "@/lib/catalog-filters"

/** "Sort by" select (40px). */
export function SortSelect({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const id = useId()
  return (
    <div className="flex items-center">
      <Select value={value} onValueChange={(v) => onChange(v as SortKey)}>
        <SelectTrigger id={id} size="sm" aria-label={`Sort by: ${sortLabel[value]}`} className="gap-2 pl-3 text-sm font-semibold">
          <span className="font-normal text-ink-3 max-sm:hidden">Sort by</span>
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end" position="popper">
          {(Object.keys(sortLabel) as SortKey[]).map((k) => (
            <SelectItem key={k} value={k}>
              {sortLabel[k]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
