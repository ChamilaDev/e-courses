import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { instructorById, type Course } from "@/data/courses"
import { cn } from "@/lib/utils"
import { CourseBadge } from "./Badge"
import { CourseCover } from "./CourseCover"
import { PriceTag } from "./PriceTag"
import { Rating } from "./Rating"

type CourseRowProps = {
  course: Course
  /**
   * list: catalog list view; the whole row is one link (260px cover, first learning outcome).
   * cart: cart and saved-for-later rows (180px cover, badge, actions slot, indigo price).
   */
  variant?: "list" | "cart"
  /** Buttons under the meta line (cart: Remove / Save for later / Move to wishlist) */
  actions?: ReactNode
  headingLevel?: "h2" | "h3" | "h4"
  className?: string
}

const titleClass =
  "font-display text-base leading-[1.35] font-semibold tracking-normal text-ink transition-colors duration-200 group-hover/course:text-brand"

/** DESIGN.md → CourseRow: cover + text + price column. Stacks the price under the text below 640px. */
export function CourseRow({ course, variant = "list", actions, headingLevel = "h3", className }: CourseRowProps) {
  const Heading = headingLevel
  const instructor = instructorById(course.instructorId)
  const href = `/course/${course.slug}`

  if (variant === "list") {
    return (
      <Link
        to={href}
        className={cn(
          "group/course grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b border-line py-5 outline-none sm:grid-cols-[200px_minmax(0,1fr)_auto] sm:gap-5 lg:grid-cols-[260px_minmax(0,1fr)_auto]",
          "focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          className
        )}
      >
        <CourseCover course={course} size="md" interactive className="self-start" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <Heading className={titleClass}>{course.title}</Heading>
          <p className="hidden text-sm text-ink-2 sm:block">{course.learn[0]}</p>
          {instructor && <p className="text-[12.5px] text-ink-3">{instructor.name}</p>}
          <div className="flex flex-wrap items-center gap-1.5">
            <Rating value={course.rating} count={course.ratingCount} />
            <span className="text-[12.5px] text-ink-3">
              · {course.hours} hours · {course.level}
            </span>
          </div>
          <PriceTag course={course} size="md" className="mt-1 sm:hidden" />
        </div>
        <PriceTag course={course} size="md" stacked className="hidden self-start sm:inline-flex" />
      </Link>
    )
  }

  return (
    <article
      className={cn(
        "group/course grid grid-cols-[112px_minmax(0,1fr)] gap-4 border-t border-line py-[22px] sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:gap-5",
        className
      )}
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="self-start rounded-md outline-none"
      >
        <CourseCover course={course} size="sm" interactive />
      </Link>
      <div className="flex min-w-0 flex-col gap-1.5">
        <Link
          to={href}
          className="rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Heading className={titleClass}>{course.title}</Heading>
        </Link>
        {instructor && <p className="text-[12.5px] text-ink-3">By {instructor.name}</p>}
        <div className="flex flex-wrap items-center gap-1.5">
          <CourseBadge badge={course.badge} />
          <Rating value={course.rating} count={course.ratingCount} countLabel="ratings" />
        </div>
        <p className="text-[12.5px] text-ink-3">
          {course.hours} total hours · {course.lectures} lectures · {course.level}
        </p>
        <PriceTag course={course} size="lg" priceClassName="text-brand" className="sm:hidden" />
        {actions && <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">{actions}</div>}
      </div>
      <PriceTag course={course} size="lg" stacked priceClassName="text-brand" className="hidden self-start sm:inline-flex" />
    </article>
  )
}
