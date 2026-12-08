import { Link } from "react-router-dom"
import { instructorById, type Course } from "@/data/courses"
import { cn } from "@/lib/utils"
import { CourseBadge } from "./Badge"
import { CourseCover } from "./CourseCover"
import { PriceTag } from "./PriceTag"
import { Rating } from "./Rating"
import { WishlistButton } from "./WishlistButton"

type CourseCardProps = {
  course: Course
  /** Heading level for the title, so the card fits the page outline */
  headingLevel?: "h2" | "h3" | "h4"
  className?: string
}

/**
 * DESIGN.md → CourseCard. Hover: cover lifts 4px with a shadow, glyph tilts, title turns indigo, heart fades in.
 * The heart is a sibling of the link (no button inside a link).
 */
export function CourseCard({ course, headingLevel = "h3", className }: CourseCardProps) {
  const Heading = headingLevel
  const instructor = instructorById(course.instructorId)

  return (
    <article className={cn("group/course relative flex flex-col gap-2.5", className)}>
      <WishlistButton courseId={course.id} courseTitle={course.title} className="absolute top-2.5 left-2.5 z-10" />
      <Link
        to={`/course/${course.slug}`}
        className="flex flex-col gap-2.5 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <CourseCover course={course} size="md" interactive />
        <Heading className="font-display text-base leading-[1.35] font-semibold tracking-normal text-ink transition-colors duration-200 group-hover/course:text-brand">
          {course.title}
        </Heading>
      </Link>
      {instructor && <p className="text-[12.5px] text-ink-3">{instructor.name}</p>}
      <Rating value={course.rating} count={course.ratingCount} />
      <p className="text-[12.5px] text-ink-3">
        {course.hours} total hours · {course.lectures} lectures · {course.level}
      </p>
      <div className="flex items-center gap-2">
        <PriceTag course={course} />
        <span className="grow" />
        <CourseBadge badge={course.badge} />
      </div>
    </article>
  )
}
