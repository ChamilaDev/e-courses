import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { Lock, PanelRightOpen } from "lucide-react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import { toast } from "sonner"
import { NotFoundState } from "@/components/layout/NotFoundState"
import { LectureSidebar } from "@/components/player/LectureSidebar"
import { LectureTabs } from "@/components/player/LectureTabs"
import { PlayerControls } from "@/components/player/PlayerControls"
import { VideoStage } from "@/components/player/VideoStage"
import { Button } from "@/components/ui/button"
import { courseBySlug, type Course } from "@/data/courses"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { clock, lectureById, playerLectures, playerSections, speeds } from "@/lib/player"
import { useIsOwned, useProgress } from "@/store/progress"

export default function Player() {
  const { slug = "" } = useParams()
  const course = courseBySlug(slug)
  const owned = useIsOwned(course?.id ?? "")

  if (!course) {
    return <NotFoundState title="We can’t find that course" description="The link may be broken, or the course may have moved. Try a search instead." />
  }
  if (!owned) return <NotEnrolled course={course} />
  return <PlayerView key={course.id} course={course} />
}

const TICK_MS = 250

/** Lectures the seeded progress % already covers, in order (used until the learner ticks their own). */
const seededIds = (progress: number) => playerLectures.slice(0, Math.round((progress / 100) * playerLectures.length)).map((l) => l.id)

