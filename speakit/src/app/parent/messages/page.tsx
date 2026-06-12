"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { weeklyAssignment } from "@/lib/data";

type Mood = "great" | "ok" | "hard";

const MOODS: { value: Mood; label: string }[] = [
  { value: "great", label: "הלך מצוין" },
  { value: "ok", label: "הלך בסדר" },
  { value: "hard", label: "היה קשה" },
];

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function ParentMessagesPage() {
  const [mood, setMood] = useState<Mood | null>(null);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">הודעות</h1>
        <p className="text-ink-soft">שיחה פתוחה עם הקלינאית של {weeklyAssignment.childName}</p>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-6"
      >
        {/* Latest message from the SLP */}
        {weeklyAssignment.slpNote && (
          <motion.section
            variants={fadeUp}
            className="rounded-card border-s-4 border-berry bg-cloud p-5"
          >
            <div className="mb-1 flex items-center justify-between">
              <h3 className="font-bold text-berry">מהקלינאית מיכל</h3>
              <span className="text-xs text-ink-soft">יום ראשון</span>
            </div>
            <p className="leading-relaxed text-ink">{weeklyAssignment.slpNote}</p>
          </motion.section>
        )}

        {/* Feedback form */}
        <motion.section
          variants={fadeUp}
          className="rounded-card bg-paper p-6 shadow-toy-sm"
        >
          <h2 className="mb-4 font-display text-xl text-ink">
            איך הלך התרגול בבית?
          </h2>

          {sent ? (
            <motion.p
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-card bg-grass/15 p-4 text-center font-bold text-grass-deep"
            >
              המשוב נשלח לקלינאית. תודה רבה!
            </motion.p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
              className="grid gap-4"
            >
              <div className="flex flex-wrap gap-3">
                {MOODS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setMood(option.value)}
                    className={`rounded-full px-5 py-2.5 font-bold transition-all ${
                      mood === option.value
                        ? "bg-berry text-white shadow-toy-sm"
                        : "bg-cloud text-ink-soft hover:bg-berry-soft/20"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                rows={4}
                placeholder="ספרו לקלינאית איך הלך: מה היה קל, מה היה מאתגר, ומה שמעתם השבוע..."
                className="w-full resize-none rounded-card border-2 border-cloud bg-cream/50 p-4 text-ink placeholder:text-ink-soft/60 focus:border-berry focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={!mood && !text.trim()}
                  className="rounded-full bg-berry px-8 py-3 font-bold text-white shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40"
                >
                  שליחת משוב
                </button>
                <button
                  type="button"
                  className="font-bold text-berry underline-offset-4 hover:underline"
                >
                  צירוף הקלטה או סרטון
                </button>
              </div>
            </form>
          )}
        </motion.section>
      </motion.div>
    </main>
  );
}
