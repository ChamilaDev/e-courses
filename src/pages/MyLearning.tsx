import { useMemo, useState, type ReactNode } from "react"
import { Award, Flame, Heart, Search } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link, useSearchParams } from "react-router-dom"
import { CourseCard } from "@/components/course/CourseCard"
import { CertificateCard } from "@/components/learning/CertificateCard"
import { ContinueCard } from "@/components/learning/ContinueCard"
import { ProgressCourseCard } from "@/components/learning/ProgressCourseCard"
import { WeeklyGoal } from "@/components/learning/WeeklyGoal"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { courseById, me, type Course } from "@/data/courses"
import { ease, rise, stagger } from "@/lib/motion"
import { playerLectures } from "@/lib/player"
import { useProgress } from "@/store/progress"
import { useSession } from "@/store/session"
import { useWishlist } from "@/store/wishlist"

const tabIds = ["all", "in-progress", "completed", "wishlist", "certificates"] as const
type TabId = (typeof tabIds)[number]
const tabLabels: Record<TabId, string> = {
  all: "All courses",
  "in-progress": "In progress",
  completed: "Completed",
  wishlist: "Wishlist",
  certificates: "Certificates",
}
const isTab = (v: string | null): v is TabId => tabIds.includes(v as TabId)

type OwnedItem = { course: Course; progress: number }

/** Resume info for courses without a saved position: their first lecture */
const first = playerLectures[0]!
const firstLecture = { section: 1, lecture: first.number, title: first.title, minutesLeft: Math.ceil(first.seconds / 60) }

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
}

const gridClass = "grid grid-cols-1 gap-x-6 gap-y-7 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"

