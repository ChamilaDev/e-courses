import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { IconTile } from "@/components/ui/icon-tile"
import { SectionHeader } from "@/components/ui/section-header"
import { categories, compact } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { inView, rise, stagger } from "@/lib/motion"

/** Explore top categories: 8 tiles → /courses?category=… */
export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="pb-24">
      <div className="wrap">
        <SectionHeader
          id="categories-title"
          eyebrow="Categories"
          title="Explore top categories"
          className="mb-7"
          action={
            <Button asChild variant="secondary" size="sm">
              <Link to="/courses">
                All categories <ArrowRight data-arrow />
              </Link>
            </Button>
          }
        />
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.04)}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {categories.map((c) => (
            <motion.li key={c.filter} variants={rise} custom={0}>
              <Link
                to={categoryHref(c.filter)}
                className="group/cat flex h-full flex-col items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-xs outline-none transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1 hover:border-brand-line hover:shadow-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:items-center sm:gap-4 sm:p-[22px]"
              >
                <IconTile
                  bg={c.bg}
                  fg={c.fg}
                  className="transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/cat:scale-106 group-hover/cat:-rotate-8"
                >
                  {c.glyph}
                </IconTile>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-base leading-snug font-semibold text-ink">{c.name}</span>
                  <span className="text-sm text-ink-3">{compact(c.count)} courses</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
