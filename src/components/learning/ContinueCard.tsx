import { Play } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { CourseCover } from "@/components/course/CourseCover"
import { Progress } from "@/components/ui/progress"
import type { Course } from "@/data/courses"
import { rise } from "@/lib/motion"

type Resume = { section: number; lecture: number; title: string; minutesLeft: number }

/** "Continue where you left off": the whole card links into the player. */
export function ContinueCard({ course, progress, resume }: { course: Course; progress: number; resume: Resume }) {
  return (
    <motion.div variants={rise}>
      <Link
        to={`/learn/${course.slug}`}
        className="group/course grid h-full items-center gap-6 rounded-xl border border-line bg-surface p-[18px] shadow-xs outline-none transition-shadow duration-300 hover:shadow-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:grid-cols-[300px_minmax(0,1fr)] lg:max-xl:grid-cols-[240px_minmax(0,1fr)]"
      >
        <div className="relative">
          <CourseCover course={course} size="md" glyph={false} interactive />
          <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="relative grid size-14 place-items-center rounded-full bg-white text-ink shadow-pop after:absolute after:-inset-[5px] after:animate-ping-soft after:rounded-full after:border-2 after:border-white">
              <Play className="ml-0.5 size-[22px]" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-2.5">
          <span className="eyebrow">Continue where you left off</span>
          <h2 className="font-display text-h3 transition-colors duration-200 group-hover/course:text-brand">{course.title}</h2>
          <p className="text-sm text-ink-2">
            Section {resume.section} · Lecture {resume.lecture}: {resume.title} · {resume.minutesLeft} min left
          </p>
          <div className="flex items-center gap-3">
            <Progress value={progress} className="h-2 flex-1" aria-label={`${Math.round(progress)}% complete`} />
            <b className="text-sm text-brand">{Math.round(progress)}%</b>
          </div>
          {/* the card is the link; this only looks like the primary button */}
          <span className="mt-1 inline-flex h-12 items-center gap-2 self-start rounded-xl bg-brand px-5 font-semibold text-white transition-[background-color,box-shadow] group-hover/course:bg-brand-hover group-hover/course:shadow-[0_8px_20px_-8px_var(--color-brand)]">
            <Play className="size-[15px]" fill="currentColor" strokeWidth={0} aria-hidden="true" /> Resume lecture
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
