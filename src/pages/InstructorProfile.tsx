import { useParams } from "react-router-dom"
import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

export default function InstructorProfile() {
  const { id } = useParams()
  return <PlaceholderPage title="Instructor profile" route={`/instructor/${id ?? ""}`} reference="Instructor.dc.html" />
}
