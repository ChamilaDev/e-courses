import { Award, ChevronRight, Play } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { CourseCover } from "@/components/course/CourseCover"
import { PriceTag } from "@/components/course/PriceTag"
import { Rating } from "@/components/course/Rating"
import { Stars } from "@/components/course/Stars"
import { SearchForm } from "@/components/layout/SearchForm"
import { Avatar } from "@/components/ui/avatar"
import { IconTile } from "@/components/ui/icon-tile"
import { Progress } from "@/components/ui/progress"
import { courseById, me, reviews, testimonials } from "@/data/courses"
import { emptyFilters, toParams } from "@/lib/catalog-filters"
import { motifClass } from "@/lib/covers"
import { fadeIn, float, rise } from "@/lib/motion"
import { cn, shortTitle } from "@/lib/utils"

const popular = ["React", "Python", "UI design", "Excel", "LangGraph"]
const searchHref = (q: string) => `/courses?${toParams({ ...emptyFilters, q }).toString()}`

/** Staggered entrance for the hero's left column (reference .a1–.a6 delays) */
const delays = [0.06, 0.14, 0.22, 0.32, 0.44, 0.58]

const faces = [...testimonials.map((t) => ({ initials: t.initials, bg: t.bg, fg: t.fg })), reviews[0]!]

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-[88px]">
      {/* two large thin circles behind the hero */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-40 -right-45 size-[720px] rounded-full border border-brand-line opacity-60" />
      <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-15 size-[480px] rounded-full border border-brand-line opacity-60" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <motion.div initial="hidden" animate="show" variants={rise} custom={delays[0]} className="self-start">
            <Link
              to={`/courses?${toParams({ ...emptyFilters, category: "AI" }).toString()}`}
              className="group/pill flex h-9 items-center gap-2.5 rounded-full border border-line bg-surface pr-3 pl-1.5 text-sm font-medium text-ink outline-none transition-colors hover:border-brand-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="inline-flex h-6 items-center rounded-full bg-brand-soft px-[9px] text-xs font-bold text-brand-ink">New</span>
              AI &amp; machine learning career paths
              <ChevronRight className="size-4 text-ink-3 transition-transform duration-300 group-hover/pill:translate-x-[3px]" />
            </Link>
          </motion.div>

          <motion.h1 id="hero-title" initial="hidden" animate="show" variants={rise} custom={delays[1]} className="text-display">
            Learn the skills that move your <span className="text-brand">career</span> forward
          </motion.h1>

          <motion.p initial="hidden" animate="show" variants={rise} custom={delays[2]} className="text-lead max-w-[520px]">
            Practical, project-based courses taught by working developers, designers and analysts. Start free previews today and learn at your own pace.
          </motion.p>

          <motion.div initial="hidden" animate="show" variants={rise} custom={delays[3]}>
            <SearchForm size="lg" placeholder="Search for React, Python, Figma…" className="max-w-[560px]" />
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={rise} custom={delays[4]} className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm text-ink-3">Popular:</span>
            {popular.map((p) => (
              <Link
                key={p}
                to={searchHref(p)}
                className="inline-flex h-8 items-center rounded-full border border-line-2 bg-surface px-3.5 text-[13.5px] font-medium text-ink-2 outline-none transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {p}
              </Link>
            ))}
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={rise} custom={delays[5]} className="mt-2 flex items-center gap-3.5">
            <div className="flex pl-2">
              {faces.map((f) => (
                <Avatar key={f.initials} initials={f.initials} bg={f.bg} fg={f.fg} size={36} className="-ml-2 border-2 border-bg" />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="flex items-center gap-1.5">
                <Stars value={5} />
                <b className="text-sm font-bold">4.8 average rating</b>
              </span>
              <span className="text-[12.5px] text-ink-3">from learners in 140+ countries</span>
            </div>
          </motion.div>
        </div>

        <HeroStage />
      </div>
    </section>
  )
}

/** Right column: floating preview, continue-learning and certificate cards (decorative, desktop only). */
function HeroStage() {
  const preview = courseById("react")
  const resumeCourse = courseById(me.resume.courseId)
  const resumeProgress = me.owned.find((o) => o.courseId === me.resume.courseId)?.progress ?? 0
  const completed = me.owned.filter((o) => o.progress === 100).map((o) => courseById(o.courseId))[0]

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={fadeIn}
      custom={0.22}
      aria-hidden="true"
      className="relative hidden h-[560px] lg:block xl:h-[520px]"
    >
      {preview && (
        <motion.div
          {...float(6, 0)}
          className="absolute top-[30px] left-0 w-[min(440px,calc(100%-24px))] rounded-[22px] border border-line bg-surface p-3.5 shadow-pop xl:left-10"
        >
          <div className="relative">
            <CourseCover course={preview} size="md" glyph={false} />
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid size-[68px] place-items-center rounded-full bg-white text-brand shadow-pop after:absolute after:-inset-[5px] after:animate-ping-soft after:rounded-full after:border-2 after:border-white">
                <Play className="ml-1 size-7" fill="currentColor" strokeWidth={0} />
              </span>
            </span>
            <span className="absolute top-3.5 right-3.5 inline-flex h-6 items-center rounded-[6px] bg-white/16 px-[9px] text-xs font-bold text-white">
              Preview · 2:14
            </span>
          </div>
          <div className="flex flex-col gap-1.5 px-1.5 pt-3.5 pb-1">
            <p className="font-display text-base leading-snug font-semibold">{preview.title}</p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Rating value={preview.rating} count={preview.ratingCount} />
              <PriceTag course={preview} />
            </div>
          </div>
        </motion.div>
      )}

      {resumeCourse && (
        <motion.div {...float(7, 1.2)} className="absolute top-[360px] right-0 w-[280px] rounded-xl border border-line bg-surface p-4 shadow-pop">
          <div className="flex items-center gap-3">
            <IconTile
              size={52}
              bg={resumeCourse.coverBg}
              fg={resumeCourse.coverFg}
              className={cn("cover-pattern overflow-hidden rounded-xl", motifClass[resumeCourse.motif])}
            >
              {resumeCourse.glyph}
            </IconTile>
            <div className="flex min-w-0 flex-col">
              <span className="text-[12.5px] text-ink-3">Continue learning</span>
              <b className="truncate text-sm font-bold">{shortTitle(resumeCourse.title)}</b>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[12.5px] text-ink-3">
            <span>
              Lecture {me.resume.lecture} of {resumeCourse.lectures}
            </span>
            <b className="font-bold text-brand">{resumeProgress}%</b>
          </div>
          <Progress value={resumeProgress} className="mt-1.5" indicatorClassName="[animation-delay:.8s]" />
        </motion.div>
      )}

      {completed && (
        <motion.div
          {...float(6, 3)}
          className="absolute top-[480px] left-0 flex items-center xl:top-[410px] gap-3 rounded-xl border border-line bg-surface py-3 pr-4 pl-3 shadow-pop"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-amber-bg text-amber">
            <Award className="size-5" />
          </span>
          <div className="flex flex-col">
            <b className="text-sm font-bold">Certificate earned</b>
            <span className="text-[12.5px] text-ink-3">{shortTitle(completed.title)}</span>
          </div>
        </motion.div>
      )}

      <motion.div
        {...float(7, 2)}
        className={cn("absolute top-0 right-6 flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2.5 text-sm shadow-pop")}
      >
        <span className="size-2 rounded-full bg-green" />
        <b className="font-bold">1,240 learning right now</b>
      </motion.div>
    </motion.div>
  )
}
