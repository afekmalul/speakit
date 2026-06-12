export type Role = "slp" | "parent";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type ExerciseType = "syllable" | "word" | "sentence";

export interface Exercise {
  id: string;
  type: ExerciseType;
  /** Display form, with niqqud — what the child sees (e.g. "שָׁלוֹם") */
  display: string;
  /** Plain form, no niqqud — what we match the transcript against (e.g. "שלום") */
  plain: string;
  /** Optional friendly hint shown under the target (e.g. "כמו שאומרים בבוקר") */
  hint?: string;
}

export interface WeeklyAssignment {
  id: string;
  childName: string;
  /** Target phoneme being practiced this week (e.g. "שׁ") */
  targetSound: string;
  weekLabel: string;
  /** Practice goal, e.g. 5 sessions per week */
  sessionsGoal: number;
  sessionsDone: number;
  exercises: Exercise[];
  slpNote?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  targetSound: string;
  /** 0–100 weekly home-practice completion */
  weeklyCompletion: number;
  lastSession: string;
  flagged?: boolean;
}

export interface ParentFeedback {
  id: string;
  childName: string;
  date: string;
  mood: "great" | "ok" | "hard";
  text: string;
  hasRecording?: boolean;
  unread?: boolean;
}
