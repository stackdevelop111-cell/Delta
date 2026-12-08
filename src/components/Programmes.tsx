import { useState } from "react";
import { ArrowUpRight, Check, GraduationCap, Layers, Monitor, Users } from "lucide-react";
import { FOCUS_AREAS, STAGES } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";
import { cn } from "../utils/cn";

export default function Programmes() {
  const [activeId, setActiveId] = useState(STAGES[2].id);
  const active = STAGES.find((stage) => stage.id === activeId) ?? STAGES[0];

  return (
    <section
      id="programmes"
      className="relative overflow-hidden border-y border-forest-900/10 bg-cream-100 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <Reveal className="max-w-[38rem]">
            <SectionLabel>Programmes</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              Every stage. Every subject.
              <br className="hidden sm:block" />{" "}
              <span className="italic text-forest-800">One place.</span>
            </h2>
          </Reveal>
          <Reveal delay={90} className="max-w-sm md:text-right">
            <p className="text-[13.5px] leading-[1.75] text-ink-soft">
              Choose a stage to see how we teach it. Every programme is available
              as one-to-one tuition, with online sessions on request.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em] text-brass-600">
              <Layers size={13} aria-hidden="true" />
              State · CBSE · ICSE
            </p>
          </Reveal>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Class stages"
          className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible"
        >
          {STAGES.map((stage) => {
            const selected = stage.id === activeId;
            return (
              <button
                key={stage.id}
                role="tab"
                id={`tab-${stage.id}`}
                aria-selected={selected}
                aria-controls={`panel-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={cn(
                  "group flex shrink-0 items-center gap-3 rounded-full border px-4 py-3 text-left transition-all duration-300 sm:px-5",
                  selected
                    ? "border-forest-900 bg-forest-900 text-cream-50 shadow-[0_10px_24px_-18px_rgba(8,36,27,0.8)]"
                    : "border-forest-900/15 bg-cream-50 text-forest-900 hover:border-forest-900/35"
                )}
              >
                <span
                  className={cn(
                    "grid h-8 min-w-8 place-items-center rounded-full px-1 font-display text-[11px] font-medium whitespace-nowrap transition-colors",
                    selected
                      ? "bg-brass-500 text-forest-950"
                      : "bg-forest-900/[0.06] text-forest-800"
                  )}
                >
                  {stage.short}
                </span>
                <span className="text-[11.5px] font-bold uppercase tracking-[0.08em]">
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          key={active.id}
          className="mt-5 animate-rise overflow-hidden rounded-2xl border border-forest-900/12 bg-cream-50 card-shadow"
        >
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-brass-600">{active.label}</p>
                <span className="h-1 w-1 rounded-full bg-forest-900/25" />
                <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                  <GraduationCap size={13} aria-hidden="true" />
                  {active.mode}
                </p>
              </div>

              <h3 className="display mt-4 text-[31px] text-forest-950 sm:text-[40px]">
                {active.title}
              </h3>
              <p className="mt-4 max-w-[34rem] text-[13.5px] leading-[1.8] text-ink-soft sm:text-[14px]">
                {active.blurb}
              </p>

              <div className="mt-6">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-ink-soft/80">
                  Subjects available
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-full border border-forest-900/15 bg-cream-100 px-3 py-1.5 text-[11.5px] font-semibold text-forest-900"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {active.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      size={14}
                      className="mt-0.5 shrink-0 text-forest-700"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-[12px] leading-snug text-ink-soft">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-forest-900/10 pt-5">
                <Button href="#admissions" size="sm">
                  Enquire about this stage
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-soft">
                  <Users size={13} className="text-brass-600" aria-hidden="true" />
                  Individual attention
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-soft">
                  <Monitor size={13} className="text-brass-600" aria-hidden="true" />
                  Online on request
                </span>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden lg:min-h-full">
              <img
                src={active.image}
                alt={active.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/10 to-transparent lg:bg-gradient-to-t lg:from-forest-950/80 lg:via-forest-950/20" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brass-300">
                      Delta Academy
                    </p>
                    <p className="mt-1 font-display text-[22px] leading-tight text-cream-50">
                      {active.label}
                    </p>
                    <p className="mt-1 text-[11px] text-cream-200/75">
                      Perumbavoor · Kerala
                    </p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream-50/30 bg-cream-50/10 font-display text-[13px] text-cream-50 backdrop-blur-sm">
                    1:1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subject chips */}
        <Reveal delay={60} className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-forest-900/20 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brass-600">
              Subjects under one roof
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {FOCUS_AREAS.map((area) => (
                <span
                  key={area}
                  className="text-[11.5px] font-medium text-ink-soft after:ml-3 after:text-brass-500 after:content-['·'] last:after:content-['']"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
