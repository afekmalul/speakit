"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { weeklyAssignment } from "@/lib/data";
import { useAuth } from "@/lib/auth/auth-provider";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function ParentHomePage() {
  const { user } = useAuth();
  const progress = Math.round(
    (weeklyAssignment.sessionsDone / weeklyAssignment.sessionsGoal) * 100
  );

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">
          שלום{user ? `, ${user.name.split(" ")[0]}` : ""}
        </h1>
        <p className="text-ink-soft">
          המעקב השבועי של {weeklyAssignment.childName}
        </p>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-6"
      >
        {/* Weekly progress */}
        <motion.section
          variants={fadeUp}
          className="flex items-center gap-6 rounded-card bg-paper p-6 shadow-toy-sm"
        >
          <ProgressRing percent={progress} />
          <div>
            <h2 className="font-display text-xl text-ink">
              {weeklyAssignment.weekLabel}
            </h2>
            <p className="mt-1 text-ink-soft">
              {weeklyAssignment.sessionsDone} מתוך{" "}
              {weeklyAssignment.sessionsGoal} תרגולים הושלמו השבוע
            </p>
            <Link
              href="/parent/games"
              className="mt-3 inline-block rounded-full bg-tangerine px-6 py-2.5 font-bold text-white shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              להתחיל תרגול עכשיו
            </Link>
          </div>
        </motion.section>

        {/* SLP note */}
        {weeklyAssignment.slpNote && (
          <motion.section
            variants={fadeUp}
            className="rounded-card border-s-4 border-berry bg-cloud p-5"
          >
            <h3 className="mb-1 font-bold text-berry">הנחיות מהקלינאית</h3>
            <p className="leading-relaxed text-ink">{weeklyAssignment.slpNote}</p>
          </motion.section>
        )}

        {/* Homework list */}
        <motion.section variants={fadeUp}>
          <h2 className="mb-3 font-display text-xl text-ink">
            שיעורי הבית של השבוע
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {weeklyAssignment.exercises.map((exercise) => (
              <li
                key={exercise.id}
                className="rounded-card bg-paper p-4 text-center shadow-toy-sm"
              >
                <span className="font-display text-2xl text-ink">
                  {exercise.display}
                </span>
                <span className="mt-1 block text-xs text-ink-soft">
                  {exercise.type === "syllable" ? "הברה" : "מילה"}
                </span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* Feedback CTA → messages tab */}
        <motion.section
          variants={fadeUp}
          className="flex items-center justify-between gap-4 rounded-card bg-paper p-5 shadow-toy-sm"
        >
          <div>
            <h3 className="font-bold text-ink">איך הלך התרגול השבוע?</h3>
            <p className="text-sm text-ink-soft">
              הקלינאית מחכה לשמוע מכם
            </p>
          </div>
          <Link
            href="/parent/messages"
            className="shrink-0 rounded-full bg-berry px-6 py-2.5 font-bold text-white shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            שליחת משוב
          </Link>
        </motion.section>
      </motion.div>
    </main>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative grid size-28 shrink-0 place-items-center">
      <svg viewBox="0 0 100 100" className="size-28 -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-cloud)"
          strokeWidth="10"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-grass)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{
            strokeDashoffset: circumference * (1 - percent / 100),
          }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        />
      </svg>
      <span className="absolute font-display text-2xl text-ink">
        {percent}%
      </span>
    </div>
  );
}
