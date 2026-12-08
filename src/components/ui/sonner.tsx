import type { CSSProperties } from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

/** Lumio is light only, so the toaster is pinned to the light theme. */
const Toaster = (props: ToasterProps) => (
  <Sonner
    theme="light"
    position="bottom-right"
    className="toaster group"
    icons={{
      success: <CircleCheckIcon className="size-4 text-green" strokeWidth={1.8} />,
      info: <InfoIcon className="size-4 text-brand" strokeWidth={1.8} />,
      warning: <TriangleAlertIcon className="size-4 text-amber" strokeWidth={1.8} />,
      error: <OctagonXIcon className="size-4 text-red" strokeWidth={1.8} />,
      loading: <Loader2Icon className="size-4 animate-spin" strokeWidth={1.8} />,
    }}
    style={
      {
        "--normal-bg": "var(--surface)",
        "--normal-text": "var(--ink)",
        "--normal-border": "var(--line)",
        "--border-radius": "14px",
      } as CSSProperties
    }
    toastOptions={{
      classNames: {
        toast: "font-sans !shadow-pop",
        title: "!font-semibold",
        description: "!text-ink-3",
        actionButton: "!bg-brand !text-white !rounded-[10px] !font-semibold !h-8 !px-3",
      },
    }}
    {...props}
  />
)

export { Toaster }
