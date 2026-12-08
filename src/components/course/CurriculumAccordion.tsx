import { useState } from "react"
import { FileText, PlayCircle } from "lucide-react"
import { motion } from "motion/react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { curriculum, curriculumSummary } from "@/data/courses"

type CurriculumAccordionProps = {
  /** Open the preview dialog on this lecture */
  onPreview: (lectureTitle: string) => void
}

const all = curriculum.map((_, i) => `s${i}`)

/** Course content: sections with lecture rows, Preview links and Expand/Collapse all. */
export function CurriculumAccordion({ onPreview }: CurriculumAccordionProps) {
  const [open, setOpen] = useState<string[]>(["s0"])
  const allOpen = open.length === all.length

  return (
    <section aria-labelledby="content-title" className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="content-title" className="font-display text-[22px] font-semibold">
            Course content
          </h2>
          <p className="text-sm text-ink-3">{curriculumSummary}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setOpen(allOpen ? [] : all)} aria-controls="curriculum">
          {allOpen ? "Collapse all sections" : "Expand all sections"}
        </Button>
      </div>

      <Accordion id="curriculum" type="multiple" value={open} onValueChange={setOpen}>
        {curriculum.map((s, i) => (
          <AccordionItem key={s.title} value={`s${i}`}>
            <AccordionTrigger>
              <span className="flex-1 font-display">
                Section {i + 1}: {s.title}
              </span>
              <span className="hidden shrink-0 text-sm font-normal text-ink-3 sm:inline">
                {s.lectures} lectures · {s.length}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="px-5 pt-2 pb-3">
                {s.items.length === 0 && (
                  <li className="py-2 text-sm text-ink-3">
                    {s.lectures} lectures · {s.length}. The full lecture list opens when you enroll.
                  </li>
                )}
                {s.items.map((l, j) => (
                  <motion.li
                    key={l.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: j * 0.04 }}
                    className="flex items-center gap-3 py-2 text-sm text-ink-2"
                  >
                    {l.kind === "video" ? (
                      <PlayCircle className="size-4 shrink-0 text-ink-3" aria-label="Video" />
                    ) : (
                      <FileText className="size-4 shrink-0 text-ink-3" aria-label="Article" />
                    )}
                    <span className="flex-1">{l.title}</span>
                    {l.preview && (
                      <button
                        type="button"
                        onClick={() => onPreview(l.title)}
                        aria-label={`Preview: ${l.title}`}
                        className="cursor-pointer rounded-sm font-semibold text-brand underline underline-offset-2 outline-none hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        Preview
                      </button>
                    )}
                    <span className="w-14 text-right text-ink-3 tabular-nums">{l.length}</span>
                  </motion.li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
