import { useState } from "react"
import { FileText, PlayCircle, X } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import type { PlayerSection } from "@/lib/player"
import { cn } from "@/lib/utils"

type LectureSidebarProps = {
  sections: PlayerSection[]
  currentId: string
  completed: string[]
  onToggle: (lectureId: string) => void
  onSelect: (lectureId: string) => void
  /** Desktop only: hide the sidebar */
  onClose?: () => void
  /** Hide the "Course content" heading (mobile: the tab already says it) */
  hideHeading?: boolean
  className?: string
}

/** Course content: sections (accordion), lecture checkboxes that update the progress store, current lecture highlighted. */
export function LectureSidebar({ sections, currentId, completed, onToggle, onSelect, onClose, hideHeading, className }: LectureSidebarProps) {
  const currentSection = sections.find((s) => s.items.some((l) => l.id === currentId))?.index ?? 0
  const [open, setOpen] = useState<string[]>([`s${currentSection}`])
  const done = new Set(completed)

  return (
    <div className={cn("flex flex-col bg-surface", className)}>
      <div className={cn("flex items-center justify-between border-b border-line px-5 py-4", hideHeading && "sr-only")}>
        <h2 className="font-display text-lg font-semibold">Course content</h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course content"
            className="grid size-[34px] cursor-pointer place-items-center rounded-lg text-ink-2 outline-none hover:bg-hover focus-visible:outline-2 focus-visible:outline-brand"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      <Accordion type="multiple" value={open} onValueChange={setOpen} className="rounded-none border-0 border-b border-line">
        {sections.map((s) => {
          const sectionDone = s.items.filter((l) => done.has(l.id)).length
          return (
            <AccordionItem key={s.index} value={`s${s.index}`}>
              <AccordionTrigger className="items-start px-5 py-3.5 [&>svg]:mt-0.5">
                <span className="flex flex-1 flex-col gap-0.5 text-left">
                  <span className="text-sm font-bold">
                    Section {s.index + 1}: {s.title}
                  </span>
                  <span className="text-[12.5px] font-normal text-ink-3">
                    {sectionDone} / {s.lectures} · {s.length}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                {s.items.length === 0 ? (
                  <p className="px-5 py-3 text-[12.5px] text-ink-3">
                    {s.lectures} lectures. This section’s lectures aren’t included in the demo.
                  </p>
                ) : (
                  <ul>
                    {s.items.map((l) => {
                      const current = l.id === currentId
                      return (
                        <li
                          key={l.id}
                          className={cn(
                            "flex items-start gap-3 px-5 py-3 transition-colors",
                            current ? "bg-brand-soft shadow-[inset_3px_0_0_var(--color-brand)]" : "hover:bg-bg"
                          )}
                        >
                          <Checkbox
                            checked={done.has(l.id)}
                            onCheckedChange={() => onToggle(l.id)}
                            aria-label={`Mark ${l.title} complete`}
                            className="mt-0.5"
                          />
                          <button
                            type="button"
                            onClick={() => onSelect(l.id)}
                            aria-current={current ? "true" : undefined}
                            className="flex flex-1 cursor-pointer flex-col gap-1 rounded-sm text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                          >
                            <span className={cn("text-sm", current ? "font-bold text-brand-ink" : "text-ink")}>
                              {l.number}. {l.title}
                            </span>
                            <span className="flex items-center gap-1.5 text-[12.5px] text-ink-3">
                              {l.kind === "video" ? (
                                <PlayCircle className="size-[13px]" aria-label="Video" />
                              ) : (
                                <FileText className="size-[13px]" aria-label="Article" />
                              )}
                              {l.length}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}