export default function MyLearning() {
  const [params, setParams] = useSearchParams()
  const tab: TabId = isTab(params.get("tab")) ? (params.get("tab") as TabId) : "all"
  const setTab = (t: string) => {
    const next = new URLSearchParams(params)
    if (t === "all") next.delete("tab")
    else next.set("tab", t)
    setParams(next, { preventScrollReset: true })
  }

  const firstName = useSession((s) => s.user?.firstName)
  const ownedRaw = useProgress((s) => s.owned)
  const wishIds = useWishlist((s) => s.ids)
  const [query, setQuery] = useState("")

  const owned = useMemo<OwnedItem[]>(
    () => ownedRaw.flatMap((o) => (courseById(o.courseId) ? [{ course: courseById(o.courseId)!, progress: o.progress }] : [])),
    [ownedRaw]
  )
  const wishlist = useMemo(() => wishIds.map(courseById).filter((c): c is Course => Boolean(c)), [wishIds])
  const inProgress = owned.filter((o) => o.progress > 0 && o.progress < 100)
  const completed = owned.filter((o) => o.progress >= 100)
  const counts: Record<TabId, number> = {
    all: owned.length,
    "in-progress": inProgress.length,
    completed: completed.length,
    wishlist: wishlist.length,
    certificates: completed.length,
  }

  const resume = owned.find((o) => o.course.id === me.resume.courseId && o.progress < 100) ?? inProgress[0]
  const q = query.trim().toLowerCase()
  const match = (c: Course) => !q || c.title.toLowerCase().includes(q)
  const listFor: Record<"all" | "in-progress" | "completed", OwnedItem[]> = { all: owned, "in-progress": inProgress, completed }

  return (
    <main>
      <title>My learning | Lumio</title>
      <Tabs value={tab} onValueChange={setTab}>
        <section className="bg-deep pt-11 text-white">
          <div className="wrap">
            <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="flex flex-wrap items-end justify-between gap-5">
              <div className="flex flex-col gap-1.5">
                <motion.p variants={rise} className="text-deep-ink">
                  {greeting()}
                  {firstName ? `, ${firstName}` : ""}
                </motion.p>
                <motion.h1 variants={rise} className="text-h1 text-white">
                  My learning
                </motion.h1>
              </div>
              <motion.ul variants={rise} className="flex flex-wrap gap-2.5 text-sm">
                <li className="flex h-10 items-center gap-2 rounded-full bg-deep-2 px-3.5 text-amber-bg">
                  <Flame className="size-4" aria-hidden="true" />
                  <b>{me.streakDays}-day streak</b>
                </li>
                <li className="flex h-10 items-center gap-2 rounded-full bg-deep-2 px-3.5 text-deep-text">
                  <Award className="size-4" aria-hidden="true" />
                  <b>
                    {completed.length} {completed.length === 1 ? "certificate" : "certificates"}
                  </b>
                </li>
              </motion.ul>
            </motion.div>
            <TabsList variant="deep" aria-label="My learning" className="mt-7 w-full justify-start overflow-x-auto">
              {tabIds.map((t) => (
                <TabsTrigger key={t} value={t} className="shrink-0 gap-2">
                  {tabLabels[t]}
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-deep-2 px-[7px] text-xs font-bold text-deep-ink">{counts[t]}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </section>

        <div className="wrap pt-9 pb-24">
          {(["all", "in-progress", "completed"] as const).map((t) => (
            <TabsContent key={t} value={t} className="flex flex-col gap-8">
              {t !== "completed" && resume && (
                <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                  <ContinueCard course={resume.course} progress={resume.progress} resume={resume.course.id === me.resume.courseId ? me.resume : firstLecture} />
                  <WeeklyGoal />
                </motion.div>
              )}
              <div className="flex flex-col gap-[18px]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-h2">{tabLabels[t]}</h2>
                  <label className="flex h-[42px] w-full max-w-[300px] items-center gap-2.5 rounded-full border border-line-2 bg-surface px-4 focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/20">
                    <Search className="size-4 text-ink-3" aria-hidden="true" />
                    <span className="sr-only">Search my courses</span>
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search my courses"
                      className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-3"
                    />
                  </label>
                </div>
                <OwnedGrid items={listFor[t].filter((o) => match(o.course))} empty={q ? "search" : t} />
              </div>
            </TabsContent>
          ))}

          <TabsContent value="wishlist" className="flex flex-col gap-[18px]">
            <h2 className="text-h2">Wishlist</h2>
            {wishlist.length === 0 ? (
              <Empty
                icon={<Heart className="size-7" />}
                title="Your wishlist is empty"
                text="Tap the heart on any course to save it here for later."
              />
            ) : (
              <motion.ul variants={stagger(0.05)} initial="hidden" animate="show" className={gridClass}>
                <AnimatePresence mode="popLayout" initial={false}>
                  {wishlist.map((c) => (
                    <motion.li
                      key={c.id}
                      layout
                      variants={rise}
                      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25, ease } }}
                      className="grid"
                    >
                      <CourseCard course={c} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </TabsContent>

          <TabsContent value="certificates" className="flex flex-col gap-[18px]">
            <h2 className="text-h2">Certificates</h2>
            {completed.length === 0 ? (
              <Empty icon={<Award className="size-7" />} title="No certificates yet" text="Finish a course to earn its certificate of completion." />
            ) : (
              <motion.ul variants={stagger(0.06)} initial="hidden" animate="show" className="grid gap-5 lg:grid-cols-2">
                {completed.map((o) => (
                  <motion.li key={o.course.id} variants={rise} className="grid">
                    <CertificateCard course={o.course} />
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </TabsContent>
        </div>
      </Tabs>
    </main>
  )
}

function OwnedGrid({ items, empty }: { items: OwnedItem[]; empty: TabId | "search" }) {
  if (items.length === 0) {
    const copy = {
      search: ["No courses match your search", "Try another word from the course title."],
      all: ["You haven’t enrolled in a course yet", "Find something you’d like to learn and start today."],
      "in-progress": ["Nothing in progress", "Start a course and it will show up here."],
      completed: ["No completed courses yet", "Keep going: your finished courses will show up here."],
    } as Record<string, [string, string]>
    const [title, text] = copy[empty] ?? copy.all!
    return <Empty icon={<Search className="size-7" />} title={title} text={text} />
  }
  return (
    <motion.ul variants={stagger(0.05)} initial="hidden" animate="show" className={gridClass}>
      {items.map((o) => (
        <motion.li key={o.course.id} variants={rise} className="grid">
          <ProgressCourseCard course={o.course} progress={o.progress} />
        </motion.li>
      ))}
    </motion.ul>
  )
}

function Empty({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center shadow-xs">
      <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand" aria-hidden="true">
        {icon}
      </span>
      <h3 className="font-display text-[22px] font-semibold">{title}</h3>
      <p className="text-ink-2">{text}</p>
      <Button asChild className="mt-2">
        <Link to="/courses">Browse courses</Link>
      </Button>
    </div>
  )
}
