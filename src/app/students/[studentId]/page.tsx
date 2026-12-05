import { notFound } from "next/navigation";
import { Box, Typography } from "@mui/material";
import { getStudentById } from "@/data/student-repository";
import StudentHeader from "./components/StudentHeader";
import StudentTabs from "./components/StudentTabs";
import StudentOverview from "./components/StudentOverview";
import LessonsTab from "@/app/components/lessonsTab/LessonsTab";
import ProgressTab from "@/app/components/progressTab/ProgressTab";
import StudentsNotes from "@/app/components/studentsNotes/StudentsNotes";
import { SidebarTrigger } from "@/components/ui/sidebar";

interface StudentPageProps {
  params: Promise<{
    studentId: string;
  }>;
  searchParams: Promise<{
    tab?: string;
  }>;
}

const validTabs = ["overview", "lessons", "progress", "notes"] as const;

type StudentTab = (typeof validTabs)[number];

export default async function StudentPage({
  params,
  searchParams,
}: StudentPageProps) {
  const { studentId } = await params;
  const { tab } = await searchParams;

  const student = await getStudentById(studentId);

  if (!student) {
    notFound();
  }

  const activeTab: StudentTab = validTabs.includes(tab as StudentTab)
    ? (tab as StudentTab)
    : "overview";

  return (
    <>
      <div className="flex min-h-svh min-w-0 flex-1 flex-col gap-6 bg-[var(--color-background-light)] p-6">
        <div className="flex items-center justify-between">
          <SidebarTrigger />
        </div>
      </div>

      <Box className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <StudentHeader student={student} />

        <StudentTabs studentId={studentId} activeTab={activeTab} />

        {activeTab === "overview" && <StudentOverview student={student} />}

        {activeTab === "lessons" && <LessonsTab lessons={student.lessons} />}

        {activeTab === "progress" && (
          <ProgressTab
            overallProgress={student.overallProgress}
            monthlyProgress={student.monthlyProgress}
          />
        )}

        {activeTab === "notes" &&
          (student.notes.length ? (
            <StudentsNotes notes={student.notes} />
          ) : (
            <TabPlaceholder
              title="Notes"
              description="No notes yet. Add the first note to keep track of this student's progress."
            />
          ))}
      </Box>
    </>
  );
}

function TabPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Box className="py-8">
      <Typography variant="h5" className="font-semibold mb-2">
        {title}
      </Typography>

      <Typography color="text.secondary">{description}</Typography>
    </Box>
  );
}
