import { Check, Globe, MessageSquare, Star } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useParams } from "react-router-dom"
import { toast } from "sonner"
import { CourseCard } from "@/components/course/CourseCard"
import { Stars } from "@/components/course/Stars"
import { NotFoundState } from "@/components/layout/NotFoundState"
import { LinkedInIcon, YouTubeIcon } from "@/components/layout/SocialIcons"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { compact, coursesBy, instructorById, instructorQuotes, testimonials, type Instructor, type InstructorQuote } from "@/data/courses"
import { ease, inView, rise, stagger } from "@/lib/motion"
import { formatRating } from "@/lib/utils"
import { useSession } from "@/store/session"

export default function InstructorProfile() {
  const { id = "" } = useParams()
  const instructor = instructorById(id)
  if (!instructor) {
    return <NotFoundState title="We can’t find that instructor" description="The profile may have moved. Search for a course instead, or browse a popular category." />
  }
  return <Profile key={instructor.id} instructor={instructor} />
}

const firstName = (i: Instructor) => i.name.split(" ")[0]!

/** Instructors without a written bio get a short one from their own data. */
function bioOf(i: Instructor): string[] {
  if (i.bio.length) return i.bio
  const skills = i.skills.length > 1 ? `${i.skills.slice(0, -1).join(", ")} and ${i.skills.at(-1)}` : (i.skills[0] ?? "their field")
  return [
    `${i.name} is a ${i.title.toLowerCase()} based in ${i.location}, teaching on Lumio since ${i.since}. ${firstName(i)}’s courses focus on ${skills}, taught through practical projects you can use at work.`,
  ]
}

/** Dedicated quotes, else testimonials that mention the instructor by first name. */
function quotesOf(i: Instructor): InstructorQuote[] {
  const own = instructorQuotes[i.id]
  if (own) return own
  return testimonials
    .filter((t) => t.text.includes(firstName(i)))
    .map((t) => ({ text: t.text, name: t.name, course: t.role, initials: t.initials, bg: t.bg, fg: t.fg }))
}

const notInDemo = (what: string) => toast(`${what} isn’t part of this demo`, { description: "Lumio is a front-end prototype." })

