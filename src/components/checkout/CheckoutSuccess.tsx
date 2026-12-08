import { useEffect, useRef } from "react"
import { Check, Play } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { CourseCard } from "@/components/course/CourseCard"
import { Button } from "@/components/ui/button"
import type { Course } from "@/data/courses"
import { ease, rise, stagger } from "@/lib/motion"

/** "You’re enrolled!" view shown after the mock payment. */
export function CheckoutSuccess({ purchased }: { purchased: Course[] }) {
  const n = purchased.length
  const which = n === 1 ? "Your course is" : n === 2 ? "Both courses are" : `All ${n} courses are`
  const first = purchased[0]
  const heading = useRef<HTMLHeadingElement>(null)
  // move focus to the new heading so screen readers announce the result
  useEffect(() => heading.current?.focus(), [])

  return (
    <main className="wrap flex max-w-[680px] flex-col items-center gap-[18px] pt-20 pb-28 text-center">
      <title>You’re enrolled! | Lumio</title>
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
        className="grid size-24 place-items-center rounded-full bg-green-bg text-green"
        aria-hidden="true"
      >
        <Check className="size-11" strokeWidth={2.4} />
      </motion.span>
      <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="flex w-full flex-col items-center gap-[18px]">
        <motion.h1 variants={rise} tabIndex={-1} ref={heading} className="text-h1 outline-none">
          You’re enrolled!
        </motion.h1>
        <motion.p variants={rise} className="text-lead text-ink-2">
          A receipt is on its way to your inbox. {which} now in My learning, ready whenever you are.
        </motion.p>
        <motion.div variants={rise} className="mt-2 flex flex-wrap justify-center gap-3">
          {first && (
            <Button asChild size="lg">
              <Link to={`/learn/${first.slug}`}>
                <Play fill="currentColor" aria-hidden="true" /> Start learning
              </Link>
            </Button>
          )}
          <Button asChild size="lg" variant="secondary">
            <Link to="/my-learning">Go to My learning</Link>
          </Button>
        </motion.div>
        <motion.ul variants={rise} className="mt-7 grid w-full gap-4 text-left sm:grid-cols-2">
          {purchased.map((c) => (
            <li key={c.id} className="grid">
              <CourseCard course={c} headingLevel="h2" />
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </main>
  )
}
