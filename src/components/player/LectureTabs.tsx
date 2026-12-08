import { useState, type FormEvent, type ReactNode } from "react"
import { ChevronLeft, ChevronRight, Download, FileText, MessageSquare, Plus, Search, StickyNote, ThumbsUp, Trash2 } from "lucide-react"
import { motion } from "motion/react"
import { toast } from "sonner"
import { RatingBreakdown } from "@/components/course/RatingBreakdown"
import { ReviewCard } from "@/components/course/ReviewCard"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { compact, questions, reviews, type Course } from "@/data/courses"
import { ease } from "@/lib/motion"
import { clock, lectureById, playerSections, type PlayerLecture } from "@/lib/player"
import { cn } from "@/lib/utils"
import { useProgress, type Note } from "@/store/progress"

type LectureTabsProps = {
  course: Course
  lecture: PlayerLecture
  time: number
  onPrev?: () => void
  onNext?: () => void
  /** Jump to a lecture and time (from a saved note) */
  onJump: (lectureId: string, seconds: number) => void
  /** Below 1024px: the course content list, shown as the first tab */
  contentPanel: ReactNode
  /** Desktop: true hides the Course content tab (the sidebar shows instead) */
  desktop: boolean
}

const panel = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, ease } }
const notInDemo = (what: string) => toast(`${what} isn’t part of this demo`, { description: "Lumio is a front-end prototype." })

export function LectureTabs({ course, lecture, time, onPrev, onNext, onJump, contentPanel, desktop }: LectureTabsProps) {
  const [tab, setTab] = useState(desktop ? "overview" : "content")
  // the Course content tab only exists below 1024px
  const active = desktop && tab === "content" ? "overview" : tab

  return (
    <Tabs value={active} onValueChange={setTab} className="px-[18px] sm:px-8">
      <TabsList aria-label="Lecture" className="w-full justify-start gap-6 overflow-x-auto">
        {!desktop && <TabsTrigger value="content">Course content</TabsTrigger>}
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="qa">Q&amp;A</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
        <TabsTrigger value="announcements">Announcements</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      <div className="max-w-[860px] pt-7 pb-14">
        {!desktop && (
          <TabsContent value="content" className="-mx-[18px] -mt-7 border-b border-line sm:-mx-8">
            {contentPanel}
          </TabsContent>
        )}
        <TabsContent value="overview">
          <Overview course={course} lecture={lecture} onPrev={onPrev} onNext={onNext} />
        </TabsContent>
        <TabsContent value="qa">
          <QandA />
        </TabsContent>
        <TabsContent value="notes">
          <Notes course={course} lecture={lecture} time={time} onJump={onJump} />
        </TabsContent>
        <TabsContent value="announcements">
          <motion.div {...panel} className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-7 shadow-xs">
            <h2 className="font-display text-lg font-semibold">Nothing new yet</h2>
            <p className="text-sm text-ink-2">Your instructor hasn’t posted here yet. You’ll get an email when they do.</p>
          </motion.div>
        </TabsContent>
        <TabsContent value="reviews">
          <motion.div {...panel} className="flex flex-col gap-4">
            <h2 className="font-display text-[22px] font-semibold">Student feedback</h2>
            <RatingBreakdown course={course} />
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.map((r) => (
                <ReviewCard key={r.name} review={r} />
              ))}
            </div>
          </motion.div>
        </TabsContent>
      </div>
    </Tabs>
  )
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

