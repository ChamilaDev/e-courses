import type { ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { motion } from "motion/react"
import type { Course } from "@/data/courses"
import { cn } from "@/lib/utils"

type VideoStageProps = {
  course: Pick<Course, "coverTitle" | "glyph">
  lectureTitle: string
  playing: boolean
  onTogglePlay: () => void
  /** 0–100 played */
  progress?: number
  /** Player mode: the control bar (and captions) overlaid at the bottom. The surface then becomes a mouse-only toggle. */
  children?: ReactNode
  className?: string
}

/** Lines of the mock code slide: [indent, width %, colour token] */
const lines: [number, number, string][] = [
  [0, 46, "bg-brand-on-deep"],
  [1, 62, "bg-deep-ink"],
  [1, 38, "bg-star"],
  [2, 54, "bg-deep-ink"],
  [2, 30, "bg-green-bg"],
  [1, 44, "bg-deep-ink"],
  [0, 18, "bg-brand-on-deep"],
]

/**
 * Dark mock video stage (no real video in the demo): a code slide with the course glyph and lecture title,
 * a big play button and a played bar. The button is a real, labelled toggle.
 */
export function VideoStage({ course, lectureTitle, playing, onTogglePlay, progress = 0, children, className }: VideoStageProps) {
  const player = children !== undefined
  return (
    <div className={cn("relative aspect-video w-full overflow-hidden rounded-xl bg-ink text-white", className)}>
      <div aria-hidden="true" className="cover-pattern motif-grid absolute inset-0 text-deep-ring" />
      {/* the "slide" */}
      <div aria-hidden="true" className="absolute inset-[8%] flex flex-col gap-[4%] rounded-lg border border-white/10 bg-deep/80 p-[4%]">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-white/12 font-display text-sm font-bold">{course.glyph}</span>
          <span className="min-w-0 truncate font-display text-sm font-semibold text-deep-text sm:text-base">{lectureTitle}</span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-[6%]">
          {lines.map(([indent, width, color], i) => (
            <span key={i} className={cn("h-[5%] min-h-1.5 rounded-full opacity-70", color)} style={{ width: `${width}%`, marginLeft: `${indent * 6}%` }} />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={playing ? "Pause preview" : "Play preview"}
        aria-pressed={playing}
        // in the player the control bar has the accessible play button; this is a click target only
        tabIndex={player ? -1 : undefined}
        aria-hidden={player || undefined}
        className="absolute inset-0 grid cursor-pointer place-items-center outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        <motion.span
          animate={{ opacity: playing ? 0 : 1, scale: playing ? 0.85 : 1 }}
          transition={{ duration: 0.25 }}
          className="relative grid size-16 place-items-center rounded-full bg-white text-brand shadow-pop after:absolute after:-inset-[5px] after:animate-ping-soft after:rounded-full after:border-2 after:border-white sm:size-[72px]"
        >
          {playing ? <Pause className="size-7" fill="currentColor" strokeWidth={0} /> : <Play className="ml-1 size-7" fill="currentColor" strokeWidth={0} />}
        </motion.span>
      </button>

      {player ? (
        children
      ) : (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <div className="h-full origin-left bg-brand-on-deep transition-transform duration-300" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      )}
    </div>
  )
}
