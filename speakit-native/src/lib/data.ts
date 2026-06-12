import type { Patient, ParentFeedback, WeeklyAssignment } from "./types";

/**
 * Mock seed data for the boilerplate. In production this comes from
 * Supabase (see ROADMAP.md → Data Model) and is authored by the SLP.
 */

export const weeklyAssignment: WeeklyAssignment = {
  id: "asgn-001",
  childName: "נועה",
  targetSound: "שׁ",
  weekLabel: "שבוע של הצליל שׁ",
  sessionsGoal: 5,
  sessionsDone: 3,
  slpNote:
    "נועה מתקדמת יפה! השבוע מתמקדים בצליל שׁ בתחילת מילה. עדיף לתרגל בבוקר, 5 דקות בכל פעם.",
  exercises: [
    { id: "ex-1", type: "syllable", display: "שָׁה", plain: "שה" },
    { id: "ex-2", type: "syllable", display: "שִׁי", plain: "שי" },
    { id: "ex-3", type: "syllable", display: "שׁוֹ", plain: "שו" },
    {
      id: "ex-4",
      type: "word",
      display: "שָׁלוֹם",
      plain: "שלום",
      hint: "כמו שאומרים כשנפגשים",
    },
    {
      id: "ex-5",
      type: "word",
      display: "שֶׁמֶשׁ",
      plain: "שמש",
      hint: "מאירה לנו ביום",
    },
    {
      id: "ex-6",
      type: "word",
      display: "שׁוֹקוֹלָד",
      plain: "שוקולד",
      hint: "מתוק וטעים",
    },
  ],
};

export const patients: Patient[] = [
  {
    id: "p-1",
    name: "נועה כהן",
    age: 5,
    targetSound: "שׁ",
    weeklyCompletion: 60,
    lastSession: "יום ראשון",
  },
  {
    id: "p-2",
    name: "איתי לוי",
    age: 6,
    targetSound: "ר",
    weeklyCompletion: 100,
    lastSession: "יום שני",
  },
  {
    id: "p-3",
    name: "תמר פרידמן",
    age: 4,
    targetSound: "ק",
    weeklyCompletion: 20,
    lastSession: "יום שלישי",
    flagged: true,
  },
  {
    id: "p-4",
    name: "יונתן מזרחי",
    age: 7,
    targetSound: "ל",
    weeklyCompletion: 80,
    lastSession: "יום רביעי",
  },
];

export const feedbackInbox: ParentFeedback[] = [
  {
    id: "f-1",
    childName: "נועה כהן",
    date: "היום",
    mood: "great",
    text: "נועה ביקשה לשחק ברכבת גם אחרי שסיימנו! הצליל יוצא הרבה יותר ברור.",
    hasRecording: true,
    unread: true,
  },
  {
    id: "f-2",
    childName: "תמר פרידמן",
    date: "אתמול",
    mood: "hard",
    text: "היה קשה השבוע, תמר מתעייפת אחרי שני תרגילים. אשמח לרעיונות.",
    unread: true,
  },
  {
    id: "f-3",
    childName: "איתי לוי",
    date: "לפני יומיים",
    mood: "ok",
    text: "תרגלנו ארבע פעמים. המילים הארוכות עדיין מאתגרות.",
    hasRecording: true,
  },
];
