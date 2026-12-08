import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  HelpCircle,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  RotateCcw,
  UserRound,
  Users,
} from "lucide-react";
import { CONTACT, type StudyPlan } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";
import { cn } from "../utils/cn";

const SUBJECTS = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Social Science",
  "Malayalam",
  "Hindi",
  "Computer Science",
  "Accountancy",
  "Not sure yet",
];

const TIMES = [
  "Early morning (6:30–8:30 AM)",
  "Morning (9 AM–12 PM)",
  "After school (4–6 PM)",
  "Evening (6–8:30 PM)",
  "Weekend",
  "Flexible — please suggest",
];

const MODES = [
  { label: "One-to-one", icon: UserRound, note: "In centre" },
  { label: "Online", icon: Monitor, note: "Live, 1:1" },
  { label: "Small group", icon: Users, note: "2–4 students" },
  { label: "Not sure", icon: HelpCircle, note: "Help me choose" },
];

type FormState = {
  name: string;
  phone: string;
  studentClass: string;
  subjects: string[];
  mode: string;
  time: string;
  notes: string;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  studentClass: "",
  subjects: [],
  mode: "One-to-one",
  time: "Flexible — please suggest",
  notes: "",
};

type Errors = Partial<Record<"name" | "phone" | "studentClass" | "subjects", string>>;

