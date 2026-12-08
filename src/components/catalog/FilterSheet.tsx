import { useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import type { useCatalogFilters } from "@/hooks/useCatalogFilters"
import { FilterPanel } from "./FilterSidebar"

type Catalog = ReturnType<typeof useCatalogFilters>

/** Below 1024px: "Filters · n" opens the same filter groups in a Sheet; changes apply live, the footer closes it. */
export function FilterSheet({ catalog, activeCount, resultCount }: { catalog: Catalog; activeCount: number; resultCount: number }) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" size="sm" className="lg:hidden">
          <SlidersHorizontal className="size-4" />
          Filters{activeCount > 0 && ` · ${activeCount}`}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(380px,92vw)] gap-0 sm:max-w-[380px]">
        <SheetHeader className="border-b border-line pb-4">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Results update as you choose.</SheetDescription>
        </SheetHeader>
        <FilterPanel catalog={catalog} className="flex-1 overflow-y-auto px-6" />
        <SheetFooter className="flex-row gap-3">
          <Button variant="secondary" className="flex-1" onClick={catalog.clearAll} disabled={activeCount === 0}>
            Clear all
          </Button>
          <Button className="flex-[2]" onClick={() => setOpen(false)}>
            Show {resultCount} {resultCount === 1 ? "result" : "results"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
