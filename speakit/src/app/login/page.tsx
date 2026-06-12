"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";
import { MOCK_ACCOUNTS } from "@/lib/auth/mock-users";

const fieldVariants = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function LoginPage() {
  const { status, user, login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeNonce, setShakeNonce] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Already signed in (persistent session) → straight to the role home.
  useEffect(() => {
    if (status === "authenticated" && user) {
      router.replace(roleHome(user.role));
    }
  }, [status, user, router]);

  const submit = async (loginEmail: string, loginPassword: string) => {
    if (submitting) return;
    setError(null);

    if (!loginEmail.trim() || !loginPassword) {
      setError("נא למלא אימייל וסיסמה");
      setShakeNonce((n) => n + 1);
      return;
    }

    setSubmitting(true);
    const result = await login(loginEmail, loginPassword);
    setSubmitting(false);

    if (result.ok) {
      router.replace(roleHome(result.user.role));
    } else {
      setError(result.error);
      setShakeNonce((n) => n + 1);
    }
  };

  return (
    <main className="flex min-h-dvh flex-1 flex-col items-center justify-center px-6 py-10">
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className="mb-8 text-center"
      >
        <h1 className="font-display text-5xl text-berry">ספיקיט</h1>
        <p className="mt-2 text-lg text-ink-soft">
          מתחברים וממשיכים לתרגל
        </p>
      </motion.header>

      <motion.div
        key={shakeNonce}
        animate={
          shakeNonce > 0 ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }
        }
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <motion.form
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08, delayChildren: 0.15 }}
          onSubmit={(event) => {
            event.preventDefault();
            submit(email, password);
          }}
          noValidate
          className="grid gap-5 rounded-blob bg-paper p-8 shadow-toy"
        >
          <motion.div variants={fieldVariants} className="grid gap-1.5">
            <label htmlFor="email" className="font-bold text-ink">
              אימייל
            </label>
            <input
              id="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              aria-describedby={error ? "login-error" : undefined}
              className="w-full rounded-card border-2 border-cloud bg-cream/50 px-4 py-3 text-end text-ink placeholder:text-ink-soft/50 focus:border-berry focus:outline-none"
            />
          </motion.div>

          <motion.div variants={fieldVariants} className="grid gap-1.5">
            <label htmlFor="password" className="font-bold text-ink">
              סיסמה
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                dir="ltr"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-describedby={error ? "login-error" : undefined}
                className="w-full rounded-card border-2 border-cloud bg-cream/50 px-4 py-3 text-end text-ink focus:border-berry focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "הסתרת סיסמה" : "הצגת סיסמה"}
                className="absolute start-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-ink-soft hover:text-berry"
              >
                <EyeIcon off={showPassword} />
              </button>
            </div>
          </motion.div>

          <div aria-live="polite" className="min-h-6">
            {error && (
              <motion.p
                id="login-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold text-train"
              >
                {error}
              </motion.p>
            )}
          </div>

          <motion.button
            variants={fieldVariants}
            type="submit"
            disabled={submitting}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-berry px-8 py-3.5 text-lg font-bold text-white shadow-toy-sm transition-opacity disabled:opacity-60"
          >
            {submitting ? "מתחברים..." : "כניסה"}
          </motion.button>

          {/* Demo one-tap entry */}
          <motion.div variants={fieldVariants} className="grid gap-2">
            <span className="text-center text-sm text-ink-soft">
              חשבונות הדגמה — כניסה בלחיצה אחת
            </span>
            <div className="flex flex-wrap justify-center gap-3">
              {MOCK_ACCOUNTS.map((account) => (
                <button
                  key={account.id}
                  type="button"
                  disabled={submitting}
                  onClick={() => submit(account.email, account.password)}
                  className="rounded-full bg-cloud px-5 py-2 text-sm font-bold text-berry transition-colors hover:bg-berry-soft/25 disabled:opacity-60"
                >
                  {account.role === "slp" ? "כניסה כקלינאית" : "כניסה כהורה"}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.form>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 text-sm text-ink-soft"
      >
        המכשיר יישאר מחובר עד להתנתקות יזומה
      </motion.p>
    </main>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.5" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}
