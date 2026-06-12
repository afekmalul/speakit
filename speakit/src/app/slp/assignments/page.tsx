"use client";

import { motion } from "framer-motion";
import { patients, weeklyAssignment } from "@/lib/data";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function SlpAssignmentsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">משימות שבועיות</h1>
        <p className="text-ink-soft">
          הרכבת תרגול ביתי לכל מטופל אחרי המפגש הקליני
        </p>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-6"
      >
        {/* Active assignment example */}
        <motion.section
          variants={fadeUp}
          className="rounded-card bg-paper p-6 shadow-toy-sm"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl text-ink">
              {weeklyAssignment.childName} · {weeklyAssignment.weekLabel}
            </h2>
            <span className="rounded-full bg-grass/20 px-3 py-1 text-xs font-bold text-grass-deep">
              פעילה
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {weeklyAssignment.exercises.map((exercise) => (
              <span
                key={exercise.id}
                className="rounded-full bg-cream/80 px-3 py-1 font-display text-ink shadow-toy-sm"
              >
                {exercise.display}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            יעד: {weeklyAssignment.sessionsGoal} תרגולים בשבוע · הושלמו{" "}
            {weeklyAssignment.sessionsDone}
          </p>
        </motion.section>

        {/* Builder stub */}
        <motion.section
          variants={fadeUp}
          className="rounded-card border-2 border-dashed border-berry-soft/50 bg-cloud/50 p-8 text-center"
        >
          <h2 className="font-display text-xl text-berry">
            בניית משימה חדשה
          </h2>
          <p className="mx-auto mt-2 max-w-md text-ink-soft">
            בקרוב: בחירת מטופל, צליל מטרה ומאגר מילים לפי מיקום הצליל במילה
            (תחילית, אמצעית, סופית) — והמשימה תופיע אצל ההורים מיד.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {patients.map((patient) => (
              <span
                key={patient.id}
                className="rounded-full bg-paper px-4 py-1.5 text-sm font-bold text-ink-soft shadow-toy-sm"
              >
                {patient.name.split(" ")[0]} · {patient.targetSound}
              </span>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
}
