import type { Student } from "@/types/student";

/**
 * Temporary local sample records for development.
 * Replace this module with real records when the data source is connected.
 * UI components should access records through student-repository.ts.
 */
export const studentFixtures: Student[] = [
  {
    id: "1",
    name: "Nika",
    email: "nika@example.com",
    avatarUrl: "/avatar.png",
    age: 19,
    level: "B2",
    focus: "Speaking",
    learningGoal: "Fluency",
    weaknesses: ["Grammar"],
    profileNotes: "Needs more speaking practice. Shy at the beginning of lessons.",
    overallProgress: 75,
    monthlyProgress: [
      { month: "Aug", progress: 42 },
      { month: "Sep", progress: 65 },
      { month: "Oct", progress: 75 },
    ],
    goals: [
      { id: "goal-1", title: "Improve speaking fluency", progress: 80 },
      { id: "goal-2", title: "Learn new vocabulary", progress: 70 },
      { id: "goal-3", title: "Master Present Perfect", progress: 60 },
      { id: "goal-4", title: "Improve confidence", progress: 75 },
    ],
    lessons: [
      {
        id: "lesson-1",
        title: "Life Changes",
        subtitle: "Present Perfect · Speaking focus",
        date: "2026-08-13",
        durationMinutes: 60,
      },
      {
        id: "lesson-2",
        title: "Technology in Our Life",
        subtitle: "Past Simple / Present Perfect",
        date: "2026-08-12",
        durationMinutes: 60,
      },
      {
        id: "lesson-3",
        title: "Travel Experiences",
        subtitle: "Present Simple",
        date: "2026-08-10",
        durationMinutes: 45,
      },
    ],
    notes: [
      {
        id: "note-1",
        description: "Needs more speaking practice. Shy at the beginning of the lesson.",
        createdAt: "2026-08-13",
      },
      {
        id: "note-2",
        description: "Great progress with Present Perfect!",
        createdAt: "2026-08-12",
      },
      {
        id: "note-3",
        description: "Struggles with irregular verbs.",
        createdAt: "2026-08-10",
      },
    ],
  },
  {
    id: "2",
    name: "Elizabeth",
    email: "elizabeth@example.com",
    avatarUrl: "/avatar.png",
    age: 20,
    level: "B1",
    focus: "Vocabulary",
    learningGoal: "Confidence",
    weaknesses: ["Listening"],
    profileNotes: "Benefits from regular listening practice and review.",
    overallProgress: 58,
    monthlyProgress: [
      { month: "Aug", progress: 35 },
      { month: "Sep", progress: 49 },
      { month: "Oct", progress: 58 },
    ],
    goals: [
      { id: "goal-5", title: "Build topic vocabulary", progress: 62 },
      { id: "goal-6", title: "Improve listening confidence", progress: 54 },
    ],
    lessons: [],
    notes: [],
  },
];
