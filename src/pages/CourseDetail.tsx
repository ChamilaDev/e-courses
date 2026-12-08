import { useState } from "react"
import { Check, ChevronRight, Globe, PlayCircle, Star, Users, Award, Captions, CalendarClock } from "lucide-react"
import { motion } from "motion/react"
import { Link, useParams } from "react-router-dom"
import { toast } from "sonner"
import { CourseBadge } from "@/components/course/Badge"
import { CourseCard } from "@/components/course/CourseCard"
import { CurriculumAccordion } from "@/components/course/CurriculumAccordion"
import { MobilePurchaseBar } from "@/components/course/MobilePurchaseBar"
import { PreviewDialog } from "@/components/course/PreviewDialog"
import { PurchaseCard } from "@/components/course/PurchaseCard"
import { RatingBreakdown } from "@/components/course/RatingBreakdown"
import { useStickyTop } from "@/hooks/useStickyTop"
import { ReviewCard } from "@/components/course/ReviewCard"
import { Stars } from "@/components/course/Stars"
import { NotFoundState } from "@/components/layout/NotFoundState"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { compact, courseBySlug, courses, coursesBy, instructorById, reviews, type Course } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { ease, inView, rise, stagger } from "@/lib/motion"
import { formatRating } from "@/lib/utils"

export default function CourseDetail() {
  const { slug = "" } = useParams()
  const course = courseBySlug(slug)
  if (!course) {
    return (
      <NotFoundState
        title="We can’t find that course"
        description="It may have been renamed or retired. Search for it, or browse a popular category."
      />
    )
  }
  // keyed so preview state, accordion and coupon reset when moving between courses
  return <CourseView key={course.id} course={course} />
}

const h2 = "font-display text-[22px] font-semibold"
const card = "rounded-xl border border-line bg-surface p-6 shadow-xs"
const reveal = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: inView, transition: { duration: 0.7, ease } }

