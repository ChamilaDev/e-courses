import { useEffect, useState } from "react"
import { PlayCircle } from "lucide-react"
import { VideoStage } from "@/components/player/VideoStage"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { curriculum, type Course, type Lecture } from "@/data/courses"
import { cn } from "@/lib/utils"

/** Every free-preview lecture in the (shared demo) curriculum */
const previewLectures: Lecture[] = curriculum.flatMap((s) => s.items.filter((l) => l.preview))

type PreviewDialogProps = {
  course: Course
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Lecture to start on (title); defaults to the first preview */
  startWith?: string
}

/** "Preview this course": mock video stage + the list of free previews. */
export function PreviewDialog({ course, open, onOpenChange, startWith }: PreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-5 bg-deep p-5 text-white sm:max-w-[720px] sm:p-7 [&>button]:text-deep-text [&>button]:hover:bg-deep-2 [&>button]:hover:text-white">
        {/* remounts per open, so it starts paused on the chosen lecture */}
        {open && <PreviewBody course={course} startWith={startWith} />}
      </DialogContent>
    </Dialog>
  )
}

function PreviewBody({ course, startWith }: { course: Course; startWith?: string }) {
  const [current, setCurrent] = useState(() => Math.max(0, previewLectures.findIndex((l) => l.title === startWith)))
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const lecture = previewLectures[current]!

  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setProgress((p) => (p >= 100 ? 100 : p + 0.5)), 150)
    return () => window.clearInterval(t)
  }, [playing])

  const pick = (i: number) => {
    setCurrent(i)
    setProgress(0)
    setPlaying(true)
  }

  return (
    <>
      <DialogHeader>
        <p className="text-[12.5px] font-bold tracking-[0.06em] text-brand-on-deep uppercase">Course preview</p>
        <DialogTitle className="text-white">{course.title}</DialogTitle>
        <DialogDescription className="text-deep-ink">Now previewing: {lecture.title}</DialogDescription>
      </DialogHeader>
      <VideoStage course={course} lectureTitle={lecture.title} playing={playing} onTogglePlay={() => setPlaying((p) => !p)} progress={progress} />
      <div>
        <p className="mb-2 text-sm font-semibold text-deep-text">Free sample videos</p>
        <ul className="flex flex-col gap-1">
          {previewLectures.map((l, i) => (
            <li key={l.title}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-current={i === current ? "true" : undefined}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm outline-none transition-colors focus-visible:outline-2 focus-visible:outline-white",
                  i === current ? "bg-deep-2 text-white" : "text-deep-ink hover:bg-deep-2/60 hover:text-white"
                )}
              >
                <PlayCircle className="size-[18px] shrink-0" aria-hidden="true" />
                <span className="flex-1">{l.title}</span>
                <span className="tabular-nums">{l.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
