import { studentFixtures } from "@/data/student-fixtures";
import type { Student } from "@/types/student";

/**
 * Data access boundary for student pages.
 * Replace these fixture-backed functions with MongoDB/API queries later;
 * callers already use an async interface suitable for a remote data source.
 */
export async function getStudents(): Promise<Student[]> {
  return studentFixtures;
}

export async function getStudentById(id: string): Promise<Student | undefined> {
  return studentFixtures.find((student) => student.id === id);
}
