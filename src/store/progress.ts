import { create } from "zustand"
import { persist } from "zustand/middleware"
import { courseById, me } from "@/data/courses"

export type OwnedCourse = {
  courseId: string
  /** 0–100 */
  progress: number
}

type ProgressState = {
  owned: OwnedCourse[]
  /** Completed lecture ids per course id */
  completed: Record<string, string[]>
  /** Add courses to My learning at 0% (checkout). Already-owned courses are left alone. */
  enroll: (ids: string[]) => void
  isOwned: (id: string) => boolean
  isCompleted: (courseId: string, lectureId: string) => boolean
  /** Tick or untick a lecture; the course's progress moves by one lecture's share. */
  toggleLecture: (courseId: string, lectureId: string) => void
}

const clamp = (n: number) => Math.min(100, Math.max(0, n))

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      // first load: seeded from the demo user
      owned: me.owned.map((o) => ({ ...o })),
      completed: {},
      enroll: (ids) =>
        set((s) => {
          const have = new Set(s.owned.map((o) => o.courseId))
          const added = ids.filter((id) => !have.has(id)).map((courseId) => ({ courseId, progress: 0 }))
          return added.length ? { owned: [...added, ...s.owned] } : s
        }),
      isOwned: (id) => get().owned.some((o) => o.courseId === id),
      isCompleted: (courseId, lectureId) => (get().completed[courseId] ?? []).includes(lectureId),
      toggleLecture: (courseId, lectureId) =>
        set((s) => {
          const done = s.completed[courseId] ?? []
          const isDone = done.includes(lectureId)
          const lectures = courseById(courseId)?.lectures ?? 1
          const step = (isDone ? -100 : 100) / lectures
          return {
            completed: { ...s.completed, [courseId]: isDone ? done.filter((x) => x !== lectureId) : [...done, lectureId] },
            owned: s.owned.map((o) =>
              o.courseId === courseId ? { ...o, progress: Math.round(clamp(o.progress + step) * 10) / 10 } : o
            ),
          }
        }),
    }),
    { name: "lumio-progress", version: 1, partialize: (s) => ({ owned: s.owned, completed: s.completed }) }
  )
)

export const useIsOwned = (id: string) => useProgress((s) => s.owned.some((o) => o.courseId === id))
export const useCourseProgress = (id: string) => useProgress((s) => s.owned.find((o) => o.courseId === id)?.progress ?? 0)
