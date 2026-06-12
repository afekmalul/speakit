"use client";

import { motion } from "framer-motion";
import { patients } from "@/lib/data";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function SlpPatientsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">המטופלים שלי</h1>
          <p className="text-ink-soft">{patients.length} מטופלים פעילים</p>
        </div>
        <button
          type="button"
          className="rounded-full bg-berry px-6 py-3 font-bold text-white shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          הוספת מטופל
        </button>
      </header>

      <motion.ul
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
        className="grid gap-4"
      >
        {patients.map((patient) => (
          <motion.li
            key={patient.id}
            variants={fadeUp}
            className="flex items-center gap-4 rounded-card bg-paper p-4 shadow-toy-sm"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cloud font-display text-xl text-berry">
              {patient.name[0]}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">{patient.name}</span>
                <span className="text-sm text-ink-soft">
                  גיל {patient.age} · צליל מטרה {patient.targetSound}
                </span>
                {patient.flagged && (
                  <span className="rounded-full bg-blush/20 px-2 py-0.5 text-xs font-bold text-train">
                    דורש תשומת לב
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-center gap-3">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-cloud">
                  <motion.div
                    className={`h-full rounded-full ${
                      patient.weeklyCompletion >= 60 ? "bg-grass" : "bg-tangerine"
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${patient.weeklyCompletion}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
                <span className="w-10 text-sm font-bold text-ink-soft">
                  {patient.weeklyCompletion}%
                </span>
              </div>
            </div>
            <span className="hidden text-sm text-ink-soft sm:block">
              מפגש אחרון: {patient.lastSession}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </main>
  );
}
