import { Box } from "@mui/material";
import Link from "next/link";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Btn from "@/app/ui/button/Button";
import AnalyticsCard from "@/app/ui/card/AnalyticsCard";
import StudentsCard from "@/app/ui/card/StudentsCard";
import RecentLessons from "@/app/components/recentLessons/RecentLessons";
import QuickActions from "@/app/components/quickActions/QuickActions";
import { getStudents } from "@/data/student-repository";

export default async function DashboardPage() {
  const students = await getStudents();
  const totalLessons = students.reduce(
    (total, student) => total + student.lessons.length,
    0,
  );
  const totalGoals = students.reduce(
    (total, student) => total + student.goals.length,
    0,
  );
  const averageProgress = students.length
    ? Math.round(
        students.reduce((total, student) => total + student.overallProgress, 0) /
          students.length,
      )
    : 0;
  const recentLessons = students
    .flatMap((student) => student.lessons.map((lesson) => ({ student, lesson })))
    .sort((a, b) => b.lesson.date.localeCompare(a.lesson.date))
    .slice(0, 3);

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex min-h-svh flex-1 flex-col gap-6 bg-[var(--color-background-light)] p-6">
        <div className="flex items-center justify-between">
          <SidebarTrigger />
        </div>

        <section className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Welcome back! 👋</h2>
            <p className="mt-3 max-w-2xl text-[var(--color-text-secondary)]">
              Create engaging lessons with AI
            </p>
          </div>
          <div>
            <Btn text="+ New Lesson" />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard
            subtitle="students"
            title={String(students.length)}
            description="in your roster"
          />
          <AnalyticsCard
            subtitle="lessons"
            title={String(totalLessons)}
            description="recorded lessons"
          />
          <AnalyticsCard
            subtitle="learning goals"
            title={String(totalGoals)}
            description="being tracked"
          />
          <AnalyticsCard
            subtitle="average progress"
            title={`${averageProgress}%`}
            description="across all students"
          />
        </section>

        <section>
          <div className="flex flex-row gap-4 justify-between">
            <h3 className="mb-2">Your students</h3>
            <Link
              href="/students"
              className="text-sm text-[var(--color-primary-purple)]"
            >
              See all
            </Link>
          </div>

          <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {students.slice(0, 4).map((student) => (
              <StudentsCard key={student.id} student={student} />
            ))}
          </Box>
        </section>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(250px,1fr)]">
          <section className="min-w-0">
            <h2 className="mb-3 text-base font-semibold">Recent Lessons</h2>
            {recentLessons.length ? (
              recentLessons.map(({ student, lesson }) => (
                <RecentLessons
                  key={lesson.id}
                  student={student}
                  lesson={lesson}
                />
              ))
            ) : (
              <p className="rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-600">
                No lessons yet. Add a lesson to see it here.
              </p>
            )}

            <Btn text="See all lessons" fullWidth={true} className="mt-3" />
          </section>

          <section className="min-w-0">
            <QuickActions />
          </section>
        </div>
      </main>
    </SidebarProvider>
  );
}
