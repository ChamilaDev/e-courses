import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeOff } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useForm, type FieldError } from "react-hook-form"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "sonner"
import { z } from "zod"
import { CourseBadge } from "@/components/course/Badge"
import { CourseCover } from "@/components/course/CourseCover"
import { Logo } from "@/components/layout/Logo"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { courseById, testimonials } from "@/data/courses"
import { safeNext } from "@/lib/links"
import { ease, float, rise, stagger } from "@/lib/motion"
import { cn, formatRating } from "@/lib/utils"
import { useCourseProgress } from "@/store/progress"
import { useSession } from "@/store/session"

type Mode = "login" | "signup"

/** One schema for both modes: the hidden `mode` value decides which rules apply. */
const schema = z
  .object({
    mode: z.enum(["login", "signup"]),
    name: z.string(),
    email: z.string().trim().min(1, "Enter your email address.").pipe(z.email("Enter a valid email address, like you@example.com.")),
    password: z.string(),
  })
  .superRefine((v, ctx) => {
    if (v.mode === "signup" && v.name.trim().length < 2) ctx.addIssue({ code: "custom", path: ["name"], message: "Enter your full name." })
    if (!v.password) ctx.addIssue({ code: "custom", path: ["password"], message: "Enter your password." })
    else if (v.mode === "signup" && v.password.length < 8)
      ctx.addIssue({ code: "custom", path: ["password"], message: "Use at least 8 characters." })
  })
type Values = z.infer<typeof schema>

const copy: Record<Mode, { title: string; subtitle: string; cta: string }> = {
  login: { title: "Welcome back", subtitle: "Log in to pick up where you left off.", cta: "Log in" },
  signup: { title: "Create your account", subtitle: "Join learners in 140+ countries. It’s free to sign up.", cta: "Create account" },
}

const legalLink = "rounded-sm font-semibold text-brand underline outline-none focus-visible:outline-2 focus-visible:outline-brand"
const notInDemo = (e: MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault()
  toast("That page isn’t part of this demo", { description: "Lumio is a front-end prototype." })
}

const demoOnly = () => toast("Demo only", { description: "Social sign-in isn’t connected. Use the email form instead." })

export default function SignIn() {
  const { pathname } = useLocation()
  const mode: Mode = pathname === "/signup" ? "signup" : "login"
  const [params] = useSearchParams()
  const next = safeNext(params.get("next"))
  const navigate = useNavigate()
  const signIn = useSession((s) => s.signIn)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { mode, name: "", email: "", password: "" },
  })

  // the switch changes the URL; keep the form's rules in step and drop errors from the other mode
  useEffect(() => {
    setValue("mode", mode)
    clearErrors()
  }, [mode, setValue, clearErrors])

  const switchTo = (m: Mode) => {
    if (m === mode) return
    navigate({ pathname: `/${m}`, search: params.toString() ? `?${params}` : "" }, { replace: true })
  }

  const onSubmit = (v: Values) => {
    signIn({ name: v.mode === "signup" ? v.name : undefined, email: v.email.trim() })
    const first = useSession.getState().user?.firstName
    toast.success(v.mode === "signup" ? "Your account is ready" : `Welcome back${first ? `, ${first}` : ""}`)
    navigate(next ?? "/my-learning", { replace: true })
  }

  const c = copy[mode]

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <title>{`${c.title} | Lumio`}</title>
      <main className="flex flex-col px-[18px] py-8 sm:px-10 lg:px-16 lg:py-10">
        <Logo />
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          animate="show"
          className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center gap-6 py-12"
        >
          <motion.div variants={rise} className="flex flex-col gap-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease }}>
                <h1 className="text-h1">{c.title}</h1>
                <p className="mt-2 text-ink-2">{c.subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div variants={rise} role="group" aria-label="Log in or sign up" className="relative flex gap-1 rounded-xl bg-sunken p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => switchTo(m)}
                className={cn(
                  "relative h-10 flex-1 cursor-pointer rounded-[10px] text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  mode === m ? "text-ink" : "text-ink-3 hover:text-ink"
                )}
              >
                {mode === m && (
                  <motion.span layoutId="auth-segment" transition={{ duration: 0.3, ease }} className="absolute inset-0 rounded-[10px] bg-surface shadow-xs" />
                )}
                <span className="relative">{m === "login" ? "Log in" : "Sign up"}</span>
              </button>
            ))}
          </motion.div>

          <motion.div variants={rise} className="flex flex-col gap-2.5">
            <Button variant="secondary" className="w-full" onClick={demoOnly}>
              <GoogleLogo /> Continue with Google
            </Button>
            <Button variant="secondary" className="w-full" onClick={demoOnly}>
              <AppleLogo /> Continue with Apple
            </Button>
          </motion.div>

          <motion.div variants={rise} className="flex items-center gap-3 text-[12.5px] text-ink-3">
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
            or with email
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </motion.div>

          <motion.form variants={rise} noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
            <AnimatePresence initial={false}>
              {mode === "signup" && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.3, ease }}
                >
                  <Field id="name" label="Full name" error={errors.name}>
                    <Input id="name" autoComplete="name" placeholder="Sara Fernando" {...register("name")} {...a11y("name", errors.name)} />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>
            <Field id="email" label="Email" error={errors.email}>
              <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} {...a11y("email", errors.email)} />
            </Field>
            <Field
              id="password"
              label="Password"
              error={errors.password}
              action={
                mode === "login" && (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      toast("Password reset isn’t part of this demo", { description: "Any password works for the demo account." })
                    }}
                    className="rounded-sm text-sm font-semibold text-brand outline-none hover:underline focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    Forgot password?
                  </a>
                )
              }
            >
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  placeholder="At least 8 characters"
                  className="pr-12"
                  {...register("password")}
                  {...a11y("password", errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  aria-controls="password"
                  className="absolute top-0.5 right-0.5 grid size-11 cursor-pointer place-items-center rounded-[10px] text-ink-3 outline-none hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {showPassword ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
                </button>
              </div>
            </Field>
            <Button type="submit" size="lg" className="mt-1.5 w-full" disabled={isSubmitting}>
              {c.cta}
            </Button>
            <p className="text-center text-[12.5px] text-ink-3">
              By continuing you agree to Lumio’s{" "}
              <a href="#" onClick={notInDemo} className={legalLink}>
                Terms
              </a>{" "}
              and{" "}
              <a href="#" onClick={notInDemo} className={legalLink}>
                Privacy Policy
              </a>
              .
            </p>
          </motion.form>
        </motion.div>
      </main>
      <Showcase />
    </div>
  )
}

