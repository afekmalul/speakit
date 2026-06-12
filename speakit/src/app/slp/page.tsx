"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { feedbackInbox, patients } from "@/lib/data";
import { useAuth } from "@/lib/auth/auth-provider";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function SlpHomePage() {
  const { user } = useAuth();
  const unread = feedbackInbox.filter((f) => f.unread).length;
  const avgCompletion = Math.round(
    patients.reduce((sum, p) => sum + p.weeklyCompletion, 0) / patients.length
  );
  const needsAttention = patients.filter(
    (p) => p.flagged || p.weeklyCompletion < 50
  );

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">
            שלום{user ? `, ${user.name.split(" ")[0]}` : ""}
          </h1>
          <p className="text-ink-soft">הנה מה שקורה בקליניקה השבוע</p>
        </div>
        <Link
          href="/slp/assignments"
          className="rounded-full bg-berry px-6 py-3 font-bold text-white shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          משימה שבועית חדשה
        </Link>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
        className="grid gap-6"
      >
        {/* Stats */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "מטופלים פעילים",
              value: String(patients.length),
              href: "/slp/patients",
            },
            {
              label: "השלמת תרגול שבועית",
              value: `${avgCompletion}%`,
              href: "/slp/patients",
            },
            {
              label: "משובים חדשים",
              value: String(unread),
              href: "/slp/messages",
            },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <Link
                href={stat.href}
                className="block rounded-card bg-paper p-5 shadow-toy-sm transition-transform hover:-translate-y-0.5"
              >
                <span className="block font-display text-4xl text-berry">
                  {stat.value}
                </span>
                <span className="text-ink-soft">{stat.label}</span>
              </Link>
            </motion.div>
          ))}
        </section>

        {/* Needs attention */}
        {needsAttention.length > 0 && (
          <motion.section
            variants={fadeUp}
            className="rounded-card border-s-4 border-tangerine bg-paper p-5 shadow-toy-sm"
          >
            <h2 className="mb-3 font-display text-xl text-ink">
              דורשים תשומת לב
            </h2>
            <ul className="grid gap-3">
              {needsAttention.map((patient) => (
                <li
                  key={patient.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-cream/60 px-4 py-3"
                >
                  <div>
                    <span className="font-bold text-ink">{patient.name}</span>
                    <span className="ms-2 text-sm text-ink-soft">
                      השלמה שבועית {patient.weeklyCompletion}%
                    </span>
                  </div>
                  <Link
                    href="/slp/patients"
                    className="shrink-0 text-sm font-bold text-berry underline-offset-4 hover:underline"
                  >
                    לתיק המטופל
                  </Link>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Latest feedback teaser */}
        {feedbackInbox[0] && (
          <motion.section
            variants={fadeUp}
            className="rounded-card bg-paper p-5 shadow-toy-sm"
          >
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-xl text-ink">משוב אחרון</h2>
              <Link
                href="/slp/messages"
                className="text-sm font-bold text-berry underline-offset-4 hover:underline"
              >
                לכל ההודעות
              </Link>
            </div>
            <p className="text-sm font-bold text-ink">
              {feedbackInbox[0].childName} · {feedbackInbox[0].date}
            </p>
            <p className="mt-1 leading-relaxed text-ink-soft">
              {feedbackInbox[0].text}
            </p>
          </motion.section>
        )}
      </motion.div>
    </main>
  );
}
