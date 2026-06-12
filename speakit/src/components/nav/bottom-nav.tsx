"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export type NavIconName =
  | "home"
  | "game"
  | "chart"
  | "chat"
  | "user"
  | "patients"
  | "clipboard";

export interface NavTab {
  href: string;
  label: string;
  icon: NavIconName;
  /** Match this route exactly (use for the section home, e.g. /parent) */
  exact?: boolean;
}

/**
 * Persistent RTL bottom navigation. dir="rtl" on <html> means the tabs
 * array order IS the right-to-left visual order — no manual reversing.
 */
export function BottomNav({ tabs }: { tabs: NavTab[] }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="ניווט ראשי"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/90 backdrop-blur-md"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex w-full max-w-2xl items-stretch justify-around">
        {tabs.map((tab) => {
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);
          return (
            <li key={tab.href} className="min-w-0 flex-1">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className="relative flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2"
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-2 inset-y-1.5 rounded-2xl bg-cloud"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <motion.span
                  className={`relative z-10 ${active ? "text-berry" : "text-ink-soft"}`}
                  whileTap={{ scale: 0.82 }}
                  animate={active ? { scale: 1.12, y: -1 } : { scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <NavIcon name={tab.icon} />
                </motion.span>
                <span
                  className={`relative z-10 truncate text-xs font-bold ${
                    active ? "text-berry" : "text-ink-soft"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function NavIcon({ name }: { name: NavIconName }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "size-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case "game":
      return (
        <svg {...common}>
          <path d="M6 11h4M8 9v4" />
          <circle cx="16.5" cy="10.5" r="0.5" fill="currentColor" />
          <circle cx="14.5" cy="12.5" r="0.5" fill="currentColor" />
          <path d="M7 6h10a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5l-2-3h-6l-2 3a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M7 20v-6M12 20V8M17 20v-9" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.6A8 8 0 1 1 21 12z" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21a7 7 0 0 1 14 0" />
        </svg>
      );
    case "patients":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M3 20a6 6 0 0 1 12 0" />
          <path d="M16.5 4.8a3.5 3.5 0 0 1 0 6.4" />
          <path d="M17.5 14.6A6 6 0 0 1 21 20" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4a3 3 0 0 1 6 0" />
          <path d="M9 11h6M9 15h4" />
        </svg>
      );
  }
}
