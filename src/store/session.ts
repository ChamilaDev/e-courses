import { create } from "zustand"
import { persist } from "zustand/middleware"
import { me } from "@/data/courses"

export type SessionUser = { name: string; firstName: string; initials: string; email: string }

const demoUser: SessionUser = {
  name: me.name,
  firstName: me.firstName,
  initials: me.initials,
  email: "sara@example.com",
}

type SessionState = {
  signedIn: boolean
  user: SessionUser | null
  /** Demo sign-in: no server. A name from the sign-up form replaces the demo name. */
  signIn: (details?: { name?: string; email?: string }) => void
  signOut: () => void
  /** Instructor ids the learner follows */
  following: string[]
  toggleFollow: (instructorId: string) => void
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("")

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      // first load: signed in as the demo user, so the seeded cart, wishlist and courses make sense
      signedIn: true,
      user: demoUser,
      signIn: (details) => {
        const name = details?.name?.trim()
        set({
          signedIn: true,
          user: {
            ...demoUser,
            ...(name ? { name, firstName: name.split(/\s+/)[0]!, initials: initialsOf(name) } : {}),
            ...(details?.email ? { email: details.email } : {}),
          },
        })
      },
      signOut: () => set({ signedIn: false, user: null }),
      following: [],
      toggleFollow: (id) => set((s) => ({ following: s.following.includes(id) ? s.following.filter((x) => x !== id) : [...s.following, id] })),
    }),
    { name: "lumio-session", version: 1, partialize: (s) => ({ signedIn: s.signedIn, user: s.user, following: s.following }) }
  )
)
