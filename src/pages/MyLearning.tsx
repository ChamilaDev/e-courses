import { useSearchParams } from "react-router-dom"
import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

export default function MyLearning() {
  const [params] = useSearchParams()
  const tab = params.get("tab") ?? "progress"
  return <PlaceholderPage title="My learning" route="/my-learning" reference="MyLearning.dc.html" detail={`Tab: ${tab}`} />
}
