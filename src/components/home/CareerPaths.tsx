import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Tag } from "@/components/course/Badge"
import { IconTile } from "@/components/ui/icon-tile"
import { SectionHeader } from "@/components/ui/section-header"
import { careerPaths, categories } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { inView, rise, stagger } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** Career paths: 3 cards, the featured one deep indigo. Each links to the category that shares its glyph. */
export function CareerPaths() {
  return (
    <section id="paths" aria-labelledby="paths-title" className="scroll-mt-6 py-24">
      <div className="wrap">
        <SectionHeader
          id="paths-title"
          eyebrow="Career paths"
          title="Not sure where to start? Follow a path"
          lead="Hand-picked course bundles that take you from beginner to job-ready, in the right order."
          className="mb-7"
        />
        <motion.ul initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.06)} className="grid gap-5 lg:grid-cols-3">
          {careerPaths.map((p) => {
            const category = categories.find((c) => c.glyph === p.glyph)
            const deep = p.featured
            return (
              <motion.li key={p.name} variants={rise} custom={0}>
                <Link
                  to={category ? categoryHref(category.filter) : "/courses"}
                  className={cn(
                    "group/path flex h-full flex-col gap-[18px] rounded-xl border p-7 shadow-xs outline-none transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1 hover:shadow-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    deep ? "border-deep bg-deep text-white" : "border-line bg-surface text-ink hover:border-brand-line"
                  )}
                >
                  <div className="flex items-center justify-between">
                    {deep ? (
                      <IconTile className="bg-brand text-white">{p.glyph}</IconTile>
                    ) : (
                      <IconTile bg={category?.bg} fg={category?.fg}>
                        {p.glyph}
                      </IconTile>
                    )}
                    <Tag tone={deep ? "best" : p.tag === "New" ? "top" : "new"}>{p.tag}</Tag>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-h3">{p.name}</h3>
                    <p className={cn("text-sm", deep ? "text-deep-ink" : "text-ink-2")}>{p.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.skills.map((s) => (
                      <span
                        key={s}
                        className={cn(
                          "inline-flex h-6 items-center rounded-[6px] px-[9px] text-xs font-bold",
                          deep ? "bg-deep-2 text-deep-text" : "bg-sunken text-ink-2"
                        )}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className={cn("mt-auto flex items-center justify-between border-t pt-4", deep ? "border-deep-line" : "border-line")}>
                    <span className={cn("text-sm", deep ? "text-deep-ink" : "text-ink-3")}>
                      {p.courses} courses · {p.hours} hours
                    </span>
                    <span className={cn("flex items-center gap-1.5 text-[15px] font-semibold", deep ? "text-white" : "text-brand")}>
                      View path
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover/path:translate-x-[3px]" />
                    </span>
                  </div>
                </Link>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