function CourseView({ course }: { course: Course }) {
  const instructor = instructorById(course.instructorId)
  const [preview, setPreview] = useState<{ open: boolean; lecture?: string }>({ open: false })
  const openPreview = (lecture?: string) => setPreview({ open: true, lecture })
  const sticky = useStickyTop<HTMLDivElement>()

  return (
    <main className="overflow-x-clip">
      <title>{`${course.title} | Lumio`}</title>

      <div className="wrap grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Hero: the deep band is a full-bleed pseudo element behind this grid cell */}
        <motion.header
          variants={stagger(0.06)}
          initial="hidden"
          animate="show"
          className="relative isolate flex flex-col gap-4 py-9 text-white before:absolute before:inset-y-0 before:-right-[100vw] before:-left-[100vw] before:-z-10 before:bg-deep md:py-12 lg:col-start-1 lg:row-start-1"
        >
          <motion.nav variants={rise} aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-brand-on-deep">
              <li>
                <Link to="/" className="rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                  Home
                </Link>
              </li>
              <ChevronRight className="size-3.5 text-deep-muted" aria-hidden="true" />
              <li>
                <Link to={categoryHref(course.category)} className="rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                  {course.category}
                </Link>
              </li>
            </ol>
          </motion.nav>
          <motion.h1 variants={rise} className="max-w-[760px] text-h1 text-white">
            {course.title}
          </motion.h1>
          <motion.p variants={rise} className="max-w-[720px] text-lg text-deep-text">
            {course.subtitle}
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <CourseBadge badge={course.badge} />
            <span className="flex items-center gap-1.5" role="img" aria-label={`Rated ${formatRating(course.rating)} out of 5`}>
              <b className="text-star">{formatRating(course.rating)}</b>
              <Stars value={course.rating} />
            </span>
            <a href="#reviews" className="rounded-sm text-brand-on-deep underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
              ({course.ratingCount.toLocaleString("en-US")} ratings)
            </a>
            <span className="text-deep-text">{course.students.toLocaleString("en-US")} students</span>
          </motion.div>
          {instructor && (
            <motion.p variants={rise} className="text-sm text-deep-text">
              Created by{" "}
              <Link
                to={`/instructor/${instructor.id}`}
                className="rounded-sm font-semibold text-brand-on-deep underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                {instructor.name}
              </Link>
            </motion.p>
          )}
          <motion.ul variants={rise} className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-deep-text">
            <li className="flex items-center gap-1.5">
              <CalendarClock className="size-4" aria-hidden="true" /> Last updated {course.updated}
            </li>
            <li className="flex items-center gap-1.5">
              <Globe className="size-4" aria-hidden="true" /> {course.language}
            </li>
            <li className="flex items-center gap-1.5">
              <Captions className="size-4" aria-hidden="true" /> {course.subtitles.join(", ")} subtitles
            </li>
          </motion.ul>
        </motion.header>

        {/* Right column: overlaps the hero, sticky on desktop */}
        <aside aria-label="Purchase options" className="pt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-9 md:max-lg:mx-auto md:max-lg:w-[440px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            ref={sticky.ref}
            style={{ top: sticky.top }}
            className="flex flex-col gap-4 lg:sticky"
          >
            <PurchaseCard course={course} onPreview={() => openPreview()} />
            <div className={`${card} flex flex-col gap-2 max-lg:hidden`}>
              <h2 className="font-sans text-[15px] font-bold tracking-normal">Training 5 or more people?</h2>
              <p className="text-sm text-ink-3">Get your team access to 8,000+ top courses with Lumio for Teams.</p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-1"
                onClick={() => toast("Lumio for Teams isn’t part of this demo", { description: "Lumio is a front-end prototype." })}
              >
                Try Lumio for Teams
              </Button>
            </div>
          </motion.div>
        </aside>

        <div className="flex min-w-0 flex-col gap-10 pt-10 pb-24 lg:col-start-1 lg:row-start-2">
          <motion.section {...reveal} aria-labelledby="learn-title" className={card}>
            <h2 id="learn-title" className={`${h2} mb-4`}>
              What you’ll learn
            </h2>
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {course.learn.map((l) => (
                <li key={l} className="flex gap-2.5 text-sm text-ink-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden="true" />
                  {l}
                </li>
              ))}
            </ul>
          </motion.section>

          <CurriculumAccordion onPreview={openPreview} />

          <CourseCopy course={course} />

          {instructor && (
            <motion.section {...reveal} aria-labelledby="instructor-title" className="flex flex-col gap-3.5">
              <h2 id="instructor-title" className={h2}>
                Your instructor
              </h2>
              <div className={`${card} flex flex-col gap-4`}>
                <div className="flex flex-wrap items-center gap-5">
                  <Avatar initials={instructor.initials} bg={instructor.avatarBg} fg={instructor.avatarFg} size={88} className="text-[28px]" />
                  <div className="flex flex-col gap-1">
                    <Link
                      to={`/instructor/${instructor.id}`}
                      className="w-fit rounded-sm font-display text-lg font-semibold text-brand underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      {instructor.name}
                    </Link>
                    <p className="text-sm text-ink-3">{instructor.title}</p>
                    <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
                      <li className="flex items-center gap-1.5">
                        <Star className="size-4 text-star" fill="currentColor" aria-hidden="true" /> {formatRating(instructor.rating)} instructor rating
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Award className="size-4 text-ink-3" aria-hidden="true" /> {instructor.reviews.toLocaleString("en-US")} reviews
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Users className="size-4 text-ink-3" aria-hidden="true" /> {instructor.students.toLocaleString("en-US")} students
                      </li>
                      <li className="flex items-center gap-1.5">
                        <PlayCircle className="size-4 text-ink-3" aria-hidden="true" /> {coursesBy(instructor.id).length}{" "}
                        {coursesBy(instructor.id).length === 1 ? "course" : "courses"}
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-ink-2">
                  {instructor.bio[0] ??
                    `${instructor.name} is a ${instructor.title.toLowerCase()} based in ${instructor.location}, teaching on Lumio since ${instructor.since}.`}
                </p>
              </div>
            </motion.section>
          )}

          <section id="reviews" aria-labelledby="reviews-title" className="flex scroll-mt-6 flex-col gap-4">
            <h2 id="reviews-title" className={`${h2} flex items-center gap-2`}>
              <Star className="size-5 text-star" fill="currentColor" aria-hidden="true" />
              {formatRating(course.rating)} course rating · {compact(course.ratingCount)} ratings
            </h2>
            <RatingBreakdown course={course} />
            <motion.div
              variants={stagger(0.05)}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="grid gap-4 md:grid-cols-2"
            >
              {reviews.map((r) => (
                <motion.div key={r.name} variants={rise} className="grid">
                  <ReviewCard review={r} />
                </motion.div>
              ))}
            </motion.div>
            <Button
              variant="secondary"
              className="self-start"
              onClick={() => toast("All reviews aren’t part of this demo", { description: "Lumio is a front-end prototype." })}
            >
              Show all {course.ratingCount.toLocaleString("en-US")} reviews
            </Button>
          </section>

          <AlsoBought course={course} />
        </div>
      </div>

      <PreviewDialog
        course={course}
        open={preview.open}
        startWith={preview.lecture}
        onOpenChange={(open) => setPreview((p) => ({ ...p, open }))}
      />
      <MobilePurchaseBar course={course} />
    </main>
  )
}

