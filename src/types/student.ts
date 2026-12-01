export interface StudentLesson {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  durationMinutes: number;
}

export interface StudentGoal {
  id: string;
  title: string;
  progress: number;
}

export interface StudentNote {
  id: string;
  description: string;
  createdAt: string;
}

export interface MonthlyProgress {
  month: string;
  progress: number;
}

/** Domain model shared by the UI and whichever data source backs it. */
export interface Student {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  age: number;
  level: string;
  focus: string;
  learningGoal: string;
  weaknesses: string[];
  profileNotes: string;
  overallProgress: number;
  monthlyProgress: MonthlyProgress[];
  goals: StudentGoal[];
  lessons: StudentLesson[];
  notes: StudentNote[];
}
