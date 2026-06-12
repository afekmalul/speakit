"use client";

import { motion } from "framer-motion";
import { feedbackInbox } from "@/lib/data";

const MOOD_LABEL: Record<string, { text: string; cls: string }> = {
  great: { text: "הלך מצוין", cls: "bg-grass/20 text-grass-deep" },
  ok: { text: "הלך בסדר", cls: "bg-sun/30 text-ink" },
  hard: { text: "היה קשה", cls: "bg-blush/20 text-train" },
};

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function SlpMessagesPage() {
  const unread = feedbackInbox.filter((f) => f.unread).length;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">
          הודעות
          {unread > 0 && (
            <span className="ms-3 inline-block rounded-full bg-tangerine px-3 py-1 align-middle text-base text-white">
              {unread} חדשות
            </span>
          )}
        </h1>
        <p className="text-ink-soft">משוב מההורים על התרגול הביתי</p>
      </header>

      <motion.ul
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
        className="grid gap-4"
      >
        {feedbackInbox.map((feedback) => {
          const mood = MOOD_LABEL[feedback.mood];
          return (
            <motion.li
              key={feedback.id}
              variants={fadeUp}
              className={`rounded-card bg-paper p-5 shadow-toy-sm ${
                feedback.unread ? "border-s-4 border-tangerine" : ""
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-bold">{feedback.childName}</span>
                <span className="text-xs text-ink-soft">{feedback.date}</span>
              </div>
              <span
                className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${mood.cls}`}
              >
                {mood.text}
              </span>
              <p className="text-sm leading-relaxed text-ink-soft">
                {feedback.text}
              </p>
              <div className="mt-3 flex gap-4">
                {feedback.hasRecording && (
                  <button
                    type="button"
                    className="text-sm font-bold text-berry underline-offset-4 hover:underline"
                  >
                    האזנה להקלטה מהבית
                  </button>
                )}
                <button
                  type="button"
                  className="text-sm font-bold text-berry underline-offset-4 hover:underline"
                >
                  מענה להורה
                </button>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </main>
  );
}