function Profile({ instructor: i }: { instructor: Instructor }) {
  const courses = coursesBy(i.id)
  const quotes = quotesOf(i)
  const following = useSession((s) => s.following.includes(i.id))
  const toggleFollow = useSession((s) => s.toggleFollow)

  const stats = [
    { label: "Total students", value: compact(i.students) },
    { label: "Reviews", value: compact(i.reviews) },
    {
      label: "Rating",
      value: (
        <>
          {formatRating(i.rating)} <Star className="size-[18px] text-star" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </>
      ),
    },
    { label: "Courses", value: courses.length },
  ]

  const follow = () => {
    toggleFollow(i.id)
    toast(following ? `You unfollowed ${i.name}` : `You’re following ${i.name}`, {
      description: following ? undefined : "You’ll hear about their new courses first.",
    })
  }

  return (
    <main>
      <title>{`${i.name} | Lumio instructor`}</title>
      <section className="wrap grid items-start gap-10 pt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div variants={stagger(0.07)} initial="hidden" animate="show" className="flex min-w-0 flex-col gap-5">
          <motion.span variants={rise} className="eyebrow">
            Instructor
          </motion.span>
          <motion.div variants={rise} className="flex flex-col gap-1.5">
            <h1 className="font-display text-[40px] leading-[1.08] font-bold tracking-[-0.02em] md:text-[52px]">{i.name}</h1>
            <p className="text-lead text-ink-2">{i.title}</p>
          </motion.div>
          <motion.dl variants={rise} className="grid grid-cols-2 self-start overflow-hidden rounded-2xl border border-line bg-surface sm:flex">
            {stats.map((s, n) => (
              <div
                key={s.label}
                className={`flex flex-col gap-0.5 px-6 py-4 ${n > 0 ? "sm:border-l sm:border-line" : ""} ${n % 2 === 1 ? "max-sm:border-l max-sm:border-line" : ""} ${n > 1 ? "max-sm:border-t max-sm:border-line" : ""}`}
              >
                <dt className="text-[12.5px] text-ink-3">{s.label}</dt>
                <dd className="flex items-center gap-1.5 font-display text-h3 tabular-nums">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
          <motion.section variants={rise} aria-labelledby="about-title" className="flex max-w-[760px] flex-col gap-3">
            <h2 id="about-title" className="font-display text-h3">
              About me
            </h2>
            {bioOf(i).map((p) => (
              <p key={p} className="text-ink-2">
                {p}
              </p>
            ))}
          </motion.section>
          <motion.ul variants={rise} aria-label="Skills" className="flex flex-wrap gap-2">
            {i.skills.map((s) => (
              <li key={s} className="inline-flex h-[30px] items-center rounded-full bg-sunken px-3 text-[13px] font-semibold text-ink-2">
                {s}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.aside
          aria-label={`About ${i.name}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          className="flex flex-col items-center gap-[18px] rounded-xl border border-line bg-surface p-7 text-center shadow-xs max-lg:order-first sm:max-lg:flex-row sm:max-lg:text-left"
        >
          <Avatar
            initials={i.initials}
            bg={i.avatarBg}
            fg={i.avatarFg}
            size={160}
            className="shrink-0 text-[52px] shadow-[0_0_0_6px_var(--color-surface),0_0_0_7px_var(--color-brand-line)] sm:max-lg:size-28 sm:max-lg:text-4xl"
          />
          <div className="flex w-full flex-col items-center gap-[18px] sm:max-lg:items-start">
            <div className="flex flex-col gap-0.5">
              <p className="font-display text-h3">{i.name}</p>
              <p className="text-sm text-ink-3">
                {i.location} · Teaching since {i.since}
              </p>
            </div>
            <div className="flex w-full flex-col gap-2.5">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={following ? "on" : "off"} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease }} className="grid">
                  <Button variant={following ? "secondary" : "default"} aria-pressed={following} onClick={follow}>
                    {following ? (
                      <>
                        <Check aria-hidden="true" /> Following
                      </>
                    ) : (
                      "Follow"
                    )}
                  </Button>
                </motion.div>
              </AnimatePresence>
              <Button variant="secondary" onClick={() => notInDemo("Messaging")}>
                <MessageSquare aria-hidden="true" /> Send message
              </Button>
            </div>
            <ul className="flex gap-2 pt-1.5">
              {[
                { label: "Website", icon: <Globe className="size-[18px]" /> },
                { label: "LinkedIn", icon: <LinkedInIcon className="size-[18px]" /> },
                { label: "YouTube", icon: <YouTubeIcon className="size-[18px]" /> },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href="#"
                    aria-label={`${i.name} on ${l.label}`}
                    onClick={(e) => {
                      e.preventDefault()
                      notInDemo("That link")
                    }}
                    className="grid size-10 place-items-center rounded-lg border border-line-2 text-ink-2 outline-none hover:border-ink-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {l.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </section>

      <section aria-labelledby="courses-title" className="wrap pt-16 pb-10">
        <h2 id="courses-title" className="mb-[22px] text-h2">
          My courses <span className="text-ink-3">({courses.length})</span>
        </h2>
        <motion.ul variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={inView} className="grid gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <motion.li key={c.id} variants={rise} className="grid">
              <CourseCard course={c} />
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {quotes.length > 0 && (
        <section aria-labelledby="quotes-title" className="wrap pt-10 pb-24">
          <h2 id="quotes-title" className="mb-[22px] text-h2">
            What students say about {firstName(i)}
          </h2>
          <motion.ul variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={inView} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((q) => (
              <motion.li key={q.name} variants={rise} className="grid">
                <figure className="flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-6 shadow-xs">
                  <span role="img" aria-label="5 out of 5 stars">
                    <Stars value={5} size={15} />
                  </span>
                  <blockquote className="text-ink-2">“{q.text}”</blockquote>
                  <figcaption className="mt-auto flex items-center gap-2.5">
                    <Avatar initials={q.initials} bg={q.bg} fg={q.fg} size={38} />
                    <span className="flex flex-col">
                      <b className="text-sm">{q.name}</b>
                      <span className="text-[12.5px] text-ink-3">{q.course}</span>
                    </span>
                  </figcaption>
                </figure>
              </motion.li>
            ))}
          </motion.ul>
        </section>
      )}
      {quotes.length === 0 && <div className="pb-14" />}
    </main>
  )
}
