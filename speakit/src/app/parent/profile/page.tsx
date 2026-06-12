"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth/auth-provider";
import { weeklyAssignment } from "@/lib/data";

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function ParentProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
      <header className="mb-8">
        <h1 className="font-display text-3xl text-ink">אזור אישי</h1>
        <p className="text-ink-soft">פרטי החשבון וההגדרות</p>
      </header>

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-6"
      >
        {/* Account */}
        <motion.section
          variants={fadeUp}
          className="flex items-center gap-4 rounded-card bg-paper p-6 shadow-toy-sm"
        >
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-cloud font-display text-2xl text-berry">
            {user?.name[0] ?? ""}
          </span>
          <div>
            <h2 className="font-display text-xl text-ink">{user?.name}</h2>
            <p dir="ltr" className="text-sm text-ink-soft">
              {user?.email}
            </p>
          </div>
        </motion.section>

        {/* Child */}
        <motion.section
          variants={fadeUp}
          className="rounded-card bg-paper p-6 shadow-toy-sm"
        >
          <h2 className="mb-3 font-display text-xl text-ink">הילדים שלי</h2>
          <div className="flex items-center gap-4 rounded-card bg-cream/60 p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sun/40 font-display text-xl text-ink">
              {weeklyAssignment.childName[0]}
            </span>
            <div>
              <span className="font-bold text-ink">
                {weeklyAssignment.childName}
              </span>
              <p className="text-sm text-ink-soft">
                צליל מטרה: {weeklyAssignment.targetSound}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Settings stubs */}
        <motion.section
          variants={fadeUp}
          className="grid gap-2 rounded-card bg-paper p-3 shadow-toy-sm"
        >
          {["התראות ותזכורות תרגול", "שפת הממשק", "פרטיות והקלטות"].map(
            (label) => (
              <button
                key={label}
                type="button"
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-start font-bold text-ink transition-colors hover:bg-cloud"
              >
                {label}
                <ChevronIcon />
              </button>
            )
          )}
        </motion.section>

        <motion.button
          variants={fadeUp}
          type="button"
          onClick={() => {
            logout();
            router.replace("/login");
          }}
          className="rounded-full bg-blush/15 px-8 py-3.5 font-bold text-train transition-colors hover:bg-blush/25"
        >
          התנתקות מהמכשיר
        </motion.button>
      </motion.div>
    </main>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 text-ink-soft rtl:-scale-x-100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}
