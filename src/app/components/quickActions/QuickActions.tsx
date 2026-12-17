"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FiBookOpen, FiFileText, FiUpload } from "react-icons/fi";
import NewLessonButton from "@/components/pages/NewLessonButton";

type ActionKind = "textbook" | "resource" | "template";
type SavedEntry = Record<string, string> & { title: string };
const storageKeys: Record<ActionKind, string> = {
  textbook: "lesson-planner-added-textbooks",
  resource: "lesson-planner-added-resources",
  template: "lesson-planner-added-templates",
};

const inputClass = "mt-1.5 w-full rounded-lg border border-[#e5e5ed] bg-white px-3 py-2.5 text-sm text-[#272a38] outline-none focus:border-[#a88bec] focus:ring-2 focus:ring-[#a88bec]/10";

export default function QuickActions() {
  const [active, setActive] = useState<ActionKind | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!active) return;
    const form = new FormData(event.currentTarget);
    const entry = Object.fromEntries([...form.entries()].map(([key, value]) => [key, value instanceof File ? value.name : value])) as SavedEntry;
    entry.title = String(entry.title ?? "").trim();
    if (!entry.title) {
      setError("Add a title to continue.");
      return;
    }
    try {
      const key = storageKeys[active];
      const existing = JSON.parse(localStorage.getItem(key) ?? "[]") as SavedEntry[];
      localStorage.setItem(key, JSON.stringify([...existing, { ...entry, createdAt: new Date().toISOString() }]));
      window.dispatchEvent(new Event("planner-library-update"));
      const destination = active === "textbook" ? "/textbooks" : active === "resource" ? "/resources" : "/templates";
      setActive(null);
      router.push(destination);
      router.refresh();
    } catch {
      setError("Could not save this item in your browser. Please try again.");
    }
  }

  const actions: { kind: ActionKind; title: string; description: string; icon: React.ReactNode }[] = [
    { kind: "textbook", title: "Upload Textbook", description: "Add a book to your library", icon: <FiUpload aria-hidden="true" /> },
    { kind: "resource", title: "Add Resource", description: "Save a link or material", icon: <FiBookOpen aria-hidden="true" /> },
    { kind: "template", title: "Create Template", description: "Save a reusable lesson plan", icon: <FiFileText aria-hidden="true" /> },
  ];

  return <>
    <div className="quick-actions-panel">
      <h3 className="mb-3 text-base font-semibold">Quick Actions</h3>
      <div className="flex flex-col">
        <NewLessonButton compact />
        {actions.map((action) => <button key={action.kind} type="button" className="quick-action w-full cursor-pointer border-0 bg-transparent text-left" onClick={() => { setError(""); setActive(action.kind); }}>
          {action.icon}<span><strong>{action.title}</strong><small>{action.description}</small></span>
        </button>)}
      </div>
    </div>

    {active && <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#17162a]/45 p-4 backdrop-blur-[2px]" onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="quick-action-title" className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_rgba(25,20,60,.24)]">
        <header className="flex items-center justify-between border-b border-[#efeff4] px-6 py-4"><div><h2 id="quick-action-title" className="text-lg font-bold text-[#202332]">{active === "textbook" ? "Add a textbook" : active === "resource" ? "Add a resource" : "Create a template"}</h2><p className="mt-1 text-xs text-[#85899a]">{active === "textbook" ? "Add the book to your textbook library" : active === "resource" ? "Save a useful link for future lessons" : "Create a reusable lesson outline"}</p></div><button type="button" onClick={() => setActive(null)} aria-label="Close" className="rounded-lg px-2 text-2xl text-[#898d9c] hover:bg-[#f4f3f8]">×</button></header>
        <form onSubmit={save} className="space-y-4 p-6">
          <label className="block text-xs font-semibold text-[#505466]">{active === "textbook" ? "Book title" : active === "resource" ? "Resource name" : "Template name"}<input name="title" required autoFocus className={inputClass} placeholder={active === "textbook" ? "e.g. English File Intermediate" : active === "resource" ? "e.g. Present Perfect Exercises" : "e.g. Speaking & Grammar"}/></label>
          {active === "textbook" && <><label className="block text-xs font-semibold text-[#505466]">Author or publisher<input name="publisher" className={inputClass} placeholder="Optional"/></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-xs font-semibold text-[#505466]">Level<select name="level" className={inputClass}><option>A1</option><option>A2</option><option>B1</option><option>B1–B2</option><option>B2</option><option>C1</option><option>All levels</option></select></label><label className="block text-xs font-semibold text-[#505466]">Book file<input name="fileName" type="file" accept=".pdf,.epub,.doc,.docx" className={`${inputClass} file:mr-2 file:rounded-md file:border-0 file:bg-[#f0eaff] file:px-2 file:py-1 file:text-xs file:font-semibold file:text-[#714bdd]`}/></label></div><p className="-mt-2 text-[11px] text-[#9195a3]">The book details are saved in your browser; the selected file is not uploaded to a server.</p></>}
          {active === "resource" && <><label className="block text-xs font-semibold text-[#505466]">Link or URL<input name="url" type="url" required className={inputClass} placeholder="https://"/></label><label className="block text-xs font-semibold text-[#505466]">Category<select name="category" className={inputClass}><option>Grammar</option><option>Speaking</option><option>Reading</option><option>Vocabulary</option><option>Listening</option><option>Other</option></select></label><label className="block text-xs font-semibold text-[#505466]">Notes<textarea name="notes" rows={2} className={inputClass} placeholder="Optional details"/></label></>}
          {active === "template" && <><label className="block text-xs font-semibold text-[#505466]">Description<textarea name="description" required rows={3} className={inputClass} placeholder="What does this lesson template cover?"/></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-xs font-semibold text-[#505466]">Duration<select name="duration" className={inputClass}><option>45 minutes</option><option>60 minutes</option><option>90 minutes</option></select></label><label className="block text-xs font-semibold text-[#505466]">Focus<input name="focus" className={inputClass} placeholder="Speaking, Grammar"/></label></div></>}
          {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
          <footer className="flex justify-end gap-2 border-t border-[#efeff4] pt-4"><button type="button" onClick={() => setActive(null)} className="rounded-xl border border-[#e7e5ef] px-4 py-2.5 text-sm font-semibold text-[#50546a]">Cancel</button><button type="submit" className="rounded-xl bg-gradient-to-r from-[#6848df] to-[#9361ed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm">{active === "textbook" ? "Add Textbook" : active === "resource" ? "Save Resource" : "Save Template"}</button></footer>
        </form>
      </section>
    </div>}
  </>;
}
