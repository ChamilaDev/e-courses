import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

type PlaceholderPageProps = {
  title: string
  route: string
  reference?: string
  detail?: string
}

/** Temporary page body used until each page is built from its reference design. */
export function PlaceholderPage({ title, route, reference, detail }: PlaceholderPageProps) {
  return (
    <main className="mx-auto flex min-h-svh max-w-[1280px] flex-col items-start justify-center gap-5 px-[18px] py-24 md:px-8">
      <p className="eyebrow">{route}</p>
      <h1 className="text-h1">{title}</h1>
      {detail && <p className="text-lead">{detail}</p>}
      {reference && <p className="text-sm text-ink-3">Reference: reference/{reference}</p>}
      <Button asChild variant="secondary" size="sm">
        <Link to="/">Back to home</Link>
      </Button>
    </main>
  )
}
