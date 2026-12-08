import { useState } from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { me } from "@/data/courses"
import { ease, rise } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { useProgress } from "@/store/progress"

const R = 15.5
const days = ["M", "T", "W", "T", "F", "S", "S"]
const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

const minutesLabel = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`

/** Weekly goal: SVG ring (days learned / goal) that draws in, week dots with today marked, minutes this week. */
export function WeeklyGoal() {
  const goal = useProgress((s) => s.weeklyGoal)
  const setGoal = useProgress((s) => s.setWeeklyGoal)
  const done = me.weekDone.filter(Boolean).length
  // Monday-first index of today, read once
  const [today] = useState(() => (new Date().getDay() + 6) % 7)
  const left = Math.max(0, goal - done)
  const ratio = Math.min(1, done / goal)

  return (
    <motion.section variants={rise} aria-labelledby="goal-title" className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-[22px] shadow-xs">
      <div className="flex items-center justify-between">
        <h2 id="goal-title" className="font-display text-lg font-semibold">
          Weekly goal
        </h2>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-[30px] px-2">
              Edit
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[280px]">
            <p className="text-sm font-semibold" id="goal-days-label">
              Days per week
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-labelledby="goal-days-label">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <Chip key={n} active={goal === n} onClick={() => setGoal(n)} className="w-9 justify-center px-0" aria-label={`${n} days`}>
                  {n}
                </Chip>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex items-center gap-[18px]">
        <div className="relative size-[92px] shrink-0">
          <svg viewBox="0 0 36 36" className="size-full -rotate-90" role="img" aria-label={`${done} of ${goal} days learned this week`}>
            <circle cx="18" cy="18" r={R} fill="none" strokeWidth="3.2" className="stroke-sunken" />
            <motion.circle
              key={goal}
              cx="18"
              cy="18"
              r={R}
              fill="none"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="stroke-brand"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: ratio }}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
            />
          </svg>
          <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
            <b className="font-display text-[22px] leading-none">
              {done}/{goal}
            </b>
            <span className="text-[12.5px] text-ink-3">days</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <b className="text-sm">{left === 0 ? "Goal reached" : "You’re on track"}</b>
          <p className="text-[12.5px] text-ink-3">
            {left === 0
              ? `You learned ${done} days this week. Nice work.`
              : `Learn ${left} more ${left === 1 ? "day" : "days"} this week to hit your goal of ${goal} days.`}
          </p>
        </div>
      </div>

      <ol className="flex justify-between" aria-label="This week">
        {days.map((d, i) => {
          const learned = me.weekDone[i]
          const isToday = i === today
          return (
            <li key={i} className="flex flex-col items-center gap-1.5">
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease, delay: 0.4 + i * 0.05 }}
                className={cn(
                  "grid size-[30px] place-items-center rounded-full",
                  learned ? "bg-brand text-white" : isToday ? "border-2 border-brand" : "bg-sunken"
                )}
              >
                {learned && <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />}
              </motion.span>
              <span className="text-[12.5px] text-ink-3" aria-hidden="true">
                {d}
              </span>
              <span className="sr-only">
                {dayNames[i]}
                {isToday ? " (today)" : ""}: {learned ? "learned" : "not yet"}
              </span>
            </li>
          )
        })}
      </ol>

      <div className="flex justify-between border-t border-line pt-3 text-sm">
        <span className="text-ink-3">This week</span>
        <b>{minutesLabel(me.weekMinutes)} learned</b>
      </div>
    </motion.section>
  )
}
