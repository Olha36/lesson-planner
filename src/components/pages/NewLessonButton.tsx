"use client";

import { useState } from "react";
import { CreateLessonModal } from "@/components/pages/PlannerLibraryPage";

export default function NewLessonButton({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);

  return <>
    <button type="button" onClick={() => setOpen(true)} className={compact ? "quick-action w-full cursor-pointer border-0 bg-transparent text-left" : "rounded-xl bg-gradient-to-r from-[#6848df] to-[#9361ed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105"}>
      {compact ? <><span className="flex h-5 w-5 shrink-0 items-center justify-center text-base">＋</span><span><strong>Create Lesson</strong><small>Generate new lesson with AI</small></span></> : "+ New Lesson"}
    </button>
    {open && <CreateLessonModal onClose={() => setOpen(false)} onCreate={() => setOpen(false)} />}
  </>;
}