const a11y = (id: string, error?: FieldError) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
})

function Field({ id, label, error, action, children }: { id: string; label: string; error?: FieldError; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {action}
      </div>
      {children}
      {error?.message && (
        <motion.p id={`${id}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-[12.5px] font-medium text-red">
          {error.message}
        </motion.p>
      )}
    </div>
  )
}

/** Right half (desktop): deep panel with two floating course cards and a learner quote, all from data. */
function Showcase() {
  const progressCourse = courseById("python")!
  const newCourse = courseById("agents")!
  const progress = useCourseProgress(progressCourse.id)
  const quote = testimonials.find((t) => t.name === "Julia Novak") ?? testimonials[0]!

  return (
    <section aria-label="Why learners choose Lumio" className="relative hidden flex-col justify-center overflow-hidden bg-deep p-16 text-white lg:flex">
      <span aria-hidden="true" className="absolute -top-40 -right-40 size-[560px] rounded-full border border-deep-ring" />
      <span aria-hidden="true" className="absolute -top-[60px] -right-[60px] size-[360px] rounded-full border border-deep-ring" />
      <div aria-hidden="true" className="relative mb-10 h-[380px]">
        <motion.div {...float(6, 0)} className="absolute top-5 left-0 w-[300px] rounded-xl bg-surface p-3 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)]">
          <CourseCover course={progressCourse} size="md" />
          <div className="flex flex-col gap-1.5 px-1 pt-3 pb-1">
            <b className="text-sm">{progressCourse.title.split(":")[0]}</b>
            <Progress value={progress} />
            <span className="text-[12.5px] text-ink-3">{Math.round(progress)}% complete</span>
          </div>
        </motion.div>
        <motion.div {...float(7, 1.4)} className="absolute top-[140px] right-0 w-[280px] rounded-xl bg-surface p-3 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] xl:right-6">
          <CourseCover course={newCourse} size="md" />
          <div className="flex items-center justify-between px-1 pt-3 pb-1">
            <CourseBadge badge={newCourse.badge} />
            <span className="flex items-center gap-1 text-sm">
              <b className="text-amber">{formatRating(newCourse.rating)}</b>
              <span className="text-star">★</span>
            </span>
          </div>
        </motion.div>
      </div>
      <figure className="relative max-w-[520px]">
        <blockquote className="font-display text-[22px] leading-[1.45] font-medium">“{quote.text}”</blockquote>
        <figcaption className="mt-5 flex items-center gap-3">
          <Avatar initials={quote.initials} bg={quote.bg} fg={quote.fg} size={44} />
          <span className="flex flex-col">
            <b className="text-sm">{quote.name}</b>
            <span className="text-[12.5px] text-deep-text">{quote.role}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path className="fill-google-blue" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
      <path className="fill-google-green" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path className="fill-google-yellow" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
      <path className="fill-google-red" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  )
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4zM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />
    </svg>
  )
}
