"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

type Section = "Lessons" | "Resources" | "Textbooks" | "Templates" | "Settings";
type AddedItem = Record<string, string> & { title: string };

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("planner-library-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("planner-library-update", callback);
  };
}

const lessons = [
  { title: "Life Changes", student: "Anna", level: "B1", topic: "Present Perfect · Speaking focus", date: "13.08.2026", time: "60 min", tags: ["Speaking", "Grammar", "Reading"], icon: "◉" },
  { title: "Technology in Our Life", student: "Maria", level: "B2", topic: "Past Simple / Present Perfect", date: "12.08.2026", time: "60 min", tags: ["Grammar", "Reading", "Speaking"], icon: "▣" },
  { title: "Travel Experiences", student: "Alex", level: "A2", topic: "Present Simple", date: "10.08.2026", time: "45 min", tags: ["Vocabulary", "Speaking"], icon: "▧" },
  { title: "My Weekend", student: "Anna", level: "B1", topic: "Past Simple", date: "08.08.2026", time: "45 min", tags: ["Speaking", "Listening"], icon: "◉" },
  { title: "Health & Lifestyle", student: "Sophia", level: "B1+", topic: "Present Perfect", date: "05.08.2026", time: "60 min", tags: ["Vocabulary", "Reading"], icon: "▣" },
];

const resources = [
  ["Present Perfect – Exercises", "perfect-english-grammar.com/blog/present-perfect/", "Grammar", "📕"],
  ["British Council – Present Perfect", "learnenglish.britishcouncil.org/grammar", "Grammar", "📘"],
  ["Speaking Activities – B1", "teach-this.com/activities/speaking/", "Speaking", "💡"],
  ["Life Changes – Article", "learnenglish.britishcouncil.org/skills/reading/", "Reading", "📄"],
  ["Vocabulary – Achievement", "vocabulary.com/lists/achievements", "Vocabulary", "✅"],
];
const books = [
  ["English File Intermediate", "Oxford University Press", "B1–B2", "Unit 7 · Life Changes", "12 units"],
  ["English File Pre-Intermediate", "Oxford University Press", "A2–B1", "Unit 5 · Travel", "12 units"],
  ["Speakout Upper Intermediate", "Pearson", "B2", "Unit 3 · Technology", "10 units"],
];
const templates = [
  ["Speaking & Grammar", "Balanced lesson with guided conversation and grammar practice", "60 min", "Speaking · Grammar"],
  ["Vocabulary Builder", "Introduce, practice, and review a focused vocabulary set", "45 min", "Vocabulary · Speaking"],
  ["Reading Lesson", "Reading text with comprehension, discussion, and follow-up tasks", "60 min", "Reading · Vocabulary"],
  ["Conversation Practice", "Student-led speaking lesson with prompts and feedback", "45 min", "Speaking · Listening"],
];

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#e9eaf1] bg-white p-5 shadow-[0_3px_14px_rgba(30,41,59,.035)] ${className}`}>{children}</section>;
}