/** Requirements, description and audience, written from the course's own data (the demo has no per-course copy). */
function CourseCopy({ course }: { course: Course }) {
  const topic = course.category.toLowerCase()
  const beginner = course.level !== "Intermediate"
  const requirements = [
    beginner ? `No ${topic} experience needed. We start from the basics.` : `Comfortable with the basics of ${topic}.`,
    "A computer with an internet connection. We set everything else up together.",
    `About ${Math.max(2, Math.round(course.hours / 6))} hours a week to finish in six weeks.`,
  ]
  const audience = beginner
    ? [`Complete beginners who want to learn ${topic} properly`, "Self-taught learners who want a structured path", "Anyone who needs a portfolio project to show"]
    : [`Learners who know the basics of ${topic} and want to go further`, "Professionals who want to apply it at work", "Anyone who wants hands-on projects, not just theory"]
  const first = course.learn[0]

  return (
    <>
      <motion.section {...reveal} aria-labelledby="req-title" className="flex flex-col gap-3">
        <h2 id="req-title" className={h2}>
          Requirements
        </h2>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink-2 marker:text-ink-4">
          {requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </motion.section>
      <motion.section {...reveal} aria-labelledby="desc-title" className="flex flex-col gap-3">
        <h2 id="desc-title" className={h2}>
          Description
        </h2>
        <p className="text-[15px] text-ink-2">
          {course.subtitle} Across {course.hours} hours and {course.lectures} lectures, you’ll learn by doing
          {first ? `: ${first.charAt(0).toLowerCase()}${first.slice(1)}, and much more` : ""}.
        </p>
        <p className="text-[15px] text-ink-2">
          Every section ends with a challenge and a full solution video. You’ll get the resources for every lecture, so you can jump in
          anywhere and come back to it whenever you need it.
        </p>
        <h3 className="mt-2 font-sans text-[15px] font-bold tracking-normal">Who this course is for</h3>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink-2 marker:text-ink-4">
          {audience.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </motion.section>
    </>
  )
}

/** 3 related courses: same category or instructor first, then most popular. */
function AlsoBought({ course }: { course: Course }) {
  const related = courses
    .filter((c) => c.id !== course.id)
    .map((c) => ({ c, score: (c.category === course.category ? 2 : 0) + (c.instructorId === course.instructorId ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || b.c.students - a.c.students)
    .slice(0, 3)
    .map(({ c }) => c)

  return (
    <section aria-labelledby="also-title" className="flex flex-col gap-4">
      <h2 id="also-title" className={h2}>
        Students also bought
      </h2>
      <motion.div variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={inView} className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {related.map((c) => (
          <motion.div key={c.id} variants={rise} className="grid">
            <CourseCard course={c} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
