import StudentsDirectory from "@/components/pages/StudentsDirectory";
import { getStudents } from "@/data/student-repository";

export default async function StudentsPage() {
  const students = await getStudents();
  return <StudentsDirectory students={students} />;
}
