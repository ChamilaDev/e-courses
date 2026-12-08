import { create } from "zustand"
import { persist } from "zustand/middleware"
import { me } from "@/data/courses"

type WishlistState = {
  ids: string[]
  toggle: (id: string) => void
  add: (id: string) => void
  remove: (id: string) => void
  has: (id: string) => boolean
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      // first load: seeded from the demo user
      ids: [...me.wishlist],
      toggle: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] })),
      add: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids : [...s.ids, id] })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "lumio-wishlist", version: 1, partialize: (s) => ({ ids: s.ids }) }
  )
)

/** Subscribe to one course's saved state (re-renders only when it flips). */
export const useIsWished = (id: string) => useWishlist((s) => s.ids.includes(id))
