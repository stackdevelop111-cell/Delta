import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ClipboardList,
  Download,
  FileDown,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
} from "lucide-react";
import { FOCUS_AREAS, type StudyPlan } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";
import { cn } from "../utils/cn";

const CHECKLIST_KEY = "delta-revision-checklist";

const SEED_TASKS = [
  { id: "t1", text: "List every chapter and mark confidence 1–5", done: true },
  { id: "t2", text: "Revise the two weakest chapters first", done: false },
  { id: "t3", text: "Solve one previous-year question paper", done: false },
  { id: "t4", text: "Write formulae / key points on one page", done: false },
  { id: "t5", text: "Teach one concept aloud to check understanding", done: false },
  { id: "t6", text: "Review mistakes and note the pattern", done: false },
];

const RESOURCES = [
  {
    title: "Weekly timetable template",
    body: "A simple, printable weekly grid for school, tuition, revision and rest.",
    filename: "delta-weekly-timetable.txt",
    content: [
      "DELTA ACADEMY — WEEKLY TIMETABLE",
      "================================",
      "",
      "Mon | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Tue | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Wed | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Thu | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Fri | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Sat | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "Sun | School: ______ | Tuition: ______ | Revision: ______ | Rest: ______",
      "",
      "Tip: keep revision blocks short (25–40 minutes) and protect sleep.",
    ].join("\n"),
  },
  {
    title: "Exam revision checklist",
    body: "A step-by-step checklist to move from syllabus to confident recall.",
    filename: "delta-exam-revision-checklist.txt",
    content: [
      "DELTA ACADEMY — EXAM REVISION CHECKLIST",
      "=======================================",
      "",
      "[ ] Gather the full syllabus and exam pattern",
      "[ ] Mark each chapter: strong / okay / weak",
      "[ ] Start with weak chapters, not favourite ones",
      "[ ] Make one-page summaries for each chapter",
      "[ ] Practise previous-year questions under time",
      "[ ] Review every mistake and write the fix",
      "[ ] Do a full mock test one week before",
      "[ ] Sleep well the night before the exam",
    ].join("\n"),
  },
  {
    title: "Parent meeting questions",
    body: "Useful questions to ask when you meet a tutor or visit the centre.",
    filename: "delta-parent-questions.txt",
    content: [
      "DELTA ACADEMY — QUESTIONS FOR YOUR FIRST VISIT",
      "==============================================",
      "",
      "1. Which topics does my child find hardest, and why?",
      "2. How will sessions be structured each week?",
      "3. How is progress measured and shared with parents?",
      "4. What is the plan if a concept is not clicking?",
      "5. How much home practice is realistic?",
      "6. What are the fees, timings and cancellation policy?",
      "7. Can we start with a short trial before committing?",
    ].join("\n"),
  },
];

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function defaultExamDate() {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().slice(0, 10);
}

