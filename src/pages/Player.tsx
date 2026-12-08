import { useParams } from "react-router-dom"
import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

export default function Player() {
  const { slug } = useParams()
  return <PlaceholderPage title="Course player" route={`/learn/${slug ?? ""}`} reference="Player.dc.html" />
}
