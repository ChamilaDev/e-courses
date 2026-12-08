import { PlaceholderPage } from "@/components/layout/PlaceholderPage"

type SignInProps = { mode: "login" | "signup" }

export default function SignIn({ mode }: SignInProps) {
  return mode === "login" ? (
    <PlaceholderPage title="Welcome back" route="/login" reference="SignIn.dc.html" />
  ) : (
    <PlaceholderPage title="Create your account" route="/signup" reference="SignIn.dc.html" />
  )
}