function Overview({ course, lecture, onPrev, onNext }: { course: Course; lecture: PlayerLecture; onPrev?: () => void; onNext?: () => void }) {
  const section = playerSections[lecture.sectionIndex]!
  const slug = slugify(lecture.title)
  const resources = [
    { name: `${slug}-start.zip`, icon: Download },
    { name: `${slug}-finished.zip`, icon: Download },
    { name: `${lecture.title} notes.pdf`, icon: FileText },
  ]
  const stats = [
    { value: <>{course.rating.toFixed(1)} <span className="text-star">★</span></>, label: `${compact(course.ratingCount)} ratings` },
    { value: compact(course.students), label: "students" },
    { value: `${course.hours} hours`, label: "total" },
    { value: `${resources.length} files`, label: "in this lecture" },
  ]

  return (
    <motion.div {...panel} className="flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-ink-3">
            Section {section.index + 1} · Lecture {lecture.number}
          </span>
          <h2 className="text-h2">{lecture.title}</h2>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={onPrev} disabled={!onPrev}>
            <ChevronLeft aria-hidden="true" /> Previous
          </Button>
          <Button size="sm" onClick={onNext} disabled={!onNext}>
            Next lecture <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <p className="text-ink-2">
        Part of “{section.title}”. Work through {lecture.title.charAt(0).toLowerCase() + lecture.title.slice(1)} step by step: pause any time, try it
        yourself, then compare your result with the finished files below.
      </p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="flex flex-col gap-0.5 rounded-xl border border-line bg-surface p-4 shadow-xs">
            <b className="font-display text-lg">{s.value}</b>
            <span className="text-[12.5px] text-ink-3">{s.label}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-lg font-semibold">Resources for this lecture</h2>
        <div className="flex flex-wrap gap-2">
          {resources.map(({ name, icon: Icon }) => (
            <Chip key={name} onClick={() => notInDemo("Downloading files")}>
              <Icon className="size-[15px]" aria-hidden="true" /> {name}
            </Chip>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function QandA() {
  const [query, setQuery] = useState("")
  const [voted, setVoted] = useState<string[]>([])
  const q = query.trim().toLowerCase()
  const shown = questions.filter((x) => !q || `${x.title} ${x.body}`.toLowerCase().includes(q))

  return (
    <motion.div {...panel} className="flex flex-col gap-4">
      <label className="flex h-[50px] items-center gap-2.5 rounded-xl border border-line-2 bg-surface px-4 focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/20">
        <Search className="size-[18px] text-ink-3" aria-hidden="true" />
        <span className="sr-only">Search questions</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search all course questions"
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-3"
        />
      </label>
      {shown.length === 0 ? (
        <p className="py-6 text-center text-sm text-ink-3">No questions match “{query}”.</p>
      ) : (
        <ul>
          {shown.map((x) => {
            const on = voted.includes(x.title)
            return (
              <li key={x.title} className="flex items-start gap-3.5 border-b border-line py-4">
                <Avatar initials={x.initials} bg={x.bg} fg={x.fg} size={40} />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="font-sans text-sm font-bold tracking-normal">{x.title}</h3>
                  <p className="text-sm text-ink-2">{x.body}</p>
                  <span className="text-[12.5px] text-ink-3">
                    {x.name} · Lecture {x.lecture} · {x.when} · {x.replies}
                  </span>
                </div>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`Upvote: ${x.title}. ${x.votes + (on ? 1 : 0)} upvotes`}
                  onClick={() => setVoted((v) => (on ? v.filter((t) => t !== x.title) : [...v, x.title]))}
                  className={cn(
                    "flex w-14 shrink-0 cursor-pointer flex-col items-center gap-0.5 rounded-lg py-1.5 outline-none transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-brand",
                    on && "text-brand"
                  )}
                >
                  <ThumbsUp className="size-4" fill={on ? "currentColor" : "none"} aria-hidden="true" />
                  <b className="text-sm tabular-nums">{x.votes + (on ? 1 : 0)}</b>
                  <span className="text-[11px] text-ink-3">upvotes</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <Button className="self-start" onClick={() => notInDemo("Asking questions")}>
        <MessageSquare aria-hidden="true" /> Ask a new question
      </Button>
    </motion.div>
  )
}

const EMPTY_NOTES: Note[] = []

function Notes({ course, lecture, time, onJump }: { course: Course; lecture: PlayerLecture; time: number; onJump: (id: string, s: number) => void }) {
  const notes = useProgress((s) => s.notes[course.id] ?? EMPTY_NOTES)
  const addNote = useProgress((s) => s.addNote)
  const removeNote = useProgress((s) => s.removeNote)
  const [text, setText] = useState("")
  const at = Math.floor(time)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    addNote(course.id, { lectureId: lecture.id, time: at, text: text.trim() })
    setText("")
    toast.success(`Note saved at ${clock(at)}`)
  }

  return (
    <motion.div {...panel} className="flex flex-col gap-4">
      <form onSubmit={submit} className="flex flex-col gap-2.5 sm:flex-row">
        <span className="grid h-12 shrink-0 place-items-center self-start rounded-xl bg-brand-soft px-3.5 text-sm font-bold text-brand-ink tabular-nums">
          {clock(at)}
        </span>
        <label htmlFor="new-note" className="sr-only">
          New note at {clock(at)}
        </label>
        <Input id="new-note" value={text} onChange={(e) => setText(e.target.value)} placeholder={`Create a new note at ${clock(at)}`} className="flex-1" />
        <Button type="submit" disabled={!text.trim()}>
          <Plus aria-hidden="true" /> Save note
        </Button>
      </form>
      {notes.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-line-2 px-6 py-10 text-center">
          <StickyNote className="size-6 text-ink-3" aria-hidden="true" />
          <p className="text-sm text-ink-2">No notes yet. Notes are saved at the video’s current time, so you can jump back later.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {notes.map((n) => {
            const l = lectureById(n.lectureId)
            return (
              <motion.li
                key={n.id}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-[18px] shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onJump(n.lectureId, n.time)}
                    aria-label={`Jump to ${clock(n.time)}${l ? ` in ${l.title}` : ""}`}
                    className="cursor-pointer rounded-full bg-brand-soft px-2.5 py-0.5 text-[12.5px] font-bold text-brand-ink tabular-nums outline-none hover:bg-brand-line focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {clock(n.time)}
                  </button>
                  {l && (
                    <b className="min-w-0 flex-1 truncate text-sm">
                      Section {l.sectionIndex + 1} · {l.title}
                    </b>
                  )}
                  <button
                    type="button"
                    onClick={() => removeNote(course.id, n.id)}
                    aria-label="Delete note"
                    className="ml-auto grid size-8 cursor-pointer place-items-center rounded-md text-ink-3 outline-none hover:bg-hover hover:text-red focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <p className="text-sm text-ink-2">{n.text}</p>
              </motion.li>
            )
          })}
        </ul>
      )}
    </motion.div>
  )
}
