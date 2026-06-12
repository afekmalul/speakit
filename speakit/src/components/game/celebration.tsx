"use client";

import { AnimatePresence, motion } from "framer-motion";

const STAR_COLORS = ["#facc15", "#fb7185", "#38bdf8", "#4ade80", "#f97316"];
const STAR_COUNT = 12;

interface CelebrationProps {
  show: boolean;
}

/** Star burst + praise bubble, fired on a correct pronunciation. */
export function Celebration({ show }: CelebrationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 grid place-items-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-hidden
        >
          {Array.from({ length: STAR_COUNT }, (_, i) => {
            const angle = (i / STAR_COUNT) * Math.PI * 2;
            const distance = 130 + (i % 3) * 50;
            return (
              <motion.span
                key={i}
                className="absolute"
                initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  scale: [0, 1.4, 0.9],
                  rotate: i % 2 ? 180 : -180,
                  opacity: [1, 1, 0],
                }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              >
                <StarSvg color={STAR_COLORS[i % STAR_COLORS.length]} />
              </motion.span>
            );
          })}

          <motion.div
            className="rounded-blob bg-paper px-10 py-6 text-center shadow-pop"
            initial={{ scale: 0, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 14 }}
          >
            <span className="font-display text-4xl text-berry md:text-5xl">
              כל הכבוד!
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StarSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-8">
      <path
        d="M12 2l2.7 6.3 6.8.6-5.2 4.5 1.6 6.7L12 16.5 6.1 20l1.6-6.6L2.5 8.9l6.8-.6L12 2z"
        fill={color}
      />
    </svg>
  );
}
