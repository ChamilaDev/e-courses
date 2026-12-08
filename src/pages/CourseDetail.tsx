import { useParams } from "react-router-dom"
import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

export default function CourseDetail() {
  const { slug } = useParams()
  return <PlaceholderPage title="Course detail" route={`/course/${slug ?? ""}`} reference="Course.dc.html" />
}
