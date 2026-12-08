import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { Maximize, Minimize, Pause, Play, Rewind, Settings, SkipForward, Volume2, VolumeX } from "lucide-react"
import { toast } from "sonner"
import { clock } from "@/lib/player"
import { cn } from "@/lib/utils"


type PlayerControlsProps = {
  playing: boolean
  onTogglePlay: () => void
  time: number
  duration: number
  onSeek: (seconds: number) => void
  onNext?: () => void
  speed: number
  onCycleSpeed: () => void
  muted: boolean
  onToggleMute: () => void
  captions: boolean
  onToggleCaptions: () => void
  fullscreen: boolean
  onToggleFullscreen: () => void
}

const icb =
  "grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-white transition-colors outline-none hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"

/** Control bar over the video stage (reference/Player.dc.html): scrubber, play, back 5 s, next, time, speed, CC, volume, settings, full screen. */
export function PlayerControls(p: PlayerControlsProps) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-b from-transparent to-ink/90 px-3 pt-10 pb-2.5 text-white sm:px-5 sm:pb-3.5">
      <Scrubber time={p.time} duration={p.duration} onSeek={p.onSeek} />
      <div className="mt-1.5 flex items-center gap-0.5 sm:gap-1.5">
        <button type="button" className={icb} onClick={p.onTogglePlay} aria-label={p.playing ? "Pause" : "Play"} aria-keyshortcuts="Space">
          {p.playing ? <Pause className="size-5" fill="currentColor" strokeWidth={0} /> : <Play className="size-5" fill="currentColor" strokeWidth={0} />}
        </button>
        <button type="button" className={icb} onClick={() => p.onSeek(p.time - 5)} aria-label="Back 5 seconds" aria-keyshortcuts="ArrowLeft">
          <Rewind className="size-[18px]" />
        </button>
        <button type="button" className={icb} onClick={p.onNext} disabled={!p.onNext} aria-label="Next lecture">
          <SkipForward className="size-[18px]" />
        </button>
        <span className="ml-1.5 text-[13px] text-deep-text tabular-nums sm:text-sm">
          {clock(p.time)} / {clock(p.duration)}
        </span>
        <span className="grow" />
        <button
          type="button"
          onClick={p.onCycleSpeed}
          aria-label={`Playback speed ${p.speed}x. Change speed`}
          className={cn(icb, "w-auto min-w-11 px-2 text-sm font-bold")}
        >
          {p.speed}x
        </button>
        <Toggle pressed={p.captions} onClick={p.onToggleCaptions} label="Captions" className="max-sm:hidden">
          <span className="rounded-[4px] border-[1.5px] border-current px-1 text-[11px] leading-[1.35] font-extrabold">CC</span>
        </Toggle>
        <Toggle pressed={p.muted} onClick={p.onToggleMute} label="Mute" shortcut="M">
          {p.muted ? <VolumeX className="size-[18px]" /> : <Volume2 className="size-[18px]" />}
        </Toggle>
        <button
          type="button"
          className={cn(icb, "max-sm:hidden")}
          aria-label="Settings"
          onClick={() => toast("Quality settings aren’t part of this demo", { description: "Lumio is a front-end prototype." })}
        >
          <Settings className="size-[18px]" />
        </button>
        <button type="button" className={icb} onClick={p.onToggleFullscreen} aria-label={p.fullscreen ? "Exit full screen" : "Full screen"}>
          {p.fullscreen ? <Minimize className="size-[18px]" /> : <Maximize className="size-[18px]" />}
        </button>
      </div>
    </div>
  )
}

function Toggle({
  pressed,
  onClick,
  label,
  shortcut,
  className,
  children,
}: {
  pressed: boolean
  onClick: () => void
  label: string
  shortcut?: string
  className?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={cn(icb, pressed && "text-brand-on-deep", className)}
      aria-pressed={pressed}
      aria-label={label}
      aria-keyshortcuts={shortcut}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

/** Seek bar: a keyboard- and pointer-operable slider with buffered and played tracks. */
function Scrubber({ time, duration, onSeek }: { time: number; duration: number; onSeek: (s: number) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const played = duration ? Math.min(1, time / duration) : 0
  const buffered = Math.min(1, played + 0.18)

  const seekTo = (clientX: number) => {
    const r = track.current?.getBoundingClientRect()
    if (!r || !r.width) return
    onSeek(Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * duration)
  }
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    seekTo(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) seekTo(e.clientX)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 }
    if (e.key in step) onSeek(time + step[e.key]!)
    else if (e.key === "Home") onSeek(0)
    else if (e.key === "End") onSeek(duration)
    else return
    // handled here: don't let the player's own shortcuts seek a second time
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(time)}
      aria-valuetext={`${clock(time)} of ${clock(duration)}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onKeyDown={onKeyDown}
      className="group/scrub -my-2 cursor-pointer touch-none rounded-sm py-2 outline-none focus-visible:outline-2 focus-visible:outline-white"
    >
      <div ref={track} className="relative h-[5px] rounded-full bg-white/25">
        <div className="absolute inset-0 origin-left rounded-full bg-white/35" style={{ transform: `scaleX(${buffered})` }} />
        <div className="absolute inset-0 origin-left rounded-full bg-brand-on-deep" style={{ transform: `scaleX(${played})` }} />
        <span
          className="absolute top-1/2 -mt-[7px] -ml-[7px] size-3.5 rounded-full bg-white shadow-pop transition-transform group-hover/scrub:scale-110"
          style={{ left: `${played * 100}%` }}
        />
      </div>
    </div>
  )
}