export default function StudyTools({ onApply }: { onApply: (plan: StudyPlan) => void }) {
  const [tab, setTab] = useState<"checklist" | "countdown">("checklist");
  const [tasks, setTasks] = useState(SEED_TASKS);
  const [newTask, setNewTask] = useState("");
  const [examDate, setExamDate] = useState(defaultExamDate);
  const [examSubject, setExamSubject] = useState("Mathematics");
  const [hoursPerDay, setHoursPerDay] = useState(2);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch {
      setTasks(SEED_TASKS);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(tasks));
    } catch {
      /* storage unavailable */
    }
  }, [tasks]);

  const doneCount = tasks.filter((task) => task.done).length;
  const progress = tasks.length === 0 ? 0 : Math.round((doneCount / tasks.length) * 100);

  const daysLeft = useMemo(() => {
    const target = new Date(`${examDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target.getTime() - today.getTime()) / 86400000);
  }, [examDate]);

  const totalHours = Math.max(0, daysLeft) * hoursPerDay;
  const weeksLeft = Math.max(0, Math.ceil(daysLeft / 7));

  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: `t${Date.now()}`, text, done: false }]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const resetChecklist = () => setTasks(SEED_TASKS);

  const exportChecklist = () => {
    const text = [
      "DELTA ACADEMY — REVISION CHECKLIST",
      "==================================",
      "",
      ...tasks.map((task) => `[${task.done ? "x" : " "}] ${task.text}`),
      "",
      `Progress: ${doneCount}/${tasks.length} (${progress}%)`,
    ].join("\n");
    downloadText("delta-revision-checklist.txt", text);
  };

  const exportCountdown = () => {
    const text = [
      "DELTA ACADEMY — EXAM COUNTDOWN PLAN",
      "===================================",
      "",
      `Subject: ${examSubject}`,
      `Exam date: ${examDate}`,
      `Days remaining: ${Math.max(0, daysLeft)}`,
      `Study hours per day: ${hoursPerDay}`,
      `Total study hours available: ${totalHours}`,
      "",
      "Suggested rhythm:",
      weeksLeft > 0
        ? `- Spread revision across ${weeksLeft} week${weeksLeft > 1 ? "s" : ""}.`
        : "- The exam is very close — focus on high-yield revision and rest.",
      "- Alternate weak chapters with quick confidence wins.",
      "- Keep one full mock test in the final week.",
      "",
      "Book a free assessment: 097458 52745",
    ].join("\n");
    downloadText("delta-exam-countdown.txt", text);
  };

  const sendCountdownToAdmissions = () => {
    onApply({
      studentClass: "",
      subjects: [examSubject],
      mode: "One-to-one",
      time: "Flexible — please suggest",
      notes: `Exam on ${examDate} (${Math.max(0, daysLeft)} days away). Target ${hoursPerDay} study hours/day.`,
    });
    window.setTimeout(() => {
      document.getElementById("admissions")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  return (
    <section id="tools" className="relative overflow-hidden border-y border-forest-900/10 bg-cream-100 py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-[40rem]">
            <SectionLabel>Study tools</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              Small tools for{" "}
              <span className="italic text-forest-700">steady progress.</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm md:text-right">
            <p className="text-[13.5px] leading-[1.75] text-ink-soft">
              Free, practical resources for students and parents. Your checklist is
              saved on this device, and everything can be downloaded.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="rounded-2xl border border-forest-900/12 bg-white p-5 card-shadow sm:p-7">
            <div className="flex flex-wrap items-center gap-2 border-b border-forest-900/10 pb-4">
              {[
                { id: "checklist" as const, label: "Revision checklist", icon: ClipboardList },
                { id: "countdown" as const, label: "Exam countdown", icon: Timer },
              ].map((item) => {
                const Icon = item.icon;
                const selected = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-pressed={selected}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors",
                      selected
                        ? "bg-forest-700 text-white"
                        : "border border-forest-900/15 text-forest-900 hover:bg-forest-900/[0.06]"
                    )}
                  >
                    <Icon size={13} aria-hidden="true" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {tab === "checklist" ? (
              <div className="mt-5 animate-rise">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      Progress
                    </p>
                    <p className="mt-1 font-display text-[28px] text-forest-950">
                      {doneCount}
                      <span className="text-[16px] text-ink-soft/60">/{tasks.length}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                      aria-label="Reset checklist"
                      title="Reset"
                    >
                      <RotateCcw size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={exportChecklist}
                      className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                      aria-label="Download checklist"
                      title="Download"
                    >
                      <Download size={13} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-forest-700 to-brass-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <ul className="mt-5 space-y-2">
                  {tasks.map((task) => (
                    <li
                      key={task.id}
                      className="group flex items-center gap-3 rounded-lg border border-forest-900/10 bg-cream-100 px-3 py-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        aria-pressed={task.done}
                        aria-label={task.done ? `Mark incomplete: ${task.text}` : `Mark complete: ${task.text}`}
                        className={cn(
                          "grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors",
                          task.done
                            ? "border-forest-700 bg-forest-700 text-white"
                            : "border-forest-900/25 bg-white text-transparent hover:border-forest-700"
                        )}
                      >
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                      </button>
                      <span
                        className={cn(
                          "flex-1 text-[12px] leading-snug",
                          task.done ? "text-ink-soft/55 line-through" : "text-forest-950"
                        )}
                      >
                        {task.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeTask(task.id)}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink-soft/40 transition-colors hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${task.text}`}
                      >
                        <Trash2 size={11} />
                      </button>
                    </li>
                  ))}
                </ul>

                <form
                  className="mt-4 flex gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    addTask();
                  }}
                >
                  <input
                    value={newTask}
                    onChange={(event) => setNewTask(event.target.value)}
                    placeholder="Add your own revision task…"
                    className="min-w-0 flex-1 rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-[12px] text-ink placeholder:text-ink-soft/45 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                    aria-label="New revision task"
                  />
                  <button
                    type="submit"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-forest-700 text-white transition-colors hover:bg-forest-800"
                    aria-label="Add task"
                  >
                    <Plus size={16} />
                  </button>
                </form>
              </div>
            ) : (
              <div className="mt-5 animate-rise">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Exam date</span>
                    <input
                      type="date"
                      value={examDate}
                      onChange={(event) => setExamDate(event.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Subject</span>
                    <select
                      value={examSubject}
                      onChange={(event) => setExamSubject(event.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                    >
                      {FOCUS_AREAS.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="mt-4">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Study hours per day
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={hoursPerDay}
                    onChange={(event) => setHoursPerDay(Number(event.target.value))}
                    className="mt-2 w-full accent-[#1d4ed8]"
                    aria-label="Study hours per day"
                  />
                  <div className="mt-1 flex justify-between text-[9px] font-semibold text-ink-soft/60">
                    <span>1h</span>
                    <span className="text-forest-800">{hoursPerDay}h / day</span>
                    <span>6h</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-forest-900/12 bg-forest-900/10">
                  {[
                    { label: "Days left", value: daysLeft < 0 ? "Past" : `${daysLeft}` },
                    { label: "Weeks", value: `${weeksLeft}` },
                    { label: "Study hours", value: `${totalHours}` },
                  ].map((item) => (
                    <div key={item.label} className="bg-cream-100 px-2 py-4 text-center">
                      <p className="font-display text-[26px] text-forest-900">{item.value}</p>
                      <p className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-ink-soft/70">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 rounded-lg border border-forest-900/10 bg-cream-100 px-3.5 py-3 text-[11.5px] leading-relaxed text-ink-soft">
                  <CalendarDays size={13} className="mr-1.5 inline-block text-forest-700" aria-hidden="true" />
                  {daysLeft < 0
                    ? "That date has passed — pick a new exam date to plan ahead."
                    : daysLeft === 0
                      ? "The exam is today. Keep revision light, stay calm, and trust your preparation."
                      : `With ${hoursPerDay} hour${hoursPerDay > 1 ? "s" : ""} a day, you have about ${totalHours} focused hours before ${examSubject}.`}
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Button onClick={sendCountdownToAdmissions} size="md" className="flex-1">
                    Get help before the exam
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                  <Button onClick={exportCountdown} variant="outline" size="md">
                    <Download size={14} aria-hidden="true" />
                    Export plan
                  </Button>
                </div>
              </div>
            )}
          </Reveal>

          {/* Resources */}
          <Reveal delay={90} className="flex flex-col gap-4">
            <div className="rounded-2xl border border-forest-900/12 bg-forest-950 p-6 text-white">
              <p className="flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-brass-300">
                <BookOpen size={13} aria-hidden="true" />
                Free downloads
              </p>
              <h3 className="display mt-3 text-[26px] text-white">
                Take the plan with you.
              </h3>
              <p className="mt-2 text-[11.5px] leading-relaxed text-cream-200/70">
                Simple, printable resources for students and parents. No sign-up,
                no email required.
              </p>
            </div>

            {RESOURCES.map((resource) => (
              <button
                key={resource.filename}
                type="button"
                onClick={() => downloadText(resource.filename, resource.content)}
                className="group flex items-start gap-4 rounded-2xl border border-forest-900/12 bg-white p-5 text-left transition-all hover:border-forest-700/40 hover:shadow-[0_16px_36px_-24px_rgba(11,46,122,0.5)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream-100 text-forest-700 transition-colors group-hover:bg-forest-700 group-hover:text-white">
                  <FileDown size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-bold text-forest-950">
                    {resource.title}
                  </span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-ink-soft">
                    {resource.body}
                  </span>
                </span>
                <Download
                  size={14}
                  className="mt-1 shrink-0 text-ink-soft/40 transition-colors group-hover:text-forest-700"
                  aria-hidden="true"
                />
              </button>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
