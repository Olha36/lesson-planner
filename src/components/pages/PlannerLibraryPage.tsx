"use client";

import { useMemo, useState } from "react";

type Section = "Lessons" | "Resources" | "Textbooks" | "Templates" | "Settings";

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
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2200); };
  const filteredLessons = useMemo(() => lessons.filter((lesson) => `${lesson.title} ${lesson.student} ${lesson.topic} ${lesson.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredResources = resources.filter((resource) => resource.join(" ").toLowerCase().includes(query.toLowerCase()));
  const title = section === "Lessons" ? "Lessons" : section;
  const subtitle: Record<Section, string> = { Lessons: "Plan, organize, and revisit your lessons", Resources: "Keep useful teaching materials close at hand", Textbooks: "Manage your course books and teaching units", Templates: "Start with a structure that works for you", Settings: "Personalize your lesson planning workspace" };
  const tabs = section === "Lessons" ? ["All Lessons", "My Lessons", "Templates", "Favorites"] : section === "Resources" ? ["My Resources", "Textbooks"] : section === "Textbooks" ? ["All", "In Use", "Archived"] : section === "Templates" ? ["All", "My Templates", "Favorites"] : ["Profile", "Preferences", "Notifications"];

  return <main className="min-h-svh flex-1 bg-[#f7f8fc] p-5 sm:p-8 lg:p-10">
    <div className="mx-auto max-w-[1320px]">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div><div className="mb-1 text-sm text-[#85899a]">Workspace <span className="mx-2">/</span> {title}</div><h1 className="text-3xl font-bold tracking-tight text-[#171927]">{title}</h1><p className="mt-1 text-sm text-[#777c8e]">{subtitle[section]}</p></div>
        <div className="flex gap-2">{section !== "Settings" && <Button onClick={() => notify(section === "Lessons" ? "New lesson started" : section === "Resources" ? "Add a resource" : section === "Textbooks" ? "Add a textbook" : "New template started")}>+ {section === "Lessons" ? "New Lesson" : section === "Resources" ? "Add Resource" : section === "Textbooks" ? "Add Textbook" : "Create Template"}</Button>}</div>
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

        {section === "Resources" && <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(270px,.85fr)]"><Card className="!p-0"><div className="border-b border-[#eff0f4] px-5 py-4"><h2 className="font-semibold">Saved resources</h2><p className="mt-1 text-xs text-[#898d9d]">Links and materials for your lessons</p></div><div className="divide-y divide-[#f0f1f5]">{filteredResources.map(([name, url, tag, icon]) => <div key={name} className="flex items-center gap-3 px-5 py-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4efff] text-lg">{icon}</div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{name}</h3><p className="mt-1 truncate text-xs text-[#9094a2]">{url}</p><div className="mt-2"><Tag>{tag}</Tag></div></div><button aria-label="Resource options" className="text-xl text-[#9699a7]">⋮</button></div>)}</div></Card><Card><h2 className="font-semibold">Resource collections</h2><p className="mt-1 text-xs text-[#898d9d]">Browse by teaching focus</p><div className="mt-4 space-y-2">{[["Grammar", "18 resources", "#eee9ff"], ["Speaking", "12 resources", "#e8f8f5"], ["Reading", "9 resources", "#fff2e5"], ["Vocabulary", "14 resources", "#eaf3ff"]].map(([name, count, color]) => <button key={name} className="flex w-full items-center justify-between rounded-xl border border-[#f0f0f5] p-3 text-left hover:border-[#d9cfff]"><span className="flex items-center gap-3"><i style={{ backgroundColor: color }} className="h-3 w-3 rounded-full"/><span className="text-sm font-medium">{name}</span></span><span className="text-xs text-[#9295a2]">{count}</span></button>)}</div><div className="mt-5 rounded-xl bg-[#f8f5ff] p-4"><h3 className="text-sm font-semibold text-[#6443c2]">Quick tip</h3><p className="mt-1 text-xs leading-5 text-[#77718d]">Save useful links here, then add them to any lesson plan.</p></div></Card></div>}

        {section === "Textbooks" && <><div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric label="In your library" value="6" detail="Textbooks and workbooks"/><Metric label="Currently in use" value="3" detail="Assigned to students"/><Metric label="Units covered" value="24" detail="Across your courses"/></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{books.map(([name, publisher, level, unit, units], index) => <Card key={name}><div className="mb-5 flex items-start justify-between"><div className={`flex h-14 w-12 items-center justify-center rounded-lg text-white shadow-sm ${["bg-[#596fbc]", "bg-[#5a9c86]", "bg-[#df8a53]"][index]}`}><span className="text-xl">▤</span></div><button className="text-lg text-[#9699a7]">⋮</button></div><h2 className="font-semibold">{name}</h2><p className="mt-1 text-xs text-[#85899a]">{publisher}</p><div className="mt-4 flex gap-2"><Tag>{level}</Tag><Tag>{units}</Tag></div><div className="mt-5 rounded-xl bg-[#f8f8fb] p-3"><p className="text-[11px] uppercase tracking-wide text-[#9699a7]">Last studied</p><p className="mt-1 text-sm font-medium">{unit}</p></div><button onClick={() => notify(`Opening ${name}`)} className="mt-4 w-full rounded-lg border border-[#e9e5f4] py-2 text-sm font-semibold text-[#744bd3] hover:bg-[#f8f5ff]">View textbook</button></Card>)}</div></>}

        {section === "Templates" && <><div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric label="Templates" value="8" detail="Ready to use"/><Metric label="Your templates" value="3" detail="Created by you"/><Metric label="Used this month" value="14" detail="Lesson plans started"/></div><div className="grid gap-4 md:grid-cols-2">{templates.map(([name, description, time, tags]) => <Card key={name}><div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0eaff] text-xl text-[#7550cc]">▦</div><button aria-label="Template options" className="text-lg text-[#9699a7]">⋮</button></div><h2 className="mt-4 font-semibold">{name}</h2><p className="mt-1 max-w-lg text-sm leading-6 text-[#7e8292]">{description}</p><div className="mt-4 flex flex-wrap items-center gap-2"><Tag>{time}</Tag><Tag>{tags}</Tag></div><div className="mt-5 flex gap-2"><button onClick={() => notify(`${name} added to a new lesson`)} className="flex-1 rounded-lg bg-[#f0eaff] py-2.5 text-sm font-semibold text-[#714bdd] hover:bg-[#e8deff]">Use template</button><Button secondary>Preview</Button></div></Card>)}</div></>}
      </>}
      {toast && <div role="status" className="fixed bottom-6 right-6 rounded-xl bg-[#252238] px-4 py-3 text-sm text-white shadow-xl">{toast}</div>}
    </div></main>;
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
