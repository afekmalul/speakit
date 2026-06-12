"use client";

import { motion } from "framer-motion";

interface MicButtonProps {
  listening: boolean;
  disabled?: boolean;
  onPress: () => void;
}

/** Huge tactile microphone button — the single most important tap target. */
export function MicButton({ listening, disabled, onPress }: MicButtonProps) {
  return (
    <div className="relative grid place-items-center">
      {/* Pulse rings while listening */}
      {listening &&
        [0, 0.5].map((delay) => (
          <motion.span
            key={delay}
            className="absolute size-28 rounded-full border-4 border-tangerine"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay,
              ease: "easeOut",
            }}
          />
        ))}

      <motion.button
        type="button"
        onClick={onPress}
        disabled={disabled}
        aria-label={listening ? "מקשיבים..." : "לחצו ודברו"}
        className={`relative z-10 grid size-28 place-items-center rounded-full text-white shadow-pop transition-colors ${
          listening ? "bg-train" : "bg-tangerine"
        } disabled:opacity-40`}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.05 }}
        animate={
          listening
            ? { scale: [1, 1.06, 1] }
            : { scale: 1 }
        }
        transition={
          listening
            ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
            : { type: "spring", stiffness: 300, damping: 18 }
        }
      >
        <MicIcon />
      </motion.button>
    </div>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-12" fill="none">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 18v3M8.5 21h7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
