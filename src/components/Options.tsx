import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Download,
  GraduationCap,
  Minus,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trash2,
  Undo2,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { FOCUS_AREAS, GOALS, LEARNING_MODES, type StudyPlan } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";
import { cn } from "../utils/cn";

const TIMES = [
  "Early morning (6:30–8:30 AM)",
  "Morning (9 AM–12 PM)",
  "After school (4–6 PM)",
  "Evening (6–8:30 PM)",
  "Weekend",
  "Flexible — please suggest",
];

const CLASSES = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
const DURATIONS = [45, 60, 90];
const STORAGE_KEY = "delta-study-plans";

type SavedPlan = StudyPlan & {
  id: string;
  label: string;
  weeklyHours: number;
  createdAt: number;
};

const DEFAULTS = {
  stage: "Class 10",
  subject: "Mathematics",
  goal: "Exam preparation",
  mode: "one-to-one",
  sessions: 3,
  duration: 60,
  time: TIMES[2],
};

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

export default function Options({ onApply }: { onApply: (plan: StudyPlan) => void }) {
  const [stage, setStage] = useState(DEFAULTS.stage);
  const [subject, setSubject] = useState(DEFAULTS.subject);
  const [goal, setGoal] = useState<string>(DEFAULTS.goal);
  const [mode, setMode] = useState<string>(DEFAULTS.mode);
  const [sessions, setSessions] = useState(DEFAULTS.sessions);
  const [duration, setDuration] = useState(DEFAULTS.duration);
  const [time, setTime] = useState(DEFAULTS.time);
  const [saved, setSaved] = useState<SavedPlan[]>([]);
  const [toast, setToast] = useState<{ message: string; undo?: SavedPlan } | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      setSaved([]);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const activeMode = LEARNING_MODES.find((item) => item.id === mode) ?? LEARNING_MODES[0];
  const weeklyHours = useMemo(() => (sessions * duration) / 60, [sessions, duration]);

  const plan: StudyPlan = {
    studentClass: stage,
    subjects: [subject],
    mode: activeMode.label,
    time,
    notes: `Goal: ${goal}. ${sessions} session${sessions > 1 ? "s" : ""}/week, ${duration} minutes each.`,
  };

  const recommendation = useMemo(() => {
    const focus =
      goal === "Exam preparation"
        ? "board-pattern practice, timed revision and weak-area correction"
        : goal === "Concept clarity"
          ? "concept-first teaching, worked examples and patient doubt clearing"
          : goal === "Homework support"
            ? "guided homework, checking and study-habit building"
            : goal === "Confidence building"
              ? "small wins, encouragement and a steady, unhurried pace"
              : goal === "Entrance foundation"
                ? "depth, problem solving and early entrance-exam habits"
                : "reading, writing, speaking and steady language practice";

    const rhythm =
      sessions <= 2
        ? "A light weekly rhythm, ideal alongside school."
        : sessions <= 4
          ? "A balanced weekly rhythm with room for revision."
          : "An intensive rhythm for fast, focused progress.";

    return {
      title: `${subject} · ${stage}`,
      focus,
      rhythm,
      bullets: [
        `${activeMode.label} sessions, ${duration} minutes each`,
        `${sessions} session${sessions > 1 ? "s" : ""} per week · about ${weeklyHours.toFixed(1)} hours`,
        `Preferred slot: ${time}`,
        activeMode.id === "online"
          ? "Live online teaching with the same tutor and plan"
          : activeMode.id === "small-group"
            ? "A tiny group of 2–4 students with shared practice"
            : "One student, one teacher, one personal plan",
      ],
    };
  }, [subject, stage, goal, sessions, duration, time, activeMode, weeklyHours]);

  const showToast = (message: string, undo?: SavedPlan) => {
    setToast({ message, undo });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4200);
  };

  const persist = (next: SavedPlan[]) => {
    setSaved(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const savePlan = () => {
    const entry: SavedPlan = {
      ...plan,
      id: `${Date.now()}`,
      label: `${subject} · ${stage}`,
      weeklyHours,
      createdAt: Date.now(),
    };
    persist([entry, ...saved].slice(0, 6));
    showToast("Plan saved on this device.");
  };

  const loadPlan = (entry: SavedPlan) => {
    setStage(entry.studentClass);
    setSubject(entry.subjects[0] ?? DEFAULTS.subject);
    const matchedMode = LEARNING_MODES.find((item) => item.label === entry.mode);
    setMode(matchedMode?.id ?? DEFAULTS.mode);
    setTime(entry.time);
    const match = entry.notes.match(/(\d+) sessions?\/week, (\d+) minutes/);
    if (match) {
      setSessions(Number(match[1]));
      setDuration(Number(match[2]));
    }
    const goalMatch = entry.notes.match(/Goal: ([^.]+)\./);
    if (goalMatch) setGoal(goalMatch[1]);
    showToast("Saved plan loaded.");
  };

  const deletePlan = (entry: SavedPlan) => {
    persist(saved.filter((item) => item.id !== entry.id));
    showToast("Plan removed.", entry);
  };

  const undoDelete = () => {
    if (!toast?.undo) return;
    persist([toast.undo, ...saved].slice(0, 6));
    showToast("Plan restored.");
  };

  const reset = () => {
    setStage(DEFAULTS.stage);
    setSubject(DEFAULTS.subject);
    setGoal(DEFAULTS.goal);
    setMode(DEFAULTS.mode);
    setSessions(DEFAULTS.sessions);
    setDuration(DEFAULTS.duration);
    setTime(DEFAULTS.time);
    showToast("Planner reset.");
  };

  const randomize = () => {
    const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];
    setStage(pick(CLASSES));
    setSubject(pick(FOCUS_AREAS));
    setGoal(pick(GOALS));
    setMode(pick(LEARNING_MODES).id);
    setSessions(1 + Math.floor(Math.random() * 5));
    setDuration(pick(DURATIONS));
    setTime(pick(TIMES));
    showToast("A fresh combination to explore.");
  };

  const exportPlan = () => {
    const text = [
      "DELTA ACADEMY — STUDY PLAN",
      "==========================",
      `Student class: ${stage}`,
      `Subject: ${subject}`,
      `Goal: ${goal}`,
      `Mode: ${activeMode.label}`,
      `Sessions: ${sessions} per week`,
      `Session length: ${duration} minutes`,
      `Weekly hours: ${weeklyHours.toFixed(1)}`,
      `Preferred time: ${time}`,
      "",
      "Suggested focus:",
      recommendation.focus,
      "",
      "Plan details:",
      ...recommendation.bullets.map((item) => `- ${item}`),
      "",
      "Next step: book a free assessment at Delta Academy, Perumbavoor.",
      "Call 097458 52745",
    ].join("\n");
    downloadText("delta-study-plan.txt", text);
    showToast("Plan downloaded.");
  };

  const applyPlan = () => {
    onApply(plan);
    window.setTimeout(() => {
      document.getElementById("admissions")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  return (
    <section id="options" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(56,189,248,0.12), transparent 35%), radial-gradient(circle at 5% 90%, rgba(37,99,235,0.08), transparent 40%)",
        }}
      />
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-[40rem]">
            <SectionLabel>Learning options</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              Build a plan that fits{" "}
              <span className="italic text-forest-700">your week.</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm md:text-right">
            <p className="text-[13.5px] leading-[1.75] text-ink-soft">
              Adjust the options below and watch the recommendation update live.
              Save it, download it, or send it straight to our admissions team.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Controls */}
          <Reveal className="rounded-2xl border border-forest-900/12 bg-white p-5 card-shadow sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-forest-900/10 pb-4">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800">
                <SlidersHorizontal size={14} aria-hidden="true" />
                Plan builder
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={randomize}
                  className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                  aria-label="Randomize options"
                  title="Randomize"
                >
                  <Shuffle size={13} />
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                  aria-label="Reset options"
                  title="Reset"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Class</span>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                >
                  {CLASSES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Subject</span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                >
                  {FOCUS_AREAS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Goal</span>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                >
                  {GOALS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>

            <fieldset className="mt-5">
              <legend className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Mode</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {LEARNING_MODES.map((item) => {
                  const selected = item.id === mode;
                  const Icon = item.id === "online" ? Monitor : item.id === "small-group" ? Users : UserRound;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      aria-pressed={selected}
                      className={cn(
                        "rounded-xl border px-2 py-3 text-center transition-all",
                        selected
                          ? "border-forest-700 bg-forest-700 text-white shadow-[0_10px_24px_-16px_rgba(29,78,216,0.8)]"
                          : "border-forest-900/15 bg-cream-100 text-forest-900 hover:border-forest-700/50"
                      )}
                    >
                      <Icon size={16} className="mx-auto" aria-hidden="true" />
                      <span className="mt-1.5 block text-[10.5px] font-bold">{item.label}</span>
                      <span className={cn("block text-[9px]", selected ? "text-cream-200" : "text-ink-soft/70")}>
                        {item.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Sessions / week</span>
                <div className="mt-1.5 flex items-center justify-between rounded-lg border border-forest-900/15 bg-cream-100 px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setSessions((value) => Math.max(1, value - 1))}
                    className="grid h-8 w-8 place-items-center rounded-full text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                    aria-label="Fewer sessions"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-display text-[22px] text-forest-950">{sessions}</span>
                  <button
                    type="button"
                    onClick={() => setSessions((value) => Math.min(6, value + 1))}
                    className="grid h-8 w-8 place-items-center rounded-full text-forest-800 transition-colors hover:bg-forest-900 hover:text-white"
                    aria-label="More sessions"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <label className="block">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Session length</span>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                >
                  {DURATIONS.map((item) => (
                    <option key={item} value={item}>
                      {item} minutes
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Preferred time</span>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[12.5px] font-semibold text-forest-950 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
                >
                  {TIMES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-forest-900/10 pt-4">
              <Button onClick={savePlan} variant="outline" size="sm">
                <Save size={13} aria-hidden="true" />
                Save plan
              </Button>
              <Button onClick={exportPlan} variant="outline" size="sm">
                <Download size={13} aria-hidden="true" />
                Download
              </Button>
            </div>
          </Reveal>

          {/* Recommendation */}
          <Reveal delay={90} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-forest-900/12 bg-forest-950 text-white card-shadow">
              <div className="blue-mesh px-6 py-6 sm:px-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-brass-300">
                    <Sparkles size={13} aria-hidden="true" />
                    Live recommendation
                  </p>
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em]">
                    {activeMode.label}
                  </span>
                </div>
                <h3 className="display mt-4 text-[30px] text-white sm:text-[36px]">
                  {recommendation.title}
                </h3>
                <p className="mt-3 text-[12.5px] leading-relaxed text-cream-200/80">
                  Built around <span className="font-semibold text-white">{goal.toLowerCase()}</span>, with a focus on {recommendation.focus}.
                </p>
              </div>

              <div className="px-6 py-5 sm:px-7">
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/12">
                  {[
                    { label: "Sessions", value: `${sessions}/wk` },
                    { label: "Length", value: `${duration}m` },
                    { label: "Weekly", value: `${weeklyHours.toFixed(1)}h` },
                  ].map((item) => (
                    <div key={item.label} className="bg-forest-950 px-2 py-3 text-center">
                      <p className="font-display text-[20px] text-brass-300">{item.value}</p>
                      <p className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-cream-200/60">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {recommendation.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={13} className="mt-0.5 shrink-0 text-brass-400" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-[11.5px] leading-snug text-cream-200/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 rounded-lg border border-white/12 bg-white/[0.06] px-3.5 py-3 text-[11px] leading-relaxed text-cream-200/75">
                  <Clock3 size={12} className="mr-1.5 inline-block text-brass-300" aria-hidden="true" />
                  {recommendation.rhythm}
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Button onClick={applyPlan} variant="gold" size="md" className="flex-1">
                    Use this plan
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Button>
                  <Button onClick={exportPlan} variant="ghost-light" size="md">
                    <Download size={14} aria-hidden="true" />
                    Export
                  </Button>
                </div>
              </div>
            </div>

            {/* Saved plans */}
            <div className="mt-4 rounded-2xl border border-forest-900/12 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
                  Saved plans
                </p>
                <span className="text-[10px] font-semibold text-ink-soft/70">{saved.length}/6</span>
              </div>
              {saved.length === 0 ? (
                <p className="mt-3 text-[11.5px] leading-relaxed text-ink-soft/75">
                  No saved plans yet. Build one above and press <span className="font-semibold text-forest-900">Save plan</span> to keep it on this device.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {saved.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-forest-900/10 bg-cream-100 px-3 py-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => loadPlan(entry)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <span className="block truncate text-[11.5px] font-bold text-forest-950">
                          {entry.label}
                        </span>
                        <span className="block text-[9.5px] text-ink-soft/70">
                          {entry.mode} · {entry.weeklyHours.toFixed(1)}h/week
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePlan(entry)}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink-soft/60 transition-colors hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${entry.label}`}
                      >
                        <Trash2 size={12} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </div>

        {/* Compare */}
        <Reveal className="mt-10 overflow-hidden rounded-2xl border border-forest-900/12 bg-white">
          <div className="flex flex-col gap-2 border-b border-forest-900/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800">
              <Target size={14} aria-hidden="true" />
              Compare learning modes
            </p>
            <p className="text-[10.5px] text-ink-soft/70">Select a column to update the planner.</p>
          </div>
          <div className="scroll-blue overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-forest-900/10 bg-cream-100">
                  <th className="px-5 py-3 text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink-soft/70">
                    Feature
                  </th>
                  {LEARNING_MODES.map((item) => (
                    <th key={item.id} className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setMode(item.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-full px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] transition-colors",
                          item.id === mode
                            ? "bg-forest-700 text-white"
                            : "text-forest-900 hover:bg-forest-900/10"
                        )}
                      >
                        {item.label}
                        {item.id === mode && <Check size={11} aria-hidden="true" />}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-900/[0.08]">
                {[
                  { label: "Personal attention", render: (m: (typeof LEARNING_MODES)[number]) => m.attention },
                  { label: "Schedule flexibility", render: (m: (typeof LEARNING_MODES)[number]) => m.flexibility },
                  { label: "Travel", render: (m: (typeof LEARNING_MODES)[number]) => m.travel },
                  {
                    label: "Peer discussion",
                    render: (m: (typeof LEARNING_MODES)[number]) =>
                      m.peer ? (
                        <span className="inline-flex items-center gap-1 text-success"><Check size={12} /> Yes</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-ink-soft/60"><X size={12} /> One-to-one</span>
                      ),
                  },
                  { label: "Best for", render: (m: (typeof LEARNING_MODES)[number]) => m.bestFor },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-cream-100/60">
                    <td className="px-5 py-3.5 text-[11.5px] font-bold text-forest-950">{row.label}</td>
                    {LEARNING_MODES.map((item) => (
                      <td
                        key={item.id}
                        className={cn(
                          "px-4 py-3.5 text-[11.5px] leading-snug text-ink-soft",
                          item.id === mode && "bg-forest-700/[0.05] font-semibold text-forest-900"
                        )}
                      >
                        {row.render(item)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-forest-900/20 bg-cream-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-ink-soft">
            <GraduationCap size={15} className="mt-0.5 shrink-0 text-forest-700" aria-hidden="true" />
            Not sure which mode fits? Start with a free assessment and we’ll recommend one honestly.
          </p>
          <Button href="#admissions" size="sm">
            Book assessment
            <ArrowUpRight size={13} aria-hidden="true" />
          </Button>
        </Reveal>
      </div>

      {/* Toast */}
      <div
        aria-live="polite"
        className={cn(
          "fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-forest-900/15 bg-forest-950 px-4 py-2.5 text-white shadow-xl transition-all duration-300 sm:bottom-6",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <Check size={13} className="text-brass-300" aria-hidden="true" />
        <span className="text-[11px] font-semibold">{toast?.message}</span>
        {toast?.undo && (
          <button
            type="button"
            onClick={undoDelete}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brass-300 hover:bg-white/20"
          >
            <Undo2 size={11} aria-hidden="true" />
            Undo
          </button>
        )}
      </div>
    </section>
  );
}
