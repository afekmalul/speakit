"use client";

import { motion } from "framer-motion";
import { weeklyAssignment } from "@/lib/data";

const WEEK_HISTORY = [
  { label: "לפני 3 שבועות", percent: 40 },
  { label: "לפני שבועיים", percent: 55 },
  { label: "שבוע שעבר", percent: 80 },
  {
    label: "השבוע",
    percent: Math.round(
      (weeklyAssignment.sessionsDone / weeklyAssignment.sessionsGoal) * 100
    ),
  },
];

export default function ParentProgressPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">התקדמות</h1>
        <p className="text-ink-soft">
          המסע של {weeklyAssignment.childName} עם הצליל {weeklyAssignment.targetSound}
        </p>
      </header>

      <section className="rounded-card bg-paper p-6 shadow-toy-sm">
        <h2 className="mb-6 font-display text-xl text-ink">
          השלמת תרגול לפי שבוע
        </h2>
        <div className="flex h-48 items-end justify-around gap-4">
          {WEEK_HISTORY.map((week, index) => (
            <div
              key={week.label}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-sm font-bold text-ink">
                {week.percent}%
              </span>
              <motion.div
                className={`w-full max-w-16 rounded-t-xl ${
                  index === WEEK_HISTORY.length - 1 ? "bg-tangerine" : "bg-berry-soft"
                }`}
                initial={{ height: 0 }}
                animate={{ height: `${week.percent}%` }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
              />
              <span className="text-center text-xs text-ink-soft">
                {week.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-card border-s-4 border-grass bg-grass/10 p-5">
        <h3 className="mb-1 font-bold text-grass-deep">מגמה חיובית</h3>
        <p className="text-ink">
          ההתמדה משתפרת משבוע לשבוע. בקרוב כאן: מפת התקדמות לפי צלילים,
          היסטוריית הקלטות וסיכומים מהקלינאית.
        </p>
      </section>
    </main>
  );
}