export default function Admissions({ initialPlan }: { initialPlan?: StudyPlan | null }) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!initialPlan) return;
    setSubmitted(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      studentClass: initialPlan.studentClass || prev.studentClass,
      subjects: initialPlan.subjects.length > 0 ? initialPlan.subjects : prev.subjects,
      mode: initialPlan.mode || prev.mode,
      time: initialPlan.time || prev.time,
      notes: initialPlan.notes || prev.notes,
    }));
  }, [initialPlan]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleSubject = (subject: string) => {
    setErrors((prev) => ({ ...prev, subjects: undefined }));
    setForm((prev) => {
      if (subject === "Not sure yet") {
        return { ...prev, subjects: prev.subjects.includes(subject) ? [] : [subject] };
      }
      const withoutUnsure = prev.subjects.filter((item) => item !== "Not sure yet");
      return {
        ...prev,
        subjects: withoutUnsure.includes(subject)
          ? withoutUnsure.filter((item) => item !== subject)
          : [...withoutUnsure, subject],
      };
    });
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter a name we can greet.";
    }
    const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.studentClass) {
      next.studentClass = "Please choose a class.";
    }
    if (form.subjects.length === 0) {
      next.subjects = "Select at least one subject, or choose “Not sure yet”.";
    }
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    const payload = {
      ...form,
      phone: form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""),
    };
    setSubmitted(payload);
    window.setTimeout(() => {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const whatsappHref = submitted
    ? `https://wa.me/919745852745?text=${encodeURIComponent(
        [
          "Hello Delta Academy, I would like to book a free assessment.",
          "",
          `Name: ${submitted.name}`,
          `Class: ${submitted.studentClass}`,
          `Subjects: ${submitted.subjects.join(", ")}`,
          `Mode: ${submitted.mode}`,
          `Preferred time: ${submitted.time}`,
          `Phone: ${submitted.phone}`,
          submitted.notes ? `Notes: ${submitted.notes}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      )}`
    : CONTACT.whatsapp;

  return (
    <section
      id="admissions"
      className="relative overflow-hidden bg-forest-900 py-16 text-cream-50 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 8% 15%, rgba(201,162,98,0.18), transparent 35%), radial-gradient(circle at 95% 90%, rgba(37,106,81,0.5), transparent 42%)",
        }}
      />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 xl:gap-20">
          {/* Left */}
          <Reveal className="lg:pt-2">
            <SectionLabel tone="light">Admissions</SectionLabel>
            <h2 className="display mt-5 max-w-[16ch] text-[38px] text-cream-50 sm:text-[48px] lg:text-[54px]">
              Let’s find the right{" "}
              <span className="italic text-brass-400">starting point.</span>
            </h2>
            <p className="mt-5 max-w-[29rem] text-[14px] leading-[1.85] text-cream-200/75 sm:text-[14.5px]">
              Tell us a little about the student and we’ll arrange a free,
              no-pressure assessment. You’ll leave with an honest view of what is
              working, what needs attention, and what a plan could look like.
            </p>

            <ul className="mt-7 space-y-3.5">
              {[
                "Free subject assessment — no fee, no obligation",
                "Clear monthly fees explained before you decide",
                "Timings built around school and home",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-brass-400/40 bg-brass-500/15 text-brass-300">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[12.5px] leading-snug text-cream-100/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={CONTACT.phoneHref}
                className="group rounded-xl border border-cream-50/15 bg-forest-950/30 p-4 transition-colors hover:border-brass-400/40 hover:bg-forest-950/50"
              >
                <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-brass-300">
                  <Phone size={11} aria-hidden="true" /> Call us
                </span>
                <span className="mt-2 flex items-center gap-1.5 font-display text-[19px] text-cream-50">
                  {CONTACT.phoneDisplay}
                  <ArrowUpRight
                    size={13}
                    className="text-cream-200/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-cream-50/15 bg-forest-950/30 p-4 transition-colors hover:border-brass-400/40 hover:bg-forest-950/50"
              >
                <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-brass-300">
                  <MessageCircle size={11} aria-hidden="true" /> WhatsApp
                </span>
                <span className="mt-2 flex items-center gap-1.5 font-display text-[17px] text-cream-50">
                  Message the centre
                  <ArrowUpRight
                    size={13}
                    className="text-cream-200/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-cream-50/12 pt-5 text-[11px] text-cream-200/65">
              <p className="flex items-start gap-2.5">
                <MapPin size={13} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                {CONTACT.address}
              </p>
              <p className="flex items-start gap-2.5">
                <Clock3 size={13} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                Monday–Saturday · 6:30 AM – 8:30 PM
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={90}>
            <div
              ref={cardRef}
              className="rounded-2xl border border-cream-50/20 bg-cream-50 p-5 text-ink card-shadow sm:p-7 lg:p-8"
            >
              {submitted ? (
                <div className="animate-rise py-2" aria-live="polite">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-900 text-cream-50">
                    <CheckCircle2 size={23} aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-5 text-brass-600">Enquiry ready</p>
                  <h3 className="display mt-3 text-[31px] text-forest-950 sm:text-[36px]">
                    Thank you, {submitted.name.split(" ")[0]}.
                  </h3>
                  <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink-soft">
                    Your details are prepared. Send them to us on WhatsApp and the
                    centre will confirm a convenient assessment time. Prefer to
                    talk? Call us directly.
                  </p>

                  <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-forest-900/12 bg-forest-900/10 sm:grid-cols-2">
                    {[
                      ["Class", submitted.studentClass],
                      ["Mode", submitted.mode],
                      ["Subjects", submitted.subjects.join(", ")],
                      ["Preferred time", submitted.time],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-cream-100 px-4 py-3">
                        <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft/70">
                          {label}
                        </dt>
                        <dd className="mt-1 text-[12px] font-semibold leading-snug text-forest-900">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <Button href={whatsappHref} external size="md" className="flex-1">
                      Send on WhatsApp
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Button>
                    <Button href={CONTACT.phoneHref} variant="outline" size="md">
                      <Phone size={14} aria-hidden="true" />
                      Call instead
                    </Button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL);
                      setErrors({});
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-forest-900"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-forest-900/12 pb-5">
                    <div>
                      <p className="eyebrow text-brass-600">Free assessment</p>
                      <h3 className="mt-2 font-display text-[26px] font-normal text-forest-950 sm:text-[30px]">
                        Tell us about the student
                      </h3>
                    </div>
                    <span className="rounded-full border border-forest-900/15 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                      Under a minute
                    </span>
                  </div>

                  <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        id="field-name"
                        label="Parent / student name"
                        error={errors.name}
                      >
                        <input
                          id="field-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Anjali Nair"
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "error-name" : undefined}
                          className={inputClass(Boolean(errors.name))}
                        />
                      </Field>

                      <Field
                        id="field-phone"
                        label="Phone / WhatsApp"
                        error={errors.phone}
                      >
                        <div className="relative flex">
                          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-ink-soft">
                            +91
                          </span>
                          <input
                            id="field-phone"
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            placeholder="98470 00000"
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "error-phone" : undefined}
                            className={cn(inputClass(Boolean(errors.phone)), "pl-12")}
                          />
                        </div>
                      </Field>
                    </div>

                    <Field
                      id="field-studentClass"
                      label="Class / standard"
                      error={errors.studentClass}
                    >
                      <div className="relative">
                        <select
                          id="field-studentClass"
                          name="studentClass"
                          value={form.studentClass}
                          onChange={(e) => update("studentClass", e.target.value)}
                          aria-invalid={Boolean(errors.studentClass)}
                          aria-describedby={
                            errors.studentClass ? "error-studentClass" : undefined
                          }
                          className={cn(
                            inputClass(Boolean(errors.studentClass)),
                            "appearance-none pr-9",
                            !form.studentClass && "text-ink-soft/55"
                          )}
                        >
                          <option value="">Select the student’s class</option>
                          {Array.from({ length: 12 }, (_, i) => (
                            <option key={i} value={`Class ${i + 1}`}>
                              Class {i + 1}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft"
                          aria-hidden="true"
                        />
                      </div>
                    </Field>

                    <fieldset id="field-subjects">
                      <legend className="form-label">
                        Subject support needed
                        <span className="ml-1 text-ink-soft/50">(select any)</span>
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {SUBJECTS.map((subject) => {
                          const selected = form.subjects.includes(subject);
                          return (
                            <button
                              key={subject}
                              type="button"
                              onClick={() => toggleSubject(subject)}
                              aria-pressed={selected}
                              className={cn(
                                "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all",
                                selected
                                  ? "border-forest-900 bg-forest-900 text-cream-50"
                                  : "border-forest-900/15 bg-white text-ink-soft hover:border-forest-900/40 hover:text-forest-900"
                              )}
                            >
                              {selected && (
                                <Check size={10} className="mr-1 inline-block" aria-hidden="true" />
                              )}
                              {subject}
                            </button>
                          );
                        })}
                      </div>
                      {errors.subjects && (
                        <p id="error-subjects" className="mt-2 text-[10.5px] font-medium text-red-700" role="alert">
                          {errors.subjects}
                        </p>
                      )}
                    </fieldset>

                    <fieldset>
                      <legend className="form-label">Preferred mode</legend>
                      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {MODES.map((mode) => {
                          const Icon = mode.icon;
                          const selected = form.mode === mode.label;
                          return (
                            <button
                              key={mode.label}
                              type="button"
                              onClick={() => update("mode", mode.label)}
                              aria-pressed={selected}
                              className={cn(
                                "rounded-lg border px-2 py-2.5 text-center transition-all",
                                selected
                                  ? "border-forest-900 bg-forest-900/[0.06]"
                                  : "border-forest-900/15 bg-white hover:border-forest-900/35"
                              )}
                            >
                              <Icon
                                size={15}
                                className={cn(
                                  "mx-auto",
                                  selected ? "text-forest-800" : "text-ink-soft/60"
                                )}
                                aria-hidden="true"
                              />
                              <span className="mt-1 block text-[10.5px] font-bold text-forest-900">
                                {mode.label}
                              </span>
                              <span className="block text-[9px] text-ink-soft/60">
                                {mode.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <Field id="field-time" label="Preferred time">
                      <div className="relative">
                        <select
                          id="field-time"
                          name="time"
                          value={form.time}
                          onChange={(e) => update("time", e.target.value)}
                          className={cn(inputClass(false), "appearance-none pr-9")}
                        >
                          {TIMES.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft"
                          aria-hidden="true"
                        />
                      </div>
                    </Field>

                    <Field id="field-notes" label="Anything we should know? (optional)">
                      <textarea
                        id="field-notes"
                        name="notes"
                        rows={2}
                        placeholder="A subject that feels difficult, an upcoming exam…"
                        value={form.notes}
                        onChange={(e) => update("notes", e.target.value)}
                        className={cn(inputClass(false), "resize-none")}
                      />
                    </Field>

                    <Button type="submit" size="lg" className="w-full">
                      Request a free assessment
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                    <p className="text-center text-[10px] leading-relaxed text-ink-soft/70">
                      We only use these details to respond to your enquiry. No spam,
                      no sharing.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .form-label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #17241f;
        }
      `}</style>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p
          id={`error-${id.replace("field-", "")}`}
          className="mt-1.5 text-[10.5px] font-medium text-red-700"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-white px-3.5 py-2.5 font-sans text-[12.5px] text-ink placeholder:text-ink-soft/45 transition-colors focus:outline-none focus:ring-2 focus:ring-forest-900/15",
    hasError
      ? "border-red-500 focus:border-red-600"
      : "border-forest-900/15 focus:border-forest-700"
  );
}
