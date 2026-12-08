import { AnimatePresence, motion, type Variants } from "motion/react"
import { CourseCard } from "@/components/course/CourseCard"
import { CourseRow } from "@/components/course/CourseRow"
import type { Course } from "@/data/courses"
import type { CatalogView } from "@/hooks/useCatalogFilters"
import { ease } from "@/lib/motion"

/** New cards fade up with a 40 ms stagger; cards that stay glide to their new place (layout). */
const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.03 + i * 0.04 } }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
}

export function CatalogResults({ courses, view }: { courses: Course[]; view: CatalogView }) {
  return (
    // keyed by view: switching grid/list replays the entrance
    <motion.ul
      key={view}
      className={view === "grid" ? "grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col"}
    >
      <AnimatePresence initial={true} mode="popLayout">
        {courses.map((c, i) => (
          <motion.li
            key={c.id}
            layout="position"
            variants={item}
            custom={i}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={{ layout: { duration: 0.45, ease } }}
          >
            {view === "grid" ? <CourseCard course={c} /> : <CourseRow course={c} />}
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  )
}
