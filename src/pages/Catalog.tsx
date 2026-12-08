import { useSearchParams } from "react-router-dom"
import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

export default function Catalog() {
  const [params] = useSearchParams()
  const query = params.toString()
  return (
    <PlaceholderPage title="All courses" route="/courses" reference="Catalog.dc.html" detail={query ? `Filters: ${query}` : undefined} />
  )
}
