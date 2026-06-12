"use client";

import { motion } from "framer-motion";

interface SyllableTrainProps {
  total: number;
  current: number; // index of the station the train is at (can equal total when finished)
}

/**
 * The train track. RTL-native: station 0 is on the RIGHT (reading direction)
 * and the train travels right-to-left as the child progresses.
 */
export function SyllableTrain({ total, current }: SyllableTrainProps) {
  const reached = Math.min(current, total - 1);
  // Visual left% of the train: station 0 → 100% (right edge), last station → 0%.
  const leftPct = total > 1 ? ((total - 1 - reached) / (total - 1)) * 100 : 0;

  return (
    <div className="game-surface w-full select-none" aria-hidden>
      <div className="relative mx-auto max-w-3xl px-10 pt-16 pb-6">
        {/* Train */}
        <motion.div
          className="absolute -top-2 z-10"
          initial={false}
          animate={{ left: `${leftPct}%` }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
          style={{ translateX: "-50%" }}
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <TrainSvg />
          </motion.div>
        </motion.div>

        {/* Track */}
        <div className="relative h-3 rounded-full bg-ink/15">
          <div
            className="absolute inset-y-0 rounded-full bg-grass transition-all duration-700"
            style={{ right: 0, width: `${(reached / (total - 1)) * 100}%` }}
          />
          {/* Stations */}
          <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-row justify-between">
            {Array.from({ length: total }, (_, i) => {
              const done = i < current;
              const active = i === current;
              return (
                <motion.span
                  key={i}
                  className={`grid size-9 place-items-center rounded-full border-4 text-sm font-bold ${
                    done
                      ? "border-grass-deep bg-grass text-white"
                      : active
                        ? "border-tangerine bg-paper text-tangerine-deep"
                        : "border-ink/20 bg-paper text-ink-soft"
                  }`}
                  animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={
                    active
                      ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.3 }
                  }
                >
                  {done ? <CheckIcon /> : i + 1}
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none">
      <path
        d="M4 10.5l4 4 8-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrainSvg() {
  return (
    <svg viewBox="0 0 120 64" className="h-14 w-auto drop-shadow-md">
      {/* cabin */}
      <rect x="8" y="8" width="34" height="34" rx="6" fill="#ef4444" />
      <rect x="14" y="14" width="14" height="12" rx="3" fill="#bae6fd" />
      {/* boiler */}
      <rect x="42" y="20" width="62" height="22" rx="11" fill="#4f46e5" />
      {/* chimney + steam */}
      <rect x="88" y="6" width="10" height="16" rx="3" fill="#1e1b4b" />
      <circle cx="104" cy="8" r="5" fill="#e0e7ff" opacity="0.9" />
      <circle cx="112" cy="3" r="3.5" fill="#e0e7ff" opacity="0.6" />
      {/* base */}
      <rect x="4" y="42" width="104" height="8" rx="4" fill="#1e1b4b" />
      {/* wheels */}
      <circle cx="24" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth="3" />
      <circle cx="60" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth="3" />
      <circle cx="90" cy="52" r="9" fill="#facc15" stroke="#1e1b4b" strokeWidth="3" />
      {/* cow-catcher (front, pointing left = travel direction in RTL) */}
      <path d="M8 42 L0 52 L12 52 Z" fill="#f97316" />
    </svg>
  );
}