function Button({ children, secondary = false, onClick }: { children: React.ReactNode; secondary?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={secondary ? "rounded-xl border border-[#e7e5ef] bg-white px-4 py-2.5 text-sm font-semibold text-[#50546a] hover:bg-[#faf9ff]" : "rounded-xl bg-gradient-to-r from-[#6848df] to-[#9361ed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105"}>{children}</button>;
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-[#f1ebff] px-2.5 py-1 text-[11px] font-medium text-[#7550cc]">{children}</span>;
}

export default function PlannerLibraryPage({ section }: { section: Section }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(section === "Lessons" ? "All Lessons" : section === "Resources" ? "My Resources" : "All");
  const [saved, setSaved] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const addedItemsKey = section === "Resources" ? "lesson-planner-added-resources" : section === "Textbooks" ? "lesson-planner-added-textbooks" : section === "Templates" ? "lesson-planner-added-templates" : "";
  const addedItemsJson = useSyncExternalStore(
    subscribeToStorage,
    () => addedItemsKey ? window.localStorage.getItem(addedItemsKey) ?? "[]" : "[]",
    () => "[]",
  );
  const addedItems = useMemo(() => {
    try {
      return JSON.parse(addedItemsJson) as AddedItem[];
    } catch {
      return [];
    }
  }, [addedItemsJson]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2200); };
  const filteredLessons = useMemo(() => lessons.filter((lesson) => `${lesson.title} ${lesson.student} ${lesson.topic} ${lesson.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredResources = resources.filter((resource) => resource.join(" ").toLowerCase().includes(query.toLowerCase()));
  const title = section === "Lessons" ? "Lessons" : section;
  const subtitle: Record<Section, string> = { Lessons: "Plan, organize, and revisit your lessons", Resources: "Keep useful teaching materials close at hand", Textbooks: "Manage your course books and teaching units", Templates: "Start with a structure that works for you", Settings: "Personalize your lesson planning workspace" };
  const tabs = section === "Lessons" ? ["All Lessons", "My Lessons", "Templates", "Favorites"] : section === "Resources" ? ["My Resources", "Textbooks"] : section === "Textbooks" ? ["All", "In Use", "Archived"] : section === "Templates" ? ["All", "My Templates", "Favorites"] : ["Profile", "Preferences", "Notifications"];
  useEffect(() => {
    if (!lessonModalOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setLessonModalOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [lessonModalOpen]);

  return <main className="min-h-svh flex-1 bg-[#f7f8fc] p-5 sm:p-8 lg:p-10">
    <div className="mx-auto max-w-[1320px]">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div><div className="mb-1 text-sm text-[#85899a]">Workspace <span className="mx-2">/</span> {title}</div><h1 className="text-3xl font-bold tracking-tight text-[#171927]">{title}</h1><p className="mt-1 text-sm text-[#777c8e]">{subtitle[section]}</p></div>
        <div className="flex gap-2">{section !== "Settings" && <Button onClick={() => section === "Lessons" ? setLessonModalOpen(true) : notify(section === "Resources" ? "Add a resource" : section === "Textbooks" ? "Add a textbook" : "New template started")}>+ {section === "Lessons" ? "Create New Lesson" : section === "Resources" ? "Add Resource" : section === "Textbooks" ? "Add Textbook" : "Create Template"}</Button>}</div>
      </header>

      {section === "Settings" ? <SettingsContent notify={notify} /> : <>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 overflow-auto rounded-xl border border-[#ebeaf1] bg-white p-1.5">{tabs.map((item) => <button key={item} onClick={() => setTab(item)} className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${tab === item ? "bg-[#f0eaff] text-[#714bdd]" : "text-[#777b8d] hover:bg-[#f8f7fb]"}`}>{item}</button>)}</div>
          <label className="flex min-w-[240px] items-center gap-2 rounded-xl border border-[#e7e8ef] bg-white px-3 py-2.5 text-sm text-[#8b8fa0]"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${section.toLowerCase()}...`} className="w-full bg-transparent text-[#272a38] outline-none placeholder:text-[#a0a3b0]" /></label>
        </div>

        {section === "Lessons" && <>
          <div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric label="Total lessons" value="48" detail="Across all students"/><Metric label="This month" value="12" detail="4 lessons this week"/><Metric label="Time planned" value="18h" detail="In the last 30 days"/></div>
          <Card className="!p-0"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eff0f4] px-5 py-4"><div><h2 className="font-semibold">{tab}</h2><p className="mt-1 text-xs text-[#898d9d]">Your recent lesson plans</p></div><select className="rounded-lg border border-[#e8e8ef] bg-white px-3 py-2 text-sm text-[#686d7c]"><option>All Students</option><option>Anna</option><option>Maria</option><option>Alex</option></select></div>
            <div className="divide-y divide-[#f0f1f5]">{filteredLessons.map((lesson) => <div key={lesson.title} className="flex flex-wrap items-center gap-4 px-5 py-4 transition hover:bg-[#fcfbff]"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#edeaff] to-[#dfefff] text-xl text-[#7662c8]">{lesson.icon}</div><div className="min-w-[190px] flex-1"><h3 className="font-semibold text-[#202332]">{lesson.title}</h3><p className="mt-1 text-xs text-[#7e8292]">{lesson.student} <span className="mx-1">·</span> {lesson.level} <span className="mx-1">·</span> {lesson.topic}</p><div className="mt-2 flex flex-wrap gap-1.5">{lesson.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div></div><span className="text-xs text-[#777c8c]">{lesson.date}</span><span className="w-12 text-right text-xs text-[#777c8c]">{lesson.time}</span><button aria-label={`Save ${lesson.title}`} onClick={() => setSaved((items) => items.includes(lesson.title) ? items.filter((name) => name !== lesson.title) : [...items, lesson.title])} className={`px-1 text-lg ${saved.includes(lesson.title) ? "text-amber-400" : "text-[#a5a8b4]"}`}>★</button><button aria-label={`More options for ${lesson.title}`} className="px-1 text-lg text-[#9699a7]">⋮</button></div>)}{filteredLessons.length === 0 && <p className="px-5 py-12 text-center text-sm text-[#85899a]">No lessons match that search.</p>}</div></Card>
        </>}

        {section === "Resources" && <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(270px,.85fr)]"><Card className="!p-0"><div className="border-b border-[#eff0f4] px-5 py-4"><h2 className="font-semibold">Saved resources</h2><p className="mt-1 text-xs text-[#898d9d]">Links and materials for your lessons</p></div><div className="divide-y divide-[#f0f1f5]">{filteredResources.map(([name, url, tag, icon]) => <div key={name} className="flex items-center gap-3 px-5 py-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4efff] text-lg">{icon}</div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{name}</h3><p className="mt-1 truncate text-xs text-[#9094a2]">{url}</p><div className="mt-2"><Tag>{tag}</Tag></div></div><button aria-label="Resource options" className="text-xl text-[#9699a7]">⋮</button></div>)}{addedItems.filter((item) => `${item.title} ${item.url} ${item.category}`.toLowerCase().includes(query.toLowerCase())).map((item, index) => <div key={`${item.title}-${index}`} className="flex items-center gap-3 px-5 py-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4efff] text-lg">🔗</div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{item.title}</h3><a href={item.url} target="_blank" rel="noreferrer" className="mt-1 block truncate text-xs text-[#744bd3] hover:underline">{item.url}</a><div className="mt-2"><Tag>{item.category || "Resource"}</Tag></div></div><button aria-label="Resource options" className="text-xl text-[#9699a7]">⋮</button></div>)}</div></Card><Card><h2 className="font-semibold">Resource collections</h2><p className="mt-1 text-xs text-[#898d9d]">Browse by teaching focus</p><div className="mt-4 space-y-2">{[["Grammar", "18 resources", "#eee9ff"], ["Speaking", "12 resources", "#e8f8f5"], ["Reading", "9 resources", "#fff2e5"], ["Vocabulary", "14 resources", "#eaf3ff"]].map(([name, count, color]) => <button key={name} className="flex w-full items-center justify-between rounded-xl border border-[#f0f0f5] p-3 text-left hover:border-[#d9cfff]"><span className="flex items-center gap-3"><i style={{ backgroundColor: color }} className="h-3 w-3 rounded-full"/><span className="text-sm font-medium">{name}</span></span><span className="text-xs text-[#9295a2]">{count}</span></button>)}</div><div className="mt-5 rounded-xl bg-[#f8f5ff] p-4"><h3 className="text-sm font-semibold text-[#6443c2]">Quick tip</h3><p className="mt-1 text-xs leading-5 text-[#77718d]">Save useful links here, then add them to any lesson plan.</p></div></Card></div>}

        {section === "Textbooks" && <><div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric label="In your library" value={String(books.length + addedItems.length)} detail="Textbooks and workbooks"/><Metric label="Currently in use" value="3" detail="Assigned to students"/><Metric label="Units covered" value="24" detail="Across your courses"/></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{books.map(([name, publisher, level, unit, units], index) => <Card key={name}><div className="mb-5 flex items-start justify-between"><div className={`flex h-14 w-12 items-center justify-center rounded-lg text-white shadow-sm ${["bg-[#596fbc]", "bg-[#5a9c86]", "bg-[#df8a53]"][index % 3]}`}><span className="text-xl">▤</span></div><button className="text-lg text-[#9699a7]">⋮</button></div><h2 className="font-semibold">{name}</h2><p className="mt-1 text-xs text-[#85899a]">{publisher}</p><div className="mt-4 flex gap-2"><Tag>{level}</Tag><Tag>{units}</Tag></div><div className="mt-5 rounded-xl bg-[#f8f8fb] p-3"><p className="text-[11px] uppercase tracking-wide text-[#9699a7]">Last studied</p><p className="mt-1 text-sm font-medium">{unit}</p></div><button onClick={() => notify(`Opening ${name}`)} className="mt-4 w-full rounded-lg border border-[#e9e5f4] py-2 text-sm font-semibold text-[#744bd3] hover:bg-[#f8f5ff]">View textbook</button></Card>)}{addedItems.map((item, index) => <Card key={`${item.title}-${index}`}><div className="mb-5 flex items-start justify-between"><div className="flex h-14 w-12 items-center justify-center rounded-lg bg-[#596fbc] text-white shadow-sm"><span className="text-xl">▤</span></div><button className="text-lg text-[#9699a7]">⋮</button></div><h2 className="font-semibold">{item.title}</h2><p className="mt-1 text-xs text-[#85899a]">{item.publisher || item.fileName || "Added by you"}</p><div className="mt-4 flex gap-2"><Tag>{item.level || "Custom"}</Tag></div><div className="mt-5 rounded-xl bg-[#f8f8fb] p-3"><p className="text-[11px] uppercase tracking-wide text-[#9699a7]">Your textbook</p><p className="mt-1 text-sm font-medium">Added to your library</p></div></Card>)}</div></>}

        {section === "Templates" && <><div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric label="Templates" value={String(templates.length + addedItems.length)} detail="Ready to use"/><Metric label="Your templates" value={String(3 + addedItems.length)} detail="Created by you"/><Metric label="Used this month" value="14" detail="Lesson plans started"/></div><div className="grid gap-4 md:grid-cols-2">{[...templates.map(([name, description, time, tags]) => ({ name, description, time, tags })), ...addedItems.map((item) => ({ name: item.title, description: item.description || "Your custom lesson template", time: item.duration || "60 minutes", tags: item.focus || "Custom" }))].map(({ name, description, time, tags }) => <Card key={name}><div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0eaff] text-xl text-[#7550cc]">▦</div><button aria-label="Template options" className="text-lg text-[#9699a7]">⋮</button></div><h2 className="mt-4 font-semibold">{name}</h2><p className="mt-1 max-w-lg text-sm leading-6 text-[#7e8292]">{description}</p><div className="mt-4 flex flex-wrap items-center gap-2"><Tag>{time}</Tag><Tag>{tags}</Tag></div><div className="mt-5 flex gap-2"><button onClick={() => setLessonModalOpen(true)} className="flex-1 rounded-lg bg-[#f0eaff] py-2.5 text-sm font-semibold text-[#714bdd] hover:bg-[#e8deff]">Use template · Create lesson</button><Button secondary>Preview</Button></div></Card>)}</div></>}
      </>}
      {toast && <div role="status" className="fixed bottom-6 right-6 rounded-xl bg-[#252238] px-4 py-3 text-sm text-white shadow-xl">{toast}</div>}
      {lessonModalOpen && <CreateLessonModal onClose={() => setLessonModalOpen(false)} onCreate={() => { setLessonModalOpen(false); notify("Lesson created"); }} />}
    </div></main>;
}

export function CreateLessonModal({ onClose, onCreate }: { onClose: () => void; onCreate: () => void }) {
  const [step, setStep] = useState(1);
  const [student, setStudent] = useState("Anna (16 years old, B1)");
  const [duration, setDuration] = useState("60 minutes");
  const [textbook, setTextbook] = useState("English File Intermediate");
  const [textbookChoices, setTextbookChoices] = useState(() => {
    const defaults = [
    "English File Beginner", "English File Elementary", "English File Pre-Intermediate",
    "English File Intermediate", "English File Upper-Intermediate", "English File Advanced",
    "Speakout Pre-Intermediate", "Speakout Intermediate", "Speakout Upper Intermediate",
    "Headway Elementary", "Headway Pre-Intermediate", "Headway Intermediate",
    ];
    try {
      const custom = JSON.parse(window.localStorage.getItem("lesson-planner-custom-textbooks") ?? "[]") as string[];
      return [...defaults, ...custom.filter((book) => !defaults.includes(book))];
    } catch {
      return defaults;
    }
  });
  const [addingBook, setAddingBook] = useState(false);
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookPublisher, setNewBookPublisher] = useState("");
  const [topic, setTopic] = useState("Unit 7 - Life Changes");
  const [grammar, setGrammar] = useState("Present Perfect");
  const [speaking, setSpeaking] = useState(80);
  const [grammarFocus, setGrammarFocus] = useState(50);
  const [instructions, setInstructions] = useState("Student needs more speaking practice.\nUse vocabulary from Unit 7.\nGrammar must be practiced in a communicative way.");
  const fieldClass = "mt-2 w-full rounded-lg border border-[#e4e5ed] bg-white px-3 py-2.5 text-sm text-[#303344] outline-none transition focus:border-[#a88bec] focus:ring-2 focus:ring-[#a88bec]/10";
  const labelClass = "block text-xs font-semibold text-[#505466]";
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#17162a]/45 p-3 backdrop-blur-[2px] sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="create-lesson-title" className="my-auto flex max-h-[94vh] w-full max-w-[1020px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_rgba(25,20,60,.24)]">
      <header className="flex items-center justify-between border-b border-[#efeff4] px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0eaff] text-lg text-[#744bd3]">✦</span><div><h2 id="create-lesson-title" className="text-lg font-bold text-[#202332]">Create New Lesson</h2><p className="mt-0.5 text-xs text-[#85899a]">Step {step} of 3: Set up your lesson</p></div></div><button type="button" onClick={onClose} aria-label="Close dialog" className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-[#898d9c] hover:bg-[#f4f3f8]">×</button></header>
      <div className="flex-1 overflow-y-auto p-5 sm:p-7">
        <div className="mb-6 flex items-center gap-2"><span className="h-1.5 flex-1 rounded-full bg-[#7952df]"/><span className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-[#7952df]" : "bg-[#eeeef3]"}`}/><span className={`h-1.5 flex-1 rounded-full ${step >= 3 ? "bg-[#7952df]" : "bg-[#eeeef3]"}`}/></div>
        {step === 1 ? <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
          <div className="space-y-4"><div className="grid gap-4 sm:grid-cols-2"><label className={labelClass}>Student<select className={fieldClass} value={student} onChange={(event) => setStudent(event.target.value)}><option>Anna (16 years old, B1)</option><option>Maria (27 years old, B2)</option><option>Alex (14 years old, A2)</option><option>Sophia (19 years old, B1+)</option></select></label><label className={labelClass}>Lesson Duration<select className={fieldClass} value={duration} onChange={(event) => setDuration(event.target.value)}><option>45 minutes</option><option>60 minutes</option><option>90 minutes</option></select></label></div>
            <div><label className={labelClass} htmlFor="lesson-textbook">Textbook</label><select id="lesson-textbook" className={fieldClass} value={textbookChoices.includes(textbook) ? textbook : "__custom"} onChange={(event) => { if (event.target.value === "__custom") { setAddingBook(true); setTextbook(""); } else { setTextbook(event.target.value); setAddingBook(false); } }}><option value="" disabled>Select a textbook</option>{textbookChoices.map((book) => <option key={book}>{book}</option>)}{textbook && !textbookChoices.includes(textbook) && <option>{textbook}</option>}<option value="__custom">＋ Add my book…</option></select>
              {addingBook && <div className="mt-3 rounded-xl border border-[#eae6f4] bg-[#fbfaff] p-3"><p className="mb-2 text-xs font-semibold text-[#5e527b]">Add your textbook</p><input className={fieldClass} autoFocus placeholder="Book title" value={newBookTitle} onChange={(event) => setNewBookTitle(event.target.value)}/><input className={fieldClass} placeholder="Author or publisher (optional)" value={newBookPublisher} onChange={(event) => setNewBookPublisher(event.target.value)}/><div className="mt-2 flex justify-end gap-2"><button type="button" onClick={() => setAddingBook(false)} className="rounded-lg px-3 py-2 text-xs font-medium text-[#777c8c]">Cancel</button><button type="button" disabled={!newBookTitle.trim()} onClick={() => { const title = newBookPublisher.trim() ? `${newBookTitle.trim()} · ${newBookPublisher.trim()}` : newBookTitle.trim(); setTextbookChoices((items) => { const next = [...items, title]; const defaults = ["English File Beginner", "English File Elementary", "English File Pre-Intermediate", "English File Intermediate", "English File Upper-Intermediate", "English File Advanced", "Speakout Pre-Intermediate", "Speakout Intermediate", "Speakout Upper Intermediate", "Headway Elementary", "Headway Pre-Intermediate", "Headway Intermediate"]; const custom = next.filter((book) => !defaults.includes(book)); window.localStorage.setItem("lesson-planner-custom-textbooks", JSON.stringify(custom)); return next; }); setTextbook(title); setNewBookTitle(""); setNewBookPublisher(""); setAddingBook(false); }} className="rounded-lg bg-[#744bd3] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40">Add book</button></div></div>}</div>
            <label className={labelClass}>Unit / Topic<select className={fieldClass} value={topic} onChange={(event) => setTopic(event.target.value)}><option>Unit 7 - Life Changes</option><option>Unit 5 - Travel Experiences</option><option>Unit 3 - Technology</option><option>Custom topic</option></select></label>
            <label className={labelClass}>Grammar Focus<select className={fieldClass} value={grammar} onChange={(event) => setGrammar(event.target.value)}><option>Present Perfect</option><option>Past Simple</option><option>Present Simple</option><option>Future forms</option></select></label>
            <div><label className={labelClass}>Additional Materials</label><div className="mt-2 space-y-2"><input aria-label="Additional material link 1" className={fieldClass} defaultValue="https://www.perfect-english-grammar.com/present-perfect.html"/><input aria-label="Additional material link 2" className={fieldClass} defaultValue="https://learnenglish.britishcouncil.org/grammar"/><button type="button" className="mt-1 text-xs font-semibold text-[#744bd3]">＋ Add another link</button></div></div>
          </div>
          <div className="space-y-5"><div><div className="mb-2 flex justify-between"><label className={labelClass}>Speaking Focus</label><span className="text-xs font-semibold text-[#696d7c]">{speaking}%</span></div><input aria-label="Speaking focus" className="w-full accent-[#704cda]" type="range" min="0" max="100" value={speaking} onChange={(event) => setSpeaking(Number(event.target.value))}/></div><div><div className="mb-2 flex justify-between"><label className={labelClass}>Grammar Focus</label><span className="text-xs font-semibold text-[#696d7c]">{grammarFocus}%</span></div><input aria-label="Grammar focus" className="w-full accent-[#704cda]" type="range" min="0" max="100" value={grammarFocus} onChange={(event) => setGrammarFocus(Number(event.target.value))}/></div><label className={labelClass}>Additional Instructions<textarea className={`${fieldClass} min-h-[180px] resize-y leading-6`} value={instructions} onChange={(event) => setInstructions(event.target.value)}/></label><div className="rounded-xl bg-[#f8f5ff] p-4"><p className="text-xs font-semibold text-[#6443c2]">Lesson setup</p><p className="mt-1 text-xs leading-5 text-[#77718d]">Your student’s profile and learning goals will help personalize the lesson.</p></div></div>
        </div> : <div className="mx-auto max-w-2xl"><h3 className="text-xl font-bold text-[#202332]">{step === 2 ? "Review your lesson" : "Your lesson is ready"}</h3><p className="mt-1 text-sm text-[#7e8292]">{step === 2 ? "Check the details before creating the lesson plan." : "We’ll use these details to prepare your lesson."}</p><div className="mt-5 rounded-xl border border-[#ecebf2] p-5"><p className="text-lg font-semibold">{topic.replace("Unit 7 - ", "")}</p><p className="mt-1 text-sm text-[#7e8292]">{student} · {duration} · {textbook}</p><div className="mt-4 flex flex-wrap gap-2"><Tag>{grammar}</Tag><Tag>Speaking {speaking}%</Tag><Tag>Grammar {grammarFocus}%</Tag></div><p className="mt-4 whitespace-pre-line text-sm leading-6 text-[#64697a]">{instructions}</p></div></div>}
      </div>
      <footer className="flex items-center justify-between border-t border-[#efeff4] px-5 py-4 sm:px-7"><button type="button" onClick={onClose} className="rounded-lg border border-[#e7e5ef] px-4 py-2 text-sm font-medium text-[#5b5e6e] hover:bg-[#faf9ff]">Cancel</button><div className="flex gap-2">{step > 1 && <Button secondary onClick={() => setStep((value) => value - 1)}>Back</Button>}<Button onClick={() => step < 3 ? setStep((value) => value + 1) : onCreate()}>{step === 3 ? "Create Lesson" : "Next Step →"}</Button></div></footer>
    </section>
  </div>;
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <Card><p className="text-xs font-medium text-[#85899a]">{label}</p><p className="mt-2 text-2xl font-bold tracking-tight text-[#202332]">{value}</p><p className="mt-1 text-xs text-[#9296a3]">{detail}</p></Card>;
}

