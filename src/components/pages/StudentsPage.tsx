import Btn from "@/app/ui/button/Button";
import { AppSidebar } from "../app-sidebar";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import SearchAppBar from "../ui/search";
import StudentsCard from "@/app/ui/card/StudentsCard";
import { Box } from "@mui/material";
import MultipleSelect from "../ui/dropdown";
import BasicDatePicker from "../ui/basicDatePicker";
import SortSelect from "../ui/sortBy";

import { getStudents } from "@/data/student-repository";

export default async function StudentsPage() {
  const students = await getStudents();

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex min-h-svh flex-1 flex-col gap-6 bg-[var(--color-background-light)] p-6">
        <div className="flex items-center justify-between">
          <SidebarTrigger />
        </div>

        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold">My Students</h2>
            <div className="flex items-center gap-4">
              <Btn text="+ Add New Student"></Btn>
              <SearchAppBar
                placeholderText="Search students by name"
                width="min(100%, 500px)"
              />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 my-10 w-full">
            <MultipleSelect />

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <h3>Last Lesson</h3>
                <BasicDatePicker />
              </div>

              <SortSelect />
            </div>
          </div>

          <Box className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {students.length ? (
              students.map((student) => (
                <StudentsCard key={student.id} student={student} />
              ))
            ) : (
              <p className="text-sm text-gray-600">No students yet. Add a student to get started.</p>
            )}
          </Box>
        </section>
      </main>
    </SidebarProvider>
  );
}
