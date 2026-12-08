import { useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useSession } from "@/store/session"

/** Sign out of the demo session, go home and confirm with a toast. */
export function useSignOut() {
  const signOut = useSession((s) => s.signOut)
  const navigate = useNavigate()
  return useCallback(() => {
    signOut()
    navigate("/")
    toast("You’ve logged out", { description: "Your cart and wishlist are kept on this device." })
  }, [signOut, navigate])
}

export const showAccountSettingsToast = () =>
  toast("Account settings aren’t part of this demo", { description: "Lumio is a front-end prototype." })
