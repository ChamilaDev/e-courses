import { curriculum, type Lecture } from "@/data/courses"

export type PlayerLecture = Lecture & {
  /** Stable id for the progress store: "s{section}-l{item}" */
  id: string
  sectionIndex: number
  /** Lecture number across the whole course (sections are numbered by their full lecture counts) */
  number: number
  /** Simulated duration in seconds */
  seconds: number
}

export type PlayerSection = {
  index: number
  title: string
  lectures: number
  length: string
  items: PlayerLecture[]
}

/** "16:35" → 995 s; articles ("2 pages") read for two minutes per page */
export function lengthToSeconds(length: string): number {
  const clock = /^(\d+):(\d{2})$/.exec(length)
  if (clock) return Number(clock[1]) * 60 + Number(clock[2])
  const pages = /^(\d+)\s*pages?$/.exec(length)
  return pages ? Number(pages[1]) * 120 : 300
}

/** 338 → "05:38" */
export const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds))
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
}

let start = 1
/** The shared demo curriculum with ids, numbers and durations. Only listed lectures are playable. */
export const playerSections: PlayerSection[] = curriculum.map((s, si) => {
  const first = start
  start += s.lectures
  return {
    index: si,
    title: s.title,
    lectures: s.lectures,
    length: s.length,
    items: s.items.map((l, li) => ({ ...l, id: `s${si}-l${li}`, sectionIndex: si, number: first + li, seconds: lengthToSeconds(l.length) })),
  }
})

export const playerLectures: PlayerLecture[] = playerSections.flatMap((s) => s.items)
export const lectureById = (id: string | null) => playerLectures.find((l) => l.id === id)

/** Playback speeds the speed button cycles through */
export const speeds = [1, 1.25, 1.5, 2] as const
