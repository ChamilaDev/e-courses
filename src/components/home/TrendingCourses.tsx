import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { CourseCard } from "@/components/course/CourseCard"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { courses, type Category, type Course } from "@/data/courses"
import { inView, rise, stagger } from "@/lib/motion"

/** Tab → categories it covers ("Business" also takes Marketing, as in the reference). */
const tabs: { label: string; categories: Category[] | null }[] = [
  { label: "All", categories: null },
  { label: "Development", categories: ["Development"] },
  { label: "Data Science", categories: ["Data Science"] },
  { label: "Design", categories: ["Design"] },
  { label: "Business", categories: ["Business", "Marketing"] },
]

const coursesFor = (cats: Category[] | null): Course[] =>
  (cats ? courses.filter((c) => cats.includes(c.category)) : courses).slice(0, 8)

/** Trending now: white band, tabs filter 8 CourseCards; the stagger re-runs on each tab change. */
export function TrendingCourses() {
  const [tab, setTab] = useState("All")

  return (
    <section aria-labelledby="trending-title" className="border-y border-line bg-surface py-[88px]">
      <div className="wrap">
        <SectionHeader
          id="trending-title"
          eyebrow="Trending now"
          title="Courses learners love this month"
          className="mb-5"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/courses">
                Browse all courses <ArrowRight data-arrow />
              </Link>
            </Button>
          }
        />
        <Tabs value={tab} onValueChange={setTab} className="gap-7">
          <TabsList aria-label="Course categories">
            {tabs.map((t) => (
              <TabsTrigger key={t.label} value={t.label}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((t) => (
            // only the active panel is mounted, so switching tabs replays the stagger
            <TabsContent key={t.label} value={t.label}>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.06)}
                className="-mx-[18px] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[18px] pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-7 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
              >
                {coursesFor(t.categories).map((c) => (
                  <motion.li key={c.id} variants={rise} custom={0} className="w-[78%] shrink-0 snap-start sm:w-auto">
                    <CourseCard course={c} />
                  </motion.li>
                ))}
              </motion.ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