function SettingsContent({ notify }: { notify: (message: string) => void }) {
  const [name, setName] = useState("Olha K.");
  const [email, setEmail] = useState("olha@example.com");
  const [duration, setDuration] = useState("60 minutes");
  const [toggles, setToggles] = useState({ reminders: true, weekly: false, ai: true });
  const flip = (key: keyof typeof toggles) => setToggles((current) => ({ ...current, [key]: !current[key] }));
  return <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(270px,.8fr)]"><div className="space-y-5"><Card><h2 className="font-semibold">Teacher profile</h2><p className="mt-1 text-xs text-[#898d9d]">Your details shown across the planner</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><Field label="Name"><input value={name} onChange={(event) => setName(event.target.value)} /></Field><Field label="Email"><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></Field><Field label="Default lesson duration"><select value={duration} onChange={(event) => setDuration(event.target.value)}><option>45 minutes</option><option>60 minutes</option><option>90 minutes</option></select></Field><Field label="Language"><select defaultValue="English"><option>English</option><option>Ukrainian</option></select></Field></div></Card><Card><h2 className="font-semibold">Lesson preferences</h2><p className="mt-1 text-xs text-[#898d9d]">Set your defaults for new lessons</p><div className="mt-4 space-y-4"><Toggle label="AI lesson suggestions" description="Use your student goals to suggest lesson ideas" enabled={toggles.ai} onClick={() => flip("ai")}/><Toggle label="Lesson reminders" description="Remind me before a scheduled lesson" enabled={toggles.reminders} onClick={() => flip("reminders")}/><Toggle label="Weekly summary" description="Get a summary of lessons and progress" enabled={toggles.weekly} onClick={() => flip("weekly")}/></div></Card><div className="flex justify-end"><Button onClick={() => notify("Settings saved")}>Save Changes</Button></div></div><div className="space-y-5"><Card><h2 className="font-semibold">Workspace</h2><p className="mt-1 text-xs text-[#898d9d]">Your planner setup</p><div className="mt-4 space-y-3">{[["Students", "12 active"], ["Lessons", "48 created"], ["Resources", "23 saved"]].map(([label, value]) => <div key={label} className="flex justify-between border-b border-[#f0f1f5] pb-3 text-sm"><span className="text-[#777c8c]">{label}</span><span className="font-medium">{value}</span></div>)}</div></Card><Card><h2 className="font-semibold">Help & support</h2><p className="mt-2 text-sm leading-6 text-[#7e8292]">Need a hand getting organized? Find tips for planning engaging lessons.</p><button onClick={() => notify("Help center opened") } className="mt-4 text-sm font-semibold text-[#744bd3]">Visit Help Center →</button></Card></div></div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-xs font-medium text-[#656a7b]">{label}<div className="mt-2 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[#e6e7ef] [&_input]:bg-white [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-sm [&_input]:text-[#252838] [&_input]:outline-none [&_input]:focus:border-[#a88bec] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-[#e6e7ef] [&_select]:bg-white [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-sm [&_select]:text-[#252838]">{children}</div></label>;
}

function Toggle({ label, description, enabled, onClick }: { label: string; description: string; enabled: boolean; onClick: () => void }) {
  return <div className="flex items-center justify-between gap-4"><div><p className="text-sm font-medium">{label}</p><p className="mt-1 text-xs text-[#898d9d]">{description}</p></div><button type="button" role="switch" aria-checked={enabled} onClick={onClick} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? "bg-[#7853df]" : "bg-[#d7d9e2]"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${enabled ? "left-6" : "left-1"}`} /></button></div>;
}
