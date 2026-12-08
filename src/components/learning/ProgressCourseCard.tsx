import { Award, Star } from "lucide-react"
import { Link } from "react-router-dom"
import { CourseCover } from "@/components/course/CourseCover"
import { RateCourseDialog } from "@/components/course/RateCourseDialog"
import { Progress } from "@/components/ui/progress"
import { instructorById, type Course } from "@/data/courses"

const progressStatus = (p: number) => (p >= 100 ? "Completed" : p <= 0 ? "Start course" : `${Math.round(p)}% complete`)

const smallAction =
  "inline-flex cursor-pointer items-center gap-1 rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

/** Owned course: cover + title link into the player, progress bar, status, Certificate or Rate course. */
export function ProgressCourseCard({ course, progress }: { course: Course; progress: number }) {
  const instructor = instructorById(course.instructorId)
  const done = progress >= 100

  return (
    <article className="group/course flex h-full flex-col gap-2.5">
      <Link
        to={`/learn/${course.slug}`}
        className="flex flex-col gap-2.5 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <CourseCover course={course} size="md" interactive />
        <h3 className="font-display text-base leading-[1.35] font-semibold tracking-normal text-ink transition-colors duration-200 group-hover/course:text-brand">
          {course.title}
        </h3>
      </Link>
      {instructor && <p className="-mt-1 text-[12.5px] text-ink-3">{instructor.name}</p>}
      <Progress value={progress} aria-label={`${course.title}: ${progressStatus(progress)}`} className="mt-auto" />
      <div className="flex items-center justify-between gap-2 text-[12.5px]">
        <span className="text-ink-3">{progressStatus(progress)}</span>
        {done ? (
          <Link to="/my-learning?tab=certificates" className={`${smallAction} font-bold text-brand hover:text-brand-hover`}>
            <Award className="size-3.5" aria-hidden="true" /> Certificate
          </Link>
        ) : (
          <RateCourseDialog
            course={course}
            trigger={
              <button type="button" className={`${smallAction} text-ink-3 hover:text-ink`} aria-label={`Rate ${course.title}`}>
                <Star className="size-3" fill="currentColor" strokeWidth={0} aria-hidden="true" /> Rate course
              </button>
            }
          />
        )}
      </div>
    </article>
  )
}
