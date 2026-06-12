"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { weeklyAssignment } from "@/lib/data";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function ParentGamesPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">משחקים</h1>
        <p className="text-ink-soft">
          כאן מוסרים את המכשיר לידיים הקטנות — המשחק נפתח במסך מלא וללא הסחות
        </p>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-6"
      >
        {/* This week's game */}
        <motion.section
          variants={fadeUp}
          className="overflow-hidden rounded-blob bg-gradient-to-bl from-sky/40 to-paper p-7 shadow-toy"
        >
          <span className="mb-2 inline-block rounded-full bg-tangerine px-3 py-1 text-xs font-bold text-white">
            המשימה של השבוע
          </span>
          <h2 className="font-display text-3xl text-ink">רכבת ההברות</h2>
          <p className="mt-1 text-ink-soft">
            {weeklyAssignment.weekLabel} · {weeklyAssignment.exercises.length}{" "}
            תחנות
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {weeklyAssignment.exercises.map((exercise) => (
              <span
                key={exercise.id}
                className="rounded-full bg-paper px-3 py-1 font-display text-ink shadow-toy-sm"
              >
                {exercise.display}
              </span>
            ))}
          </div>
          <Link
            href="/play"
            className="mt-6 inline-block rounded-full bg-tangerine px-10 py-4 font-display text-2xl text-white shadow-pop transition-transform hover:-translate-y-1 active:translate-y-0"
          >
            יוצאים לדרך!
          </Link>
        </motion.section>

        {/* Coming soon */}
        <motion.section
          variants={fadeUp}
          className="rounded-card bg-paper p-6 opacity-70 shadow-toy-sm"
        >
          <span className="mb-1 inline-block rounded-full bg-cloud px-3 py-1 text-xs font-bold text-berry">
            בקרוב
          </span>
          <h2 className="font-display text-xl text-ink">גן המילים</h2>
          <p className="text-sm text-ink-soft">
            משחק חדש: משקים פרחים עם כל מילה שנאמרת נכון
          </p>
        </motion.section>
      </motion.div>
    </main>
  );
}
