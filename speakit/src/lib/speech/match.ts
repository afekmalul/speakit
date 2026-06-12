/**
 * Hebrew-aware lenient matching between an ASR transcript and a target.
 *
 * Speech engines normalize child speech aggressively, so we deliberately
 * match leniently: strip niqqud, fold final letters, compare per-token
 * with a length-scaled Levenshtein tolerance. Clinical-grade scoring is
 * the SLP's job (via recordings review) — this only gates game progress.
 */

const NIQQUD_AND_CANTILLATION = /[֑-ׇ]/g;
const NON_HEBREW = /[^א-ת\s]/g;

const FINAL_LETTERS: Record<string, string> = {
  ך: "כ",
  ם: "מ",
  ן: "נ",
  ף: "פ",
  ץ: "צ",
};

export function normalizeHebrew(input: string): string {
  return input
    .replace(NIQQUD_AND_CANTILLATION, "")
    .replace(NON_HEBREW, " ")
    .replace(/[ךםןףץ]/g, (ch) => FINAL_LETTERS[ch] ?? ch)
    .replace(/\s+/g, " ")
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    prev = curr;
  }
  return prev[b.length];
}

export interface MatchResult {
  ok: boolean;
  /** 0–1, rough similarity of the best token */
  score: number;
  /** Normalized transcript, for showing the child what was heard */
  heard: string;
}

export function matchPronunciation(
  transcript: string,
  target: string
): MatchResult {
  const heard = normalizeHebrew(transcript);
  const goal = normalizeHebrew(target);

  if (!heard || !goal) return { ok: false, score: 0, heard };
  if (heard.includes(goal)) return { ok: true, score: 1, heard };

  // Short targets (syllables) get 1 edit of slack, longer words scale up.
  const tolerance = Math.max(1, Math.floor(goal.length / 3));

  let best = 0;
  for (const token of heard.split(" ")) {
    const dist = levenshtein(token, goal);
    const score = 1 - dist / Math.max(token.length, goal.length);
    if (score > best) best = score;
    if (dist <= tolerance) return { ok: true, score, heard };
  }
  return { ok: false, score: best, heard };
}
