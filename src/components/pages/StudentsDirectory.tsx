"use client";

import { useMemo, useState } from "react";
import { Box, FormControl, InputLabel, MenuItem, Select, OutlinedInput, Checkbox, ListItemText } from "@mui/material";
import Btn from "@/app/ui/button/Button";
import StudentsCard from "@/app/ui/card/StudentsCard";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { Student } from "@/types/student";

const levels = ["A1", "A2", "A2+", "B1", "B1+", "B2", "B2+", "C1", "C1+", "C2"];

export default function StudentsDirectory({ students }: { students: Student[] }) {
  const [query, setQuery] = useState("");
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [lessonDate, setLessonDate] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const visibleStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery = !normalizedQuery || [student.name, student.email, student.level, student.focus, student.learningGoal]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(student.level);
      const lastLesson = student.lessons.reduce<string | null>((latest, lesson) => !latest || lesson.date > latest ? lesson.date : latest, null);
      const matchesDate = !lessonDate || lastLesson === lessonDate;
      return matchesQuery && matchesLevel && matchesDate;
    }).sort((a, b) => {
      if (sortBy === "alphabetical") return a.name.localeCompare(b.name);
      if (sortBy === "alphabetical-desc") return b.name.localeCompare(a.name);
      if (sortBy === "progress") return b.overallProgress - a.overallProgress;
      const aRecent = a.lessons.reduce((latest, lesson) => lesson.date > latest ? lesson.date : latest, "");
      const bRecent = b.lessons.reduce((latest, lesson) => lesson.date > latest ? lesson.date : latest, "");
      return bRecent.localeCompare(aRecent);
    });
  }, [students, query, selectedLevels, lessonDate, sortBy]);

  const hasFilters = Boolean(query || selectedLevels.length || lessonDate);
  const clearFilters = () => { setQuery(""); setSelectedLevels([]); setLessonDate(""); setSortBy("recent"); };

  return <div className="flex min-h-svh min-w-0 flex-1 flex-col gap-6 bg-[var(--color-background-light)] p-6">
    <div className="flex items-center justify-between"><SidebarTrigger /></div>
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="text-xl font-extrabold">My Students</h2><p className="mt-1 text-sm text-[#7e8292]">{visibleStudents.length} of {students.length} students</p></div>
        <div className="flex flex-wrap items-center gap-4"><Btn text="+ Add New Student" /><label className="relative block w-[min(100%,500px)]"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85899a]" aria-hidden="true">⌕</span><input type="search" aria-label="Search students" placeholder="Search students by name" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-[#e4e5ed] bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#a88bec] focus:ring-2 focus:ring-[#a88bec]/15"/></label></div>
      </div>
      <div className="my-8 flex flex-wrap items-center justify-between gap-4">
        <FormControl sx={{ minWidth: 220, maxWidth: 320, flex: "1 1 220px", backgroundColor: "white", borderRadius: "8px" }} size="small">
          <InputLabel id="student-level-label">All levels</InputLabel>
          <Select labelId="student-level-label" multiple value={selectedLevels} onChange={(event) => setSelectedLevels(typeof event.target.value === "string" ? event.target.value.split(",") : event.target.value)} input={<OutlinedInput label="All levels" />} renderValue={(selected) => selected.length ? selected.join(", ") : "All levels"}>
            {levels.map((level) => <MenuItem key={level} value={level}><Checkbox checked={selectedLevels.includes(level)} /><ListItemText primary={level} /></MenuItem>)}
          </Select>
        </FormControl>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-3 text-sm font-medium text-[#54596a]">Last Lesson<input aria-label="Filter by last lesson date" type="date" value={lessonDate} onChange={(event) => setLessonDate(event.target.value)} className="rounded-lg border border-[#e4e5ed] bg-white px-3 py-2 text-sm font-normal outline-none focus:border-[#a88bec]" /></label>
          <FormControl sx={{ minWidth: 190, backgroundColor: "white", borderRadius: "8px" }} size="small"><InputLabel id="student-sort-label">Sort by</InputLabel><Select labelId="student-sort-label" value={sortBy} label="Sort by" onChange={(event) => setSortBy(event.target.value)}><MenuItem value="recent">Recent Activity</MenuItem><MenuItem value="alphabetical">Alphabetical (A–Z)</MenuItem><MenuItem value="alphabetical-desc">Alphabetical (Z–A)</MenuItem><MenuItem value="progress">Progress</MenuItem></Select></FormControl>
          {hasFilters && <button onClick={clearFilters} className="text-sm font-medium text-[#744bd3] hover:underline">Clear filters</button>}
        </div>
      </div>
      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleStudents.length ? visibleStudents.map((student) => <StudentsCard key={student.id} student={student} />) : <div className="col-span-full rounded-xl border border-dashed border-[#d8d9e2] bg-white px-6 py-12 text-center"><p className="font-semibold text-[#343747]">No students match these filters</p><p className="mt-1 text-sm text-[#85899a]">Try another name, level, or lesson date.</p>{hasFilters && <button onClick={clearFilters} className="mt-4 text-sm font-semibold text-[#744bd3]">Clear filters</button>}</div>}
      </Box>
    </section>
  </div>;
}