function PlayerView({ course }: { course: Course }) {
  const progress = useProgress((s) => s.owned.find((o) => o.courseId === course.id)?.progress ?? 0)
  const stored = useProgress((s) => s.completed[course.id])
  const seedCompleted = useProgress((s) => s.seedCompleted)
  const toggleLecture = useProgress((s) => s.toggleLecture)
  // seeded once, at the progress the learner arrived with
  const [initialProgress] = useState(progress)
  const completed = useMemo(() => stored ?? seededIds(initialProgress), [stored, initialProgress])
  useEffect(() => {
    seedCompleted(course.id, seededIds(initialProgress))
  }, [course.id, initialProgress, seedCompleted])

  // current lecture: ?lecture=… or the first one not yet done
  const [params, setParams] = useSearchParams()
  // picked once, so ticking the current lecture doesn't jump to another
  const [startId] = useState(() => (playerLectures.find((l) => !completed.includes(l.id)) ?? playerLectures[0]!).id)
  const lecture = lectureById(params.get("lecture")) ?? lectureById(startId)!
  const index = playerLectures.indexOf(lecture)
  const prev = playerLectures[index - 1]
  const next = playerLectures[index + 1]

  // playback (simulated: no video files in the demo)
  const [playing, setPlaying] = useState(false)
  const [speedIndex, setSpeedIndex] = useState(0)
  const [muted, setMuted] = useState(false)
  const [captions, setCaptions] = useState(false)
  const clockRef = useRef({ id: lecture.id, t: 0 })
  const [clockState, setClockState] = useState({ id: lecture.id, t: 0 })
  const time = clockState.id === lecture.id ? clockState.t : 0
  const setClock = useCallback((id: string, t: number) => {
    clockRef.current = { id, t }
    setClockState({ id, t })
  }, [])

  const goTo = useCallback(
    (id: string, t = 0) => {
      setClock(id, t)
      const nextParams = new URLSearchParams(params)
      nextParams.set("lecture", id)
      setParams(nextParams, { preventScrollReset: true })
    },
    [params, setParams, setClock]
  )

  const onEnded = useCallback(
    (id: string) => {
      const st = useProgress.getState()
      if (!st.isCompleted(course.id, id)) st.toggleLecture(course.id, id)
      const after = playerLectures[playerLectures.findIndex((l) => l.id === id) + 1]
      toast.success("Lecture complete", after ? { description: after.title, action: { label: "Next lecture", onClick: () => goTo(after.id) } } : undefined)
    },
    [course.id, goTo]
  )

  const speed = speeds[speedIndex]!
  useEffect(() => {
    if (!playing) return
    const id = lecture.id
    const duration = lecture.seconds
    let t = clockRef.current.id === id ? clockRef.current.t : 0
    if (t >= duration) t = 0 // play again from the start
    const timer = window.setInterval(() => {
      t = Math.min(duration, t + (TICK_MS / 1000) * speed)
      setClock(id, t)
      if (t >= duration) {
        window.clearInterval(timer)
        setPlaying(false)
        onEnded(id)
      }
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [playing, speed, lecture.id, lecture.seconds, setClock, onEnded])

  const seek = (t: number) => setClock(lecture.id, Math.min(lecture.seconds, Math.max(0, t)))
  const togglePlay = () => setPlaying((p) => !p)

  // full screen on the player region
  const region = useRef<HTMLDivElement>(null)
  const [fullscreen, setFullscreen] = useState(false)
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === region.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void region.current?.requestFullscreen?.().catch(() => toast("Full screen isn’t available here"))
  }

  // shortcuts only while focus is inside the player region
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const onButton = (e.target as HTMLElement).closest("button") !== null
    if (e.key === " " || e.key === "k") {
      if (onButton && e.key === " ") return // Space already activates the focused button
      e.preventDefault()
      togglePlay()
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault()
      seek(time + (e.key === "ArrowLeft" ? -5 : 5))
    } else if (e.key === "m" || e.key === "M") {
      setMuted((m) => !m)
    }
  }

  const desktop = useMediaQuery("(min-width: 1024px)")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const sidebarProps = {
    sections: playerSections,
    currentId: lecture.id,
    completed,
    onToggle: (id: string) => toggleLecture(course.id, id),
    onSelect: (id: string) => goTo(id),
  }

  return (
    <main className="flex items-start">
      <title>{`${lecture.title} | ${course.title} | Lumio`}</title>
      {/* the visible lecture title sits in the Overview tab; this one is always present */}
      <h1 className="sr-only">
        {course.title}: lecture {lecture.number}, {lecture.title}
      </h1>
      <div className="min-w-0 flex-1">
        <div className="relative bg-ink">
          {desktop && !sidebarOpen && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              className="absolute top-3 right-3 z-20 border-transparent bg-white/90"
            >
              <PanelRightOpen aria-hidden="true" /> Course content
            </Button>
          )}
          <div
            ref={region}
            role="region"
            aria-label={`Video player: ${lecture.title}`}
            aria-describedby="player-keys"
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="mx-auto max-w-[min(100%,calc((100svh-64px)*16/9*0.82))] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-on-deep [&:fullscreen]:flex [&:fullscreen]:max-w-none [&:fullscreen]:items-center [&:fullscreen]:bg-ink"
          >
            <p id="player-keys" className="sr-only">
              Keyboard: Space or K to play and pause, left and right arrows to seek 5 seconds, M to mute.
            </p>
            <VideoStage course={course} lectureTitle={lecture.title} playing={playing} onTogglePlay={togglePlay} className="rounded-none">
              {captions && (
                <p className="absolute inset-x-0 bottom-[86px] z-10 text-center" aria-hidden="true">
                  <span className="rounded-md bg-ink/80 px-3 py-1 text-sm text-white">{lecture.title}</span>
                </p>
              )}
              <PlayerControls
                playing={playing}
                onTogglePlay={togglePlay}
                time={time}
                duration={lecture.seconds}
                onSeek={seek}
                onNext={next ? () => goTo(next.id) : undefined}
                speed={speed}
                onCycleSpeed={() => setSpeedIndex((i) => (i + 1) % speeds.length)}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
                captions={captions}
                onToggleCaptions={() => setCaptions((c) => !c)}
                fullscreen={fullscreen}
                onToggleFullscreen={toggleFullscreen}
              />
            </VideoStage>
            <p className="sr-only" aria-live="polite">
              {playing ? "Playing" : `Paused at ${clock(time)}`}
              {muted ? ", muted" : ""}
            </p>
          </div>
        </div>
        <LectureTabs
          course={course}
          lecture={lecture}
          time={time}
          onPrev={prev ? () => goTo(prev.id) : undefined}
          onNext={next ? () => goTo(next.id) : undefined}
          onJump={(id, t) => {
            goTo(id, t)
            region.current?.focus({ preventScroll: true })
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          desktop={desktop}
          contentPanel={<LectureSidebar {...sidebarProps} hideHeading />}
        />
      </div>
      {desktop && sidebarOpen && (
        <aside
          aria-label="Course content"
          className="sticky top-0 h-svh w-[380px] shrink-0 overflow-y-auto border-l border-line bg-surface xl:w-[400px]"
        >
          <LectureSidebar {...sidebarProps} onClose={() => setSidebarOpen(false)} />
        </aside>
      )}
    </main>
  )
}

function NotEnrolled({ course }: { course: Course }) {
  return (
    <main className="wrap flex max-w-[560px] flex-col items-center gap-3 pt-20 pb-28 text-center">
      <title>{`${course.title} | Lumio`}</title>
      <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand" aria-hidden="true">
        <Lock className="size-7" />
      </span>
      <h1 className="text-h1">Enroll to start learning</h1>
      <p className="text-lead text-ink-2">You don’t own “{course.title}” yet. Get lifetime access to every lecture, then come back here.</p>
      <Button asChild size="lg" className="mt-3">
        <Link to={`/course/${course.slug}`}>View course</Link>
      </Button>
    </main>
  )
}
